import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Lock, Smartphone } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/lib/cart";
import { formatKES } from "@/lib/format";
import { MPESA } from "@/lib/site";
import { createOrder } from "@/lib/shop.functions";

export const Route = createFileRoute("/checkout")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "Checkout | Lomia Energy" },
      { name: "description", content: "Enter your delivery details and pay for your solar order with M-Pesa." },
      { property: "og:title", content: "Checkout | Lomia Energy" },
      { property: "og:description", content: "Complete your solar order and pay with M-Pesa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CheckoutPage,
});

const FULFILMENT = [
  { id: "delivery", label: "Deliver to me", text: "Delivery cost confirmed by phone" },
  { id: "pickup_lodwar", label: "Pick up in Lodwar", text: "Lomia Plaza, Lodwar Municipal Rd" },
  { id: "pickup_nairobi", label: "Pick up in Nairobi", text: "Lenwood Building, Nairobi" },
] as const;

function CheckoutPage() {
  const { lines, subtotal, clear, ready } = useCart();
  const navigate = useNavigate();
  const placeOrder = useServerFn(createOrder);
  const [fulfilment, setFulfilment] = useState<(typeof FULFILMENT)[number]["id"]>("delivery");
  const [install, setInstall] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  if (ready && lines.length === 0) {
    return (
      <div className="container-site py-24 text-center">
        <h1 className="text-3xl font-extrabold text-navy">Nothing to check out yet</h1>
        <Button asChild variant="sun" className="mt-6"><Link to="/shop">Go to the shop</Link></Button>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    setSubmitting(true);
    try {
      const res = await placeOrder({
        data: {
          items: lines.map((l) => ({ productId: l.productId, quantity: l.quantity })),
          customer: {
            name: get("name"),
            phone: get("phone"),
            email: get("email"),
            county: get("county"),
            town: get("town"),
            address: get("address"),
            fulfilment,
            wantsInstallation: install,
            notes: get("notes"),
          },
        },
      });
      clear();
      navigate({ to: "/order/$id", params: { id: res.id } });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong";
      toast.error("We couldn't place your order", { description: msg.includes("[") ? "Please check your details — phone must be a Kenyan number." : msg });
      setSubmitting(false);
    }
  }

  return (
    <section className="container-site py-12">
      <h1 className="text-3xl font-extrabold text-navy md:text-4xl">Checkout</h1>
      <form onSubmit={onSubmit} className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <fieldset className="rounded-2xl border bg-card p-6 shadow-soft">
            <legend className="px-1 font-display text-lg font-bold text-navy">Your details</legend>
            <div className="mt-2 grid gap-4 sm:grid-cols-2">
              <Field id="name" label="Full name" required autoComplete="name" />
              <Field id="phone" label="Phone (M-Pesa)" required type="tel" placeholder="07XX XXX XXX" autoComplete="tel" />
              <Field id="email" label="Email (optional)" type="email" autoComplete="email" />
              <Field id="county" label="County" required placeholder="e.g. Turkana" />
              <Field id="town" label="Town" required placeholder="e.g. Lodwar" />
              <Field id="address" label="Estate / street / landmark" />
            </div>
          </fieldset>

          <fieldset className="rounded-2xl border bg-card p-6 shadow-soft">
            <legend className="px-1 font-display text-lg font-bold text-navy">Delivery</legend>
            <RadioGroup value={fulfilment} onValueChange={(v) => setFulfilment(v as typeof fulfilment)} className="mt-2 grid gap-3 sm:grid-cols-3">
              {FULFILMENT.map((o) => (
                <Label key={o.id} htmlFor={`f-${o.id}`} className={`flex cursor-pointer gap-3 rounded-xl border p-4 font-normal ${fulfilment === o.id ? "border-sun bg-sun-soft" : ""}`}>
                  <RadioGroupItem id={`f-${o.id}`} value={o.id} className="mt-0.5" />
                  <span>
                    <span className="block font-semibold">{o.label}</span>
                    <span className="text-xs text-muted-foreground">{o.text}</span>
                  </span>
                </Label>
              ))}
            </RadioGroup>
            <Label htmlFor="install" className="mt-5 flex cursor-pointer items-start gap-3 font-normal">
              <Checkbox id="install" checked={install} onCheckedChange={(v) => setInstall(v === true)} className="mt-0.5" />
              <span>
                <span className="block font-semibold">I'd like Lomia to install it</span>
                <span className="text-xs text-muted-foreground">We'll call to book a site check and quote installation separately.</span>
              </span>
            </Label>
            <div className="mt-5 grid gap-1.5">
              <Label htmlFor="notes">Notes (optional)</Label>
              <Textarea id="notes" name="notes" rows={3} maxLength={1000} placeholder="Anything we should know about your site or delivery?" />
            </div>
          </fieldset>
        </div>

        <aside className="h-fit space-y-4 lg:sticky lg:top-32">
          <div className="rounded-2xl border bg-card p-6 shadow-soft">
            <h2 className="font-display text-lg font-bold text-navy">Order summary</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {lines.map((l) => (
                <li key={l.productId} className="flex justify-between gap-3">
                  <span className="min-w-0"><span className="font-semibold">{l.quantity} ×</span> {l.name}</span>
                  <span className="shrink-0 font-medium">{formatKES(l.priceKes * l.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex justify-between border-t pt-4">
              <span className="font-semibold">Total (incl. VAT)</span>
              <span className="font-display text-2xl font-extrabold text-navy">{formatKES(subtotal)}</span>
            </div>
            <Button type="submit" variant="sun" size="lg" className="mt-6 w-full" disabled={submitting || !ready}>
              <Lock /> {submitting ? "Placing order…" : "Place order"}
            </Button>
          </div>
          <div className="rounded-2xl border border-mpesa/30 bg-success-soft p-5 text-sm">
            <p className="flex items-center gap-2 font-semibold text-success"><Smartphone className="size-4" /> Next: pay with M-Pesa</p>
            <p className="mt-1 text-foreground/80">
              After placing your order, pay to KCB Paybill <strong>{MPESA.paybillDisplay}</strong>, Account{" "}
              <strong>{MPESA.accountDisplay}</strong>, then enter your M-Pesa code.
            </p>
          </div>
        </aside>
      </form>
    </section>
  );
}

function Field({ id, label, ...props }: { id: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} name={id} maxLength={160} {...props} />
    </div>
  );
}
