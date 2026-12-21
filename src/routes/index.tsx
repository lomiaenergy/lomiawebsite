import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Building2,
  ClipboardList,
  HardHat,
  Landmark,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/site/product-card";
import { LatestNews } from "@/components/news/latest-news";
import { QuickEstimate } from "@/components/site/quick-estimate";
import { CATEGORIES } from "@/lib/categories";
import { MPESA } from "@/lib/site";
import { productsQuery } from "@/lib/shop.queries";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Lomia Energy — Solar systems, shop & M-Pesa checkout in Kenya" },
      {
        name: "description",
        content:
          "Size your solar system in minutes, shop panels, inverters, lithium batteries and complete home kits, and pay with M-Pesa. EPRA-licensed since 2012.",
      },
      { property: "og:title", content: "Lomia Energy — Solar sized, supplied and financed" },
      {
        property: "og:description",
        content: "Size your system, shop solar components and complete home kits, and pay with M-Pesa.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery()),
  component: Home,
});

const CATEGORY_IMAGES: Record<string, string> = {
  kits: "/images/products/kit.webp",
  panels: "/images/products/panel.webp",
  inverters: "/images/products/inverter.webp",
  "lithium-batteries": "/images/products/battery.webp",
  batteries: "/images/products/leadacid.webp",
  "charge-controllers": "/images/products/controller.webp",
  "water-heating": "/images/products/water-heater.webp",
  "heat-pumps": "/images/products/heatpump.webp",
};

const TRUST = [
  { icon: ShieldCheck, title: "EPRA licensed", text: "Solar PV contractor C1 & V1" },
  { icon: BadgeCheck, title: "NCA 5", text: "Electrical & water works" },
  { icon: Building2, title: "Since 2012", text: "Registered Kenyan company" },
  { icon: Landmark, title: "KCB financing", text: "Green Energy Transition MOU" },
  { icon: MapPin, title: "Kenya-wide", text: "Lodwar & Nairobi offices" },
];

const STEPS = [
  { icon: ClipboardList, title: "Size & design", text: "Use our calculator or book a site survey. We do the load analysis and bill of quantities." },
  { icon: PackageCheck, title: "Supply", text: "Genuine Deye, Victron, Jinko and Chloride Exide equipment, delivered countrywide." },
  { icon: HardHat, title: "Install & commission", text: "Licensed technicians install, test and hand over — including remote sites." },
  { icon: Banknote, title: "Pay or finance", text: "Pay via M-Pesa Paybill or spread the cost with KCB clean energy financing." },
];

const FAQS = [
  { q: "How do I pay for an order?", a: `Place your order online, then pay with M-Pesa to KCB Paybill ${MPESA.paybillDisplay}, Account ${MPESA.accountDisplay}. Enter your M-Pesa confirmation code on the order page and we confirm within working hours.` },
  { q: "Do you deliver and install outside Nairobi?", a: "Yes. Our head office is in Lodwar with an office in Nairobi, and we have delivered projects in Turkana, Wajir, Homa Bay, Embu, Mombasa and more — including off-grid sites." },
  { q: "Are installation and mounting included in kit prices?", a: "Kit prices cover panels, inverter and battery. Mounting, cabling and installation depend on your roof and distance, so we quote them after a quick site check." },
  { q: "Can I finance my system?", a: "We have a Green Energy Transition MOU with KCB Bank Kenya. Eligibility and terms are set by the bank; we help with site audits and project evaluation." },
  { q: "Are you licensed?", a: "Yes. Lomia Energy holds EPRA solar PV contractor licences (Class C1 and V1) and NCA 5 registrations for electrical engineering and water works." },
];

