import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { FileText, Loader2, RotateCcw, SendHorizontal, Sparkles, Square } from "lucide-react";
import { toast } from "sonner";
import { Markdown } from "@/components/news/markdown";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { adminHead } from "@/lib/admin-head";

export const Route = createFileRoute("/_authenticated/admin/assistant")({
  staticData: { sitemap: false },
  head: () => adminHead("Proposal assistant", "Size systems and draft client proposals with AI."),
  component: Assistant,
});

interface Attachment {
  name: string;
  base64: string;
}
interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  files?: Attachment[];
}

const STARTERS = [
  "Draft a proposal for a 60 kWp hybrid solar system with battery for a school in Baringo.",
  "Size a solar and battery system for a hotel in Lodwar using 180 kWh per day and a 35 kW peak load.",
  "Which Huawei or Growatt inverters do we stock, and at what price?",
  "Write a proposal for a petrol station in Karen with Sharia-compliant financing, without naming financing partners.",
];

function downloadFile(file: Attachment) {
  const bytes = Uint8Array.from(atob(file.base64), (c) => c.charCodeAt(0));
  const blob = new Blob([bytes], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = file.name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

function Assistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const abortRef = useRef<AbortController | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, status]);

  function patchLast(fn: (m: ChatMessage) => ChatMessage) {
    setMessages((prev) => prev.map((m, i) => (i === prev.length - 1 ? fn(m) : m)));
  }

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    const history: ChatMessage[] = [...messages, { role: "user", content }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    setStatus("Thinking…");
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const { data } = await supabase.auth.getSession();
      const token = data.session?.access_token;
      if (!token) throw new Error("Your session has expired. Please sign in again.");
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
        signal: controller.signal,
        body: JSON.stringify({
          messages: history.map((m) => ({
            role: m.role,
            content: m.content + (m.files?.length ? `\n\n[Word file created: ${m.files.map((f) => f.name).join(", ")}]` : "") || "(no text)",
          })),
        }),
      });
      if (!res.ok || !res.body) {
        const err = await res.json().catch(() => null);
        throw new Error(err?.error ?? "The assistant could not be reached.");
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let nl: number;
        while ((nl = buffer.indexOf("\n")) >= 0) {
          const line = buffer.slice(0, nl).trim();
          buffer = buffer.slice(nl + 1);
          if (!line) continue;
          let ev: { type: string; text?: string; name?: string; base64?: string };
          try {
            ev = JSON.parse(line);
          } catch {
            continue;
          }
          if (ev.type === "text" && ev.text) {
            setStatus("");
            patchLast((m) => ({ ...m, content: m.content + ev.text }));
          } else if (ev.type === "status" && ev.text) setStatus(ev.text);
          else if (ev.type === "file" && ev.name && ev.base64) {
            const file = { name: ev.name, base64: ev.base64 };
            patchLast((m) => ({ ...m, files: [...(m.files ?? []), file] }));
          } else if (ev.type === "error") {
            patchLast((m) => ({ ...m, content: m.content + (m.content ? "\n\n" : "") + `⚠️ ${ev.text ?? "Something went wrong."}` }));
          }
        }
      }
    } catch (err) {
      if ((err as { name?: string }).name !== "AbortError") {
        const msg = err instanceof Error ? err.message : "Something went wrong.";
        patchLast((m) => ({ ...m, content: m.content || `⚠️ ${msg}` }));
        toast.error(msg);
      }
    } finally {
      setBusy(false);
      setStatus("");
      abortRef.current = null;
    }
  }

  return (
    <div className="mx-auto flex h-[calc(100vh-9rem)] min-h-[28rem] max-w-4xl flex-col">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-3xl font-bold text-navy">
            <Sparkles className="size-6 text-sun" /> Proposal assistant
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">Size a system, check catalogue prices and produce a Word proposal in Lomia format.</p>
        </div>
        {messages.length > 0 && (
          <Button variant="outline" size="sm" disabled={busy} onClick={() => setMessages([])}>
            <RotateCcw /> New chat
          </Button>
        )}
      </div>

      <div className="mt-4 flex-1 space-y-4 overflow-y-auto rounded-2xl border bg-card p-4 md:p-6" aria-live="polite">
        {messages.length === 0 && (
          <div className="py-6">
            <p className="font-semibold text-navy">What are we proposing today?</p>
            <p className="mt-1 text-sm text-muted-foreground">Tell me the client, the location and either the electricity bill or the loads. I will ask for anything missing.</p>
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              {STARTERS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="rounded-xl border bg-surface p-3 text-left text-sm transition-colors hover:border-navy hover:bg-navy-soft"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
            <div
              className={
                m.role === "user"
                  ? "max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-navy px-4 py-2.5 text-sm text-navy-foreground"
                  : "max-w-[95%] rounded-2xl rounded-bl-sm border bg-background px-4 py-3 text-sm"
              }
            >
              {m.role === "user" ? (
                m.content
              ) : (
                <>
                  {m.content ? <Markdown>{m.content}</Markdown> : busy && i === messages.length - 1 ? <span className="text-muted-foreground">{status || "Thinking…"}</span> : null}
                  {m.files?.map((f) => (
                    <Button key={f.name} variant="sun" size="sm" className="mt-3 block h-auto whitespace-normal text-left" onClick={() => downloadFile(f)}>
                      <FileText className="mr-1 inline size-4" /> Download {f.name}
                    </Button>
                  ))}
                  {busy && i === messages.length - 1 && m.content && status && (
                    <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                      <Loader2 className="size-3 animate-spin" /> {status}
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <form
        className="mt-3 flex items-end gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          void send(input);
        }}
      >
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              void send(input);
            }
          }}
          rows={2}
          maxLength={20000}
          placeholder="Describe the project, paste a bill or site notes… (Enter to send, Shift+Enter for a new line)"
          aria-label="Message to the proposal assistant"
          className="min-h-[3.5rem] resize-none"
        />
        {busy ? (
          <Button type="button" variant="outline" size="icon" aria-label="Stop" onClick={() => abortRef.current?.abort()}>
            <Square />
          </Button>
        ) : (
          <Button type="submit" variant="navy" size="icon" aria-label="Send" disabled={!input.trim()}>
            <SendHorizontal />
          </Button>
        )}
      </form>
      <p className="mt-2 text-xs text-muted-foreground">AI drafts can contain mistakes. Check sizes, prices and terms before sending a proposal to a client. Chats are not saved.</p>
    </div>
  );
}
