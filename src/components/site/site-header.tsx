import { Link } from "@tanstack/react-router";
import { Menu, Phone, ShoppingCart, Sun } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart";
import { SITE, telLink } from "@/lib/site";

const NAV = [
  { to: "/size-my-system", label: "Size my system" },
  { to: "/shop", label: "Shop" },
  { to: "/solutions", label: "Solutions" },
  { to: "/projects", label: "Projects" },
  { to: "/news", label: "News" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-navy text-navy-foreground">
        <div className="container-site flex h-9 items-center justify-between gap-4 text-xs">
          <p className="hidden truncate sm:block">
            EPRA-licensed solar contractor (C1 &amp; V1) · Lodwar &amp; Nairobi · Delivery countrywide
          </p>
          <p className="truncate sm:hidden">EPRA-licensed · Delivery countrywide</p>
          <a href={telLink(SITE.phones[0])} className="flex shrink-0 items-center gap-1.5 font-semibold hover:text-sun">
            <Phone className="size-3.5" /> {SITE.phones[0]}
          </a>
        </div>
      </div>
      <div className="border-b bg-background/90 backdrop-blur-md">
        <div className="container-site flex h-[72px] items-center justify-between gap-6">
          <Link to="/" className="shrink-0" aria-label="Lomia Energy home">
            <img src="/images/lomia-logo.png" alt="Lomia Energy Ltd" className="h-12 w-auto" width={124} height={60} />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
                activeProps={{ className: "text-navy bg-navy-soft" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="icon" className="relative" aria-label="Cart">
              <Link to="/cart">
                <ShoppingCart className="size-5!" />
                {ready && count > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 grid min-w-5 place-items-center rounded-full bg-sun px-1 text-[11px] font-bold text-sun-foreground">
                    {count}
                  </span>
                )}
              </Link>
            </Button>
            <Button asChild variant="sun" className="hidden sm:inline-flex">
              <Link to="/size-my-system">
                <Sun /> Size my system
              </Link>
            </Button>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                  <Menu className="size-5!" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <img src="/images/lomia-logo.png" alt="Lomia Energy Ltd" className="mt-2 h-12 w-auto" />
                <nav className="mt-8 flex flex-col gap-1">
                  {[{ to: "/", label: "Home" } as const, ...NAV].map((n) => (
                    <Link
                      key={n.to}
                      to={n.to}
                      onClick={() => setOpen(false)}
                      className="rounded-lg px-3 py-3 text-base font-medium hover:bg-muted"
                      activeProps={{ className: "bg-navy-soft text-navy" }}
                      activeOptions={{ exact: n.to === "/" }}
                    >
                      {n.label}
                    </Link>
                  ))}
                </nav>
                <Button asChild variant="sun" className="mt-6 w-full">
                  <a href={telLink(SITE.phones[0])}>
                    <Phone /> Call {SITE.phones[0]}
                  </a>
                </Button>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
