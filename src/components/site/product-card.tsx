import { Link } from "@tanstack/react-router";
import { MessageCircle, Plus } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { categoryLabel } from "@/lib/categories";
import { canAddToCart, productPriceLabel } from "@/lib/product-pricing";
import type { Product } from "@/lib/shop.functions";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const specs = Object.entries(product.specs).filter(([k]) => k !== "Includes").slice(0, 2);
  const purchasable = canAddToCart(product);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-soft transition-shadow hover:shadow-lift">
      <Link to="/shop/$slug" params={{ slug: product.slug }} className="relative block aspect-square overflow-hidden bg-surface">
        <img
          src={product.image_url}
          alt={product.name}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.category === "kits" && (
          <Badge variant="sun" className="absolute left-3 top-3">Complete system</Badge>
        )}
        {product.price_on_request && (
          <Badge variant="navy" className="absolute left-3 top-3">Quote only</Badge>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium text-muted-foreground">
          {product.brand} · {categoryLabel(product.category)}
        </p>
        <Link to="/shop/$slug" params={{ slug: product.slug }} className="mt-1">
          <h3 className="line-clamp-2 text-[0.95rem] font-semibold leading-snug hover:text-navy">{product.name}</h3>
        </Link>
        {specs.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {specs.map(([k, v]) => (
              <li key={k} className="rounded-md bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
                {v}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <div>
            <p className="font-display text-lg font-bold text-navy">{productPriceLabel(product)}</p>
            <p className="text-[11px] text-muted-foreground">
              {product.price_on_request ? "Stock & delivery confirmed for you" : "Incl. VAT"}
            </p>
          </div>
          {purchasable ? (
            <Button
              size="sm"
              variant="navy"
              aria-label={`Add ${product.name} to cart`}
              onClick={() => {
                add({
                  productId: product.id,
                  slug: product.slug,
                  name: product.name,
                  image: product.image_url,
                  priceKes: product.price_kes,
                });
                toast.success("Added to cart", { description: product.name });
              }}
            >
              <Plus /> Add
            </Button>
          ) : (
            <Button asChild size="sm" variant="outline" aria-label={`Request a quote for ${product.name}`}>
              <Link to="/shop/$slug" params={{ slug: product.slug }}>
                <MessageCircle /> Quote
              </Link>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
