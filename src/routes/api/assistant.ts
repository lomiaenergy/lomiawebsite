import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { authenticateAdminRequest } from "@/lib/admin-auth";

const bodySchema = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(60000) }))
    .min(1)
    .max(40),
});

const MODEL = process.env["ASSISTANT_MODEL"] || "claude-sonnet-5-5";
const MAX_TURNS = 8;
const recent = new Map<string, number[]>();

function rateLimited(userId: string) {
  const now = Date.now();
  const hits = (recent.get(userId) ?? []).filter((t) => now - t < 3600_000);
  hits.push(now);
  recent.set(userId, hits);
  return hits.length > 60;
}

export const Route = createFileRoute("/api/assistant")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }: { request: Request }) => {
        const auth = await authenticateAdminRequest(request);
        if (auth instanceof Response) return auth;
        if (rateLimited(auth.userId)) {
          return Response.json({ error: "Too many requests this hour. Please try again later." }, { status: 429 });
        }
        const apiKey = process.env["ANTHROPIC_API_KEY"];
        if (!apiKey) {
          return Response.json(
            { error: "The assistant is not switched on yet: add ANTHROPIC_API_KEY to the server environment variables and restart the app." },
            { status: 503 },
          );
        }
        let parsed: z.infer<typeof bodySchema>;
        try {
          parsed = bodySchema.parse(await request.json());
        } catch {
          return Response.json({ error: "That message could not be read." }, { status: 400 });
        }

        const [{ default: Anthropic }, { ASSISTANT_SYSTEM_PROMPT }, { TOOLS, runTool }] = await Promise.all([
          import("@anthropic-ai/sdk"),
          import("@/lib/assistant/prompt"),
          import("@/lib/assistant/tools"),
        ]);
        const client = new Anthropic({ apiKey });
        const encoder = new TextEncoder();
        const abort = new AbortController();
        request.signal.addEventListener("abort", () => abort.abort());

        const stream = new ReadableStream<Uint8Array>({
          async start(controller) {
            const send = (obj: Record<string, unknown>) => {
              try {
                controller.enqueue(encoder.encode(`${JSON.stringify(obj)}\n`));
              } catch {
                /* client left */
              }
            };
            const ping = setInterval(() => send({ type: "ping" }), 10_000);
            const messages: Array<{ role: "user" | "assistant"; content: string | Array<Record<string, unknown>> }> = parsed.messages.map((m) => ({ ...m }));
            try {
              for (let turn = 0; turn < MAX_TURNS; turn++) {
                const s = client.messages.stream(
                  {
                    model: MODEL,
                    max_tokens: 12000,
                    system: [{ type: "text", text: ASSISTANT_SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
                    tools: TOOLS,
                    messages: messages as never,
                  },
                  { signal: abort.signal },
                );
                s.on("text", (delta: string) => send({ type: "text", text: delta }));
                const final = await s.finalMessage();
                const toolUses = final.content.filter((b) => b.type === "tool_use");
                if (final.stop_reason !== "tool_use" || toolUses.length === 0) {
                  if (final.stop_reason === "max_tokens") send({ type: "text", text: "\n\n(The reply was cut short. Ask me to continue.)" });
                  break;
                }
                messages.push({ role: "assistant", content: final.content as never });
                const results: Array<Record<string, unknown>> = [];
                for (const use of toolUses) {
                  if (use.type !== "tool_use") continue;
                  send({ type: "status", text: use.name === "generate_proposal_document" ? "Building the Word document…" : use.name === "size_solar_system" ? "Sizing the system…" : "Checking the catalogue…" });
                  const out = await runTool(use.name, use.input);
                  if (out.event) send(out.event);
                  results.push({ type: "tool_result", tool_use_id: use.id, content: out.text, ...(out.isError ? { is_error: true } : {}) });
                }
                messages.push({ role: "user", content: results });
              }
              send({ type: "done" });
            } catch (err) {
              console.error("[assistant]", err instanceof Error ? err.message : err);
              const status = (err as { status?: number })?.status;
              send({
                type: "error",
                text:
                  status === 401
                    ? "The Anthropic API key was rejected. Check ANTHROPIC_API_KEY on the server."
                    : status === 429
                      ? "The AI service is busy or the account limit was reached. Try again shortly."
                      : status === 400 || status === 402
                        ? "The AI service refused the request. Check the account balance and settings at console.anthropic.com."
                        : "Something went wrong while writing the reply. Please try again.",
              });
            } finally {
              clearInterval(ping);
              try {
                controller.close();
              } catch {
                /* already closed */
              }
            }
          },
          cancel() {
            abort.abort();
          },
        });

        return new Response(stream, {
          headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store", "x-accel-buffering": "no" },
        });
      },
    },
  },
});
