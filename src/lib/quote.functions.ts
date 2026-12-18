import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const quoteInput = z.object({
  name: z.string().trim().min(2).max(120),
  contact: z.string().trim().min(6).max(160),
  location: z.string().trim().max(160).nullable(),
  project_type: z.string().trim().max(80),
  details: z.string().trim().max(4000).nullable(),
  sizing: z.record(z.string(), z.unknown()).nullable(),
});

export const submitQuote = createServerFn({ method: "POST" })
  .inputValidator((input: z.input<typeof quoteInput>) => quoteInput.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("quote_requests")
      .insert({ ...data, sizing: data.sizing as never })
      .select("id")
      .single();
    if (error || !row) throw new Error("Could not save your request.");

    // Notify Lomia; the request is already saved, so email problems never fail the form.
    try {
      const { sendTemplateEmail } = await import("@/lib/email-templates/send-email");
      await sendTemplateEmail("quote-request-notification", "info@lomiaenergy.com", {
        templateData: { name: data.name, contact: data.contact, location: data.location, projectType: data.project_type, details: data.details },
        idempotencyKey: `quote-notify-${row.id}`,
      });
    } catch (e) {
      console.error("Quote notification email failed", e);
    }
    return { id: row.id };
  });
