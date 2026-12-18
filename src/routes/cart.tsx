import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { formatKES } from "@/lib/format";

export const Route = createFileRoute("/cart")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "Your cart | Lomia Energy" },
      { name: "description", content: "Review the solar products in your cart before checking out with M-Pesa." },
      { property: "og:title", content: "Your cart | Lomia Energy" },
      { property: "og:description", content: "Review your solar order and check out with M-Pesa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { lines, subtotal, setQuantity, remove, ready } = useCart();

  if (ready && lines.length === 0) {
    return (
      <div className="container-site py-24 text-center">
        <ShoppingBag className="mx-auto size-12 text-sun" />
        <h1 className="mt-4 text-3xl font-extrabold text-navy">Your cart is empty</h1>
        <p className="mt-2 text-muted-foreground">Not sure what you need? Let our calculator size it for you.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Button asChild variant="sun"><Link to="/size-my-system">Size my system</Link></Button>
          <Button asChild variant="outline"><Link to="/shop">Browse the shop</Link></Button>
        </div>
      </div>
    );
  }

  return (
    <section className="container-site py-12">
      <h1 className="text-3xl font-extrabold text-navy md:text-4xl">Your cart</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <ul className="divide-y rounded-2xl border bg-card">
          {lines.map((l) => (
            <li key={l.productId} className="flex gap-4 p-4">
              <img src={l.image} alt="" className="size-20 shrink-0 rounded-xl bg-surface object-cover" />
              <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <Link to="/shop/$slug" params={{ slug: l.slug }} className="font-semibold leading-snug hover:text-navy">
                    {l.name}
                  </Link>
                  <p className="text-sm text-muted-foreground">{formatKES(l.priceKes)} each</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center rounded-lg border">
                    <Button variant="ghost" size="icon" className="size-8" aria-label="Decrease" onClick={() => setQuantity(l.productId, l.quantity - 1)}><Minus /></Button>
                    <span className="w-8 text-center text-sm font-semibold">{l.quantity}</span>
                    <Button variant="ghost" size="icon" className="size-8" aria-label="Increase" onClick={() => setQuantity(l.productId, l.quantity + 1)}><Plus /></Button>
                  </div>
                  <p className="w-28 text-right font-display font-bold text-navy">{formatKES(l.priceKes * l.quantity)}</p>
                  <Button variant="ghost" size="icon" className="size-8" aria-label={`Remove ${l.name}`} onClick={() => remove(l.productId)}><Trash2 /></Button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <aside className="h-fit rounded-2xl border bg-card p-6 shadow-soft lg:sticky lg:top-32">
          <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal (incl. VAT)</span><span className="font-semibold">{formatKES(subtotal)}</span></div>
          <div className="mt-2 flex justify-between text-sm"><span className="text-muted-foreground">Delivery & installation</span><span>Quoted after order</span></div>
          <div className="mt-4 flex justify-between border-t pt-4"><span className="font-semibold">Total</span><span className="font-display text-2xl font-extrabold text-navy">{formatKES(subtotal)}</span></div>
          <Button asChild variant="sun" size="lg" className="mt-6 w-full">
            <Link to="/checkout">Checkout <ArrowRight /></Link>
          </Button>
          <Button asChild variant="ghost" className="mt-2 w-full"><Link to="/shop">Continue shopping</Link></Button>
        </aside>
      </div>
    </section>
  );
}
