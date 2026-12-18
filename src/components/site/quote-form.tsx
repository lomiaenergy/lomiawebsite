import { useState } from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitQuote } from "@/lib/quote.functions";

const PROJECT_TYPES = [
  "Product or equipment quote",
  "Home solar system",
  "Commercial or industrial solar",
  "Solar and battery storage",
  "School or institution",
  "Solar water pumping",
  "Solar water heating",
  "Street lighting",
  "Financing enquiry",
];

export function QuoteForm({
  defaultType = PROJECT_TYPES[0],
  defaultDetails = "",
  sizing,
  compact = false,
}: {
  defaultType?: string;
  defaultDetails?: string;
  sizing?: Record<string, unknown>;
  compact?: boolean;
}) {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const contact = String(f.get("contact") ?? "").trim();
    if (name.length < 2 || contact.length < 6) {
      toast.error("Please add your name and a phone number or email.");
      return;
    }
    setSending(true);
    let error = false;
    try {
      await submitQuote({
        data: {
          name: name.slice(0, 120),
          contact: contact.slice(0, 160),
          location: String(f.get("location") ?? "").trim().slice(0, 160) || null,
          project_type: String(f.get("project_type") ?? "").slice(0, 80),
          details: String(f.get("details") ?? "").trim().slice(0, 4000) || null,
          sizing: sizing ?? null,
        },
      });
    } catch {
      error = true;
    }
    setSending(false);
    if (error) {
      toast.error("We couldn't send your request. Please try WhatsApp or call us.");
      return;
    }
    setSent(true);
    toast.success("Request received — we'll get back to you shortly.");
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-success/30 bg-success-soft p-6">
        <h3 className="text-lg font-bold text-success">Thank you — your request is in.</h3>
        <p className="mt-1 text-sm text-foreground/80">
          A Lomia engineer will contact you within one working day with next steps.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className={compact ? "grid gap-4" : "grid gap-4 sm:grid-cols-2"}>
        <div className="grid gap-1.5">
          <Label htmlFor="q-name">Your name</Label>
          <Input id="q-name" name="name" required maxLength={120} autoComplete="name" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="q-contact">Phone or email</Label>
          <Input id="q-contact" name="contact" required maxLength={160} autoComplete="tel" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="q-location">Town / county</Label>
          <Input id="q-location" name="location" maxLength={160} placeholder="e.g. Lodwar, Turkana" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="q-type">Project type</Label>
          <select
            id="q-type"
            name="project_type"
            defaultValue={defaultType}
            className="h-9 rounded-md border border-input bg-card px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            {PROJECT_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="q-details">Project details</Label>
        <Textarea
          id="q-details"
          name="details"
          rows={4}
          maxLength={4000}
          defaultValue={defaultDetails}
          placeholder="What do you want to power? Attach your recent KPLC bill amount if you have it."
        />
      </div>
      <Button type="submit" variant="sun" size="lg" disabled={sending} className="justify-self-start">
        <Send /> {sending ? "Sending…" : "Send request"}
      </Button>
    </form>
  );
}
