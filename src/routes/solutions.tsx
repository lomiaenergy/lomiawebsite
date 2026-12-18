import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Battery, Building2, Check, Droplets, Factory, Flame, Lamp, Landmark, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/page-hero";

export const Route = createFileRoute("/solutions")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Solar solutions & KCB financing | Lomia Energy" },
      {
        name: "description",
        content:
          "Commercial and home solar, battery storage, solar water pumping and heating, street lighting and electrical works — with KCB clean energy financing.",
      },
      { property: "og:title", content: "Solar solutions for every site — Lomia Energy" },
      { property: "og:description", content: "EPC solar, storage, pumping, heating, street lighting and KCB financing across Kenya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SolutionsPage,
});

const SOLUTIONS = [
  { icon: Factory, title: "Commercial & industrial solar", text: "Grid-tied, off-grid and hybrid systems for factories, plazas and agro-processing." },
  { icon: Battery, title: "Battery energy storage", text: "Lithium storage for backup and off-grid sites, paired with solar PV." },
  { icon: Building2, title: "Schools & institutions", text: "Solar plants for schools, TVET colleges, hospitals and government facilities." },
  { icon: Droplets, title: "Solar water pumping", text: "Turnkey borehole systems for communities, livestock and irrigation.", img: "/images/pump.webp" },
  { icon: Flame, title: "Solar water heating", text: "Pressurised systems from 100 L to 300 L and above for homes, guest houses and institutions." },
  { icon: Lamp, title: "Solar street lighting", text: "Stand-alone lights for towns, county roads and markets.", img: "/images/streetlight.webp" },
  { icon: Wrench, title: "Electrical & civil works", text: "Substation civil works, switchgear, transmission lines and generator panel integration." },
];

function SolutionsPage() {
  return (
    <>
      <PageHero eyebrow="What we do" title="Solar solutions for every site">
        Tell us what you want to power — we survey, design, supply, install and help you finance it.
      </PageHero>

      <section className="container-site py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((s) => (
            <article key={s.title} className="flex flex-col overflow-hidden rounded-2xl border bg-card shadow-soft">
              {s.img && <img src={s.img} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" />}
              <div className="flex flex-1 flex-col p-6">
                <s.icon className="size-7 text-sun" />
                <h2 className="mt-4 text-lg font-bold text-navy">{s.title}</h2>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{s.text}</p>
                <Link to="/contact" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-sun">
                  Ask for a quote <ArrowRight className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="financing" className="container-site scroll-mt-32">
        <div className="grid gap-10 overflow-hidden rounded-3xl bg-gradient-navy p-8 text-navy-foreground md:grid-cols-2 md:p-12">
          <div>
            <Landmark className="size-9 text-sun" />
            <p className="eyebrow mt-4">Clean energy financing</p>
            <h2 className="mt-2 text-3xl font-extrabold">Go solar without paying the full cost upfront</h2>
            <p className="mt-4 text-navy-foreground/80">
              Our Green Energy Transition partnership with KCB Bank Kenya Limited helps commercial, agricultural and
              institutional clients finance their systems. Eligibility and terms are set by the bank.
            </p>
            <Button asChild variant="sun" size="lg" className="mt-8">
              <Link to="/contact">Ask about financing</Link>
            </Button>
          </div>
          <ul className="space-y-4 self-center">
            {[
              "Low-interest clean energy asset financing",
              "Repayments aligned to your utility savings",
              "Site audits, project evaluation and faster approvals",
              "One accountable EPC contractor from survey to commissioning",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3 rounded-xl bg-navy-foreground/5 p-4">
                <Check className="mt-0.5 size-5 shrink-0 text-sun" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