function Home() {
  const { data: products } = useSuspenseQuery(productsQuery());
  const kits = products.filter((p) => p.category === "kits").slice(0, 4);
  const popular = products.filter((p) => p.featured && p.category !== "kits").slice(0, 8);
  const counts = products.reduce<Record<string, number>>((acc, p) => ({ ...acc, [p.category]: (acc[p.category] ?? 0) + 1 }), {});

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src="/images/hero.webp"
          alt="Lomia technicians installing solar panels on a Nairobi rooftop"
          className="absolute inset-0 -z-20 size-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 -z-10 bg-hero-fade" />
        <div className="container-site grid items-center gap-10 py-16 md:py-24 lg:grid-cols-[1.3fr_1fr]">
          <div className="animate-rise text-navy-foreground">
            <p className="eyebrow">Solar · Storage · Financing</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] md:text-6xl">
              Solar power, sized for you. <span className="text-sun">Built to last.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-navy-foreground/85">
              Work out the right system for your home or business in two minutes, order genuine equipment online and pay
              with M-Pesa. Installed by EPRA-licensed engineers anywhere in Kenya.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="sun" size="xl">
                <Link to="/size-my-system">
                  Size my system <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline-light" size="xl">
                <Link to="/shop">Shop solar</Link>
              </Button>
            </div>
            <p className="mt-6 flex items-center gap-2 text-sm text-navy-foreground/75">
              <Smartphone className="size-4 text-sun" /> Pay with M-Pesa · KCB Paybill {MPESA.paybillDisplay}
            </p>
          </div>
          <div className="animate-rise [animation-delay:150ms]">
            <QuickEstimate />
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="border-b bg-card">
        <div className="container-site grid grid-cols-2 gap-6 py-8 md:grid-cols-5">
          {TRUST.map((t) => (
            <div key={t.title} className="flex items-start gap-3">
              <t.icon className="mt-0.5 size-5 shrink-0 text-sun" />
              <div>
                <p className="font-display text-sm font-bold text-navy">{t.title}</p>
                <p className="text-xs text-muted-foreground">{t.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container-site py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Shop</p>
            <h2 className="mt-2 text-3xl font-extrabold text-navy md:text-4xl">Everything for your solar system</h2>
          </div>
          <Button asChild variant="outline">
            <Link to="/shop">
              View all {products.length} products <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.id}
              to="/shop"
              search={{ category: c.id }}
              className="group relative overflow-hidden rounded-2xl border bg-card shadow-soft transition-shadow hover:shadow-lift"
            >
              <div className="aspect-[4/3] overflow-hidden bg-surface">
                <img src={CATEGORY_IMAGES[c.id]} alt="" loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex items-center justify-between p-4">
                <div>
                  <p className="font-display font-bold text-navy">{c.label}</p>
                  <p className="text-xs text-muted-foreground">{counts[c.id] ?? 0} products</p>
                </div>
                <ArrowRight className="size-4 text-sun transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Kits */}
      <section className="bg-surface py-20">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="eyebrow">Complete home systems</p>
            <h2 className="mt-2 text-3xl font-extrabold text-navy md:text-4xl">Matched kits, ready to install</h2>
            <p className="mt-3 text-muted-foreground">
              Panels, inverter and lithium battery chosen to work together. Not sure which one? Our calculator picks it for
              you.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {kits.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Popular */}
      <section className="container-site py-20">
        <p className="eyebrow">Popular components</p>
        <h2 className="mt-2 text-3xl font-extrabold text-navy md:text-4xl">Genuine brands, fair prices</h2>
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {popular.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gradient-navy py-20 text-navy-foreground">
        <div className="container-site">
          <p className="eyebrow">How we work</p>
          <h2 className="mt-2 max-w-2xl text-3xl font-extrabold md:text-4xl">One accountable team from first visit to handover</h2>
          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-navy-foreground/10 bg-navy-foreground/5 p-6">
                <div className="flex items-center justify-between">
                  <s.icon className="size-7 text-sun" />
                  <span className="font-display text-3xl font-extrabold text-navy-foreground/15">0{i + 1}</span>
                </div>
                <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-navy-foreground/75">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Projects teaser */}
      <section className="container-site grid gap-10 py-20 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="eyebrow">Track record</p>
          <h2 className="mt-2 text-3xl font-extrabold text-navy md:text-4xl">Trusted by government, NGOs and homeowners</h2>
          <p className="mt-4 text-muted-foreground">
            From 146 solar street lights for REREC across three counties to hospital back-up in Embu and grid-tied plazas in
            Westlands.
          </p>
          <Button asChild variant="navy" className="mt-6">
            <Link to="/projects">
              See our projects <ArrowRight />
            </Link>
          </Button>
        </div>
        <dl className="grid grid-cols-2 gap-4">
          {[
            ["KES 25.4M", "REREC street lights, 2026"],
            ["22 schools", "Solar PV, Wajir County"],
            ["KES 63M+", "Kenya Power substation works"],
            ["30 kWp", "ABC Place, Westlands"],
          ].map(([v, l]) => (
            <div key={l} className="rounded-2xl border bg-card p-6 shadow-soft">
              <dt className="font-display text-3xl font-extrabold text-sun">{v}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{l}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Payments & financing */}
      <section className="container-site">
        <div className="grid overflow-hidden rounded-3xl border bg-card shadow-soft md:grid-cols-2">
          <div className="p-8 md:p-10">
            <span className="inline-flex items-center gap-2 rounded-full bg-success-soft px-3 py-1 text-xs font-semibold text-success">
              <Smartphone className="size-3.5" /> M-Pesa
            </span>
            <h3 className="mt-4 text-2xl font-extrabold text-navy">Pay with M-Pesa, the simple way</h3>
            <p className="mt-2 text-muted-foreground">Order online, then pay from your phone:</p>
            <ol className="mt-4 space-y-1.5 text-sm">
              <li>1. Lipa na M-Pesa → Pay Bill</li>
              <li>2. Business no. <strong className="font-display text-navy">{MPESA.paybillDisplay}</strong> (KCB)</li>
              <li>3. Account no. <strong className="font-display text-navy">{MPESA.accountDisplay}</strong></li>
              <li>4. Enter your confirmation code on the order page</li>
            </ol>
          </div>
          <div className="relative bg-sun-soft p-8 md:p-10">
            <Landmark className="size-8 text-sun" />
            <h3 className="mt-4 text-2xl font-extrabold text-navy">Or spread the cost with KCB</h3>
            <p className="mt-2 text-foreground/80">
              Low-interest clean energy asset financing, with repayments aligned to your electricity savings.
            </p>
            <Button asChild variant="navy" className="mt-6">
              <Link to="/solutions" hash="financing">Ask about financing</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <LatestNews />

      <section className="container-site grid gap-10 py-20 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-2 text-3xl font-extrabold text-navy md:text-4xl">Questions before you start</h2>
          <p className="mt-3 text-muted-foreground">Still unsure? Our engineers are a WhatsApp message away.</p>
          <Button asChild variant="sun" className="mt-6">
            <Link to="/contact">Get a quote</Link>
          </Button>
        </div>
        <Accordion type="single" collapsible className="rounded-2xl border bg-card px-6 shadow-soft">
          {FAQS.map((f) => (
            <AccordionItem key={f.q} value={f.q}>
              <AccordionTrigger className="text-left font-semibold">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  );
}
