import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowLeft, Check, MessageCircle, Minus, Plus, ShieldCheck, ShoppingCart, Truck, Wrench } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/site/product-card";
import { QuoteForm } from "@/components/site/quote-form";
import { useCart } from "@/lib/cart";
import { categoryLabel } from "@/lib/categories";
import { canAddToCart, productPriceLabel } from "@/lib/product-pricing";
import { MPESA, whatsappLink } from "@/lib/site";
import { productQuery, productsQuery } from "@/lib/shop.queries";

export const Route = createFileRoute("/shop/$slug")({
  staticData: { sitemap: true },
  loader: async ({ context, params }) => {
    const product = await context.queryClient.ensureQueryData(productQuery(params.slug));
    if (!product) throw notFound();
    await context.queryClient.ensureQueryData(productsQuery());
    return { name: product.name, description: product.short_description };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} | Lomia Energy shop` },
          { name: "description", content: loaderData.description },
          { property: "og:title", content: loaderData.name },
          { property: "og:description", content: loaderData.description },
          { property: "og:type", content: "product" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Product unavailable | Lomia Energy" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="container-site py-24 text-center">
      <h1 className="text-3xl font-extrabold text-navy">Product not found</h1>
      <p className="mt-2 text-muted-foreground">It may have been renamed or sold out.</p>
      <Button asChild variant="navy" className="mt-6">
        <Link to="/shop">Back to the shop</Link>
      </Button>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const { data: product } = useSuspenseQuery(productQuery(slug));
  const { data: all } = useSuspenseQuery(productsQuery());
  const { add } = useCart();
  const [qty, setQty] = useState(1);

  if (!product) return null;
  const related = all.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const specs = Object.entries(product.specs);
  const isKit = product.category === "kits";
  const purchasable = canAddToCart(product);
  const whatsappMessage = product.price_on_request
    ? `Hello Lomia, please send me a quote for: ${product.name}.`
    : `Hello Lomia, I'm interested in: ${product.name} (${productPriceLabel(product)}).`;

  return (
    <>
      <section className="container-site py-8">
        <Link to="/shop" search={{ category: product.category }} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-navy">
          <ArrowLeft className="size-4" /> {categoryLabel(product.category)}
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border bg-surface">
            <img src={product.image_url} alt={product.name} className="aspect-square size-full object-cover" />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="navy">{product.brand}</Badge>
              {isKit && <Badge variant="sun">Complete system</Badge>}
              <Badge variant="success"><Check className="mr-1 size-3" /> {purchasable ? "Available to order" : "Available to quote"}</Badge>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight text-navy md:text-4xl">{product.name}</h1>
            <p className="mt-3 text-lg text-muted-foreground">{product.short_description}</p>

            <div className="mt-6">
              <p className="font-display text-4xl font-extrabold text-navy">{productPriceLabel(product)}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {product.price_on_request ? "Tell us the quantity and location for a current price." : "Including 16% VAT"}
              </p>
            </div>

            {purchasable ? (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="flex items-center rounded-xl border bg-card">
                  <Button variant="ghost" size="icon" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                    <Minus />
                  </Button>
                  <span className="w-10 text-center font-semibold" aria-live="polite">{qty}</span>
                  <Button variant="ghost" size="icon" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(500, q + 1))}>
                    <Plus />
                  </Button>
                </div>
                <Button
                  variant="sun"
                  size="lg"
                  onClick={() => {
                    add({ productId: product.id, slug: product.slug, name: product.name, image: product.image_url, priceKes: product.price_kes }, qty);
                    toast.success("Added to cart", {
                      description: `${qty} × ${product.name}`,
                      action: { label: "View cart", onClick: () => (window.location.href = "/cart") },
                    });
                  }}
                >
                  <ShoppingCart /> Add to cart
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={whatsappLink(whatsappMessage)} target="_blank" rel="noreferrer">
                    <MessageCircle /> Ask on WhatsApp
                  </a>
                </Button>
              </div>
            ) : (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button asChild variant="sun" size="lg">
                  <a href="#product-quote"><MessageCircle /> Request a quote</a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={whatsappLink(whatsappMessage)} target="_blank" rel="noreferrer">
                    Ask on WhatsApp
                  </a>
                </Button>
              </div>
            )}

            <ul className="mt-8 grid gap-3 text-sm sm:grid-cols-3">
              <li className="flex items-start gap-2 rounded-xl bg-muted p-3"><Truck className="size-4 shrink-0 text-sun" /> Delivery countrywide or pickup in Lodwar / Nairobi</li>
              <li className="flex items-start gap-2 rounded-xl bg-muted p-3"><Wrench className="size-4 shrink-0 text-sun" /> Installation by EPRA-licensed technicians</li>
              <li className="flex items-start gap-2 rounded-xl bg-muted p-3"><ShieldCheck className="size-4 shrink-0 text-sun" /> Genuine equipment with manufacturer warranty</li>
            </ul>

            {specs.length > 0 && (
              <div className="mt-8">
                <h2 className="text-lg font-bold text-navy">{isKit ? "What's in the kit" : "Specifications"}</h2>
                <dl className="mt-3 divide-y rounded-2xl border bg-card">
                  {specs.map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[140px_1fr] gap-4 px-4 py-3 text-sm">
                      <dt className="text-muted-foreground">{k}</dt>
                      <dd className="font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <p className="mt-6 text-sm text-muted-foreground">
              {product.price_on_request ? (
                "We'll confirm current stock, pricing, delivery and installation in your written quote."
              ) : (
                <>
                  Pay with M-Pesa to KCB Paybill <strong className="text-foreground">{MPESA.paybillDisplay}</strong>, Account{" "}
                  <strong className="text-foreground">{MPESA.accountDisplay}</strong> after placing your order.
                </>
              )}
            </p>
          </div>
        </div>
      </section>

      {product.price_on_request && (
        <section id="product-quote" className="scroll-mt-24 border-y bg-surface py-12">
          <div className="container-site grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow">Product enquiry</p>
              <h2 className="mt-2 text-2xl font-extrabold text-navy">Request a current price</h2>
              <p className="mt-3 text-muted-foreground">
                Send your details and a Lomia engineer will confirm availability, delivered pricing and compatible system components.
              </p>
            </div>
            <QuoteForm
              defaultType="Product or equipment quote"
              defaultDetails={`Please quote for ${product.name}. Quantity: 1. Delivery location: `}
              compact
            />
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="container-site py-12">
          <h2 className="text-2xl font-extrabold text-navy">You may also need</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
