import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { CheckCircle2, Clock, Copy, MessageCircle, Smartphone } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatKES } from "@/lib/format";
import { MPESA, whatsappLink } from "@/lib/site";
import { submitPayment } from "@/lib/shop.functions";
import { orderQuery } from "@/lib/shop.queries";

export const Route = createFileRoute("/order/$id")({
  staticData: { sitemap: false },
  loader: async ({ context, params }) => {
    if (!/^[0-9a-f-]{36}$/i.test(params.id)) throw notFound();
    const order = await context.queryClient.ensureQueryData(orderQuery(params.id));
    if (!order) throw notFound();
  },
  head: () => ({
    meta: [
      { title: "Your order | Lomia Energy" },
      { name: "description", content: "Pay for your Lomia Energy order with M-Pesa and track its status." },
      { property: "og:title", content: "Your Lomia Energy order" },
      { property: "og:description", content: "Pay with M-Pesa and track your solar order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  notFoundComponent: () => (
    <div className="container-site py-24 text-center">
      <h1 className="text-3xl font-extrabold text-navy">Order not found</h1>
      <p className="mt-2 text-muted-foreground">Check the link, or WhatsApp us with your order number.</p>
      <Button asChild variant="navy" className="mt-6"><Link to="/shop">Back to the shop</Link></Button>
    </div>
  ),
  component: OrderPage,
});

const STATUS: Record<string, { label: string; variant: "sun" | "navy" | "success" | "destructive" }> = {
  awaiting_payment: { label: "Awaiting payment", variant: "sun" },
  payment_submitted: { label: "Payment being confirmed", variant: "navy" },
  paid: { label: "Paid", variant: "success" },
  processing: { label: "Being prepared", variant: "navy" },
  completed: { label: "Completed", variant: "success" },
  cancelled: { label: "Cancelled", variant: "destructive" },
};

function copy(text: string) {
  void navigator.clipboard?.writeText(text);
  toast.success("Copied", { description: text });
}

function OrderPage() {
  const { id } = Route.useParams();
  const { data: order } = useSuspenseQuery(orderQuery(id));
  const qc = useQueryClient();
  const pay = useServerFn(submitPayment);
  const [saving, setSaving] = useState(false);

  if (!order) return null;
  const status = STATUS[order.status] ?? { label: order.status, variant: "navy" as const };
  const awaiting = order.status === "awaiting_payment";

  async function onPay(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setSaving(true);
    try {
      await pay({ data: { orderId: id, mpesaCode: String(f.get("code") ?? ""), mpesaPhone: String(f.get("phone") ?? "") } });
      await qc.invalidateQueries({ queryKey: ["order", id] });
      toast.success("Thank you! We're confirming your payment.");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      toast.error("Couldn't save your payment", {
        description: msg.startsWith("[") ? "Check the M-Pesa code (10 characters) and your phone number." : msg,
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="container-site py-12">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-extrabold text-navy md:text-4xl">Order {order.orderNumber}</h1>
        <Badge variant={status.variant}>{status.label}</Badge>
      </div>
      <p className="mt-2 text-muted-foreground">
        Thanks {order.customerName}! We've saved your order and will call {order.phoneMasked} to confirm delivery
        {order.wantsInstallation ? " and installation" : ""}.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-6">
          {awaiting ? (
            <div className="overflow-hidden rounded-2xl border-2 border-mpesa/40 bg-card shadow-soft">
              <div className="flex items-center gap-2 bg-mpesa px-6 py-3 text-mpesa-foreground">
                <Smartphone className="size-5" />
                <p className="font-display font-bold">Pay {formatKES(order.totalKes)} with M-Pesa</p>
              </div>
              <div className="p-6">
                <ol className="space-y-3 text-sm">
                  <li>1. Open <strong>M-Pesa</strong> → <strong>Lipa na M-Pesa</strong> → <strong>Pay Bill</strong></li>
                  <li className="flex flex-wrap items-center gap-2">
                    2. Business number:
                    <button type="button" onClick={() => copy(MPESA.paybill)} className="inline-flex items-center gap-1.5 rounded-lg bg-muted px-3 py-1 font-display text-lg font-bold text-navy hover:bg-sun-soft">
                      {MPESA.paybillDisplay} <Copy className="size-3.5" />
                    </button>
                    <span className="text-muted-foreground">(KCB)</span>
                  </li>
                  <li className="flex flex-wrap items-center gap-2">
                    3. Account number:
                    <button type="button" onClick={() => copy(MPESA.account)} className="inline-flex items-center gap-1.5 rounded-lg bg-muted px-3 py-1 font-display text-lg font-bold text-navy hover:bg-sun-soft">
                      {MPESA.accountDisplay} <Copy className="size-3.5" />
                    </button>
                  </li>
                  <li className="flex flex-wrap items-center gap-2">
                    4. Amount:
                    <button type="button" onClick={() => copy(String(order.totalKes))} className="inline-flex items-center gap-1.5 rounded-lg bg-muted px-3 py-1 font-display text-lg font-bold text-navy hover:bg-sun-soft">
                      {formatKES(order.totalKes)} <Copy className="size-3.5" />
                    </button>
                  </li>
                  <li>5. Enter your PIN, then type the confirmation code from your SMS below.</li>
                </ol>
                <form onSubmit={onPay} className="mt-6 grid gap-4 rounded-xl bg-muted p-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
                  <div className="grid gap-1.5">
                    <Label htmlFor="code">M-Pesa code</Label>
                    <Input id="code" name="code" required maxLength={10} placeholder="e.g. TKL4ABC123" className="bg-card font-mono uppercase" />
                  </div>
                  <div className="grid gap-1.5">
                    <Label htmlFor="pphone">Phone that paid</Label>
                    <Input id="pphone" name="phone" required type="tel" placeholder="07XX XXX XXX" className="bg-card" />
                  </div>
                  <Button type="submit" variant="mpesa" disabled={saving}>{saving ? "Saving…" : "I've paid"}</Button>
                </form>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border bg-card p-6 shadow-soft">
              <div className="flex items-start gap-3">
                {order.status === "payment_submitted" ? <Clock className="size-6 text-sun" /> : <CheckCircle2 className="size-6 text-success" />}
                <div>
                  <h2 className="font-display text-lg font-bold text-navy">{status.label}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {order.status === "payment_submitted"
                      ? `We received M-Pesa code ${order.mpesaCode}. Our team confirms payments during working hours and will call you.`
                      : "Our team will keep you updated by phone."}
                  </p>
                </div>
              </div>
            </div>
          )}

          <Button asChild variant="outline">
            <a href={whatsappLink(`Hello Lomia, about my order ${order.orderNumber} (${formatKES(order.totalKes)}).`)} target="_blank" rel="noreferrer">
              <MessageCircle /> WhatsApp us about this order
            </a>
          </Button>
        </div>

        <aside className="h-fit rounded-2xl border bg-card p-6 shadow-soft">
          <h2 className="font-display text-lg font-bold text-navy">Items</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {order.items.map((i) => (
              <li key={i.name} className="flex justify-between gap-3">
                <span><strong>{i.quantity} ×</strong> {i.name}</span>
                <span className="shrink-0">{formatKES(i.lineTotalKes)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t pt-4">
            <span className="font-semibold">Total (incl. VAT)</span>
            <span className="font-display text-xl font-extrabold text-navy">{formatKES(order.totalKes)}</span>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            {order.fulfilment === "delivery" ? `Delivery to ${order.town}, ${order.county}` : order.fulfilment === "pickup_lodwar" ? "Pickup: Lodwar office" : "Pickup: Nairobi office"}
            {order.wantsInstallation ? " · Installation requested" : ""}
          </p>
        </aside>
      </div>
    </section>
  );
}
