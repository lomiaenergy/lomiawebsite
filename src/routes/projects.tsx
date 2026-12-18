import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/page-hero";

export const Route = createFileRoute("/projects")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Solar projects delivered across Kenya | Lomia Energy" },
      {
        name: "description",
        content:
          "REREC street lights, Wajir schools, Embu hospital back-up, ABC Place Westlands and more — solar projects delivered by Lomia Energy since 2012.",
      },
      { property: "og:title", content: "Projects delivered by Lomia Energy" },
      { property: "og:description", content: "Public institutions, county governments, NGOs and private clients across Kenya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

const MAJOR = [
  ["KES 25.4M", "REREC / REA street lights", "2026 · 146 lights in Kwale, Turkana and Vihiga"],
  ["KES 13.6M", "National Irrigation Authority", "2016–17 · Solar street lighting"],
  ["22 schools", "REREC / REA, Wajir County", "2015 · Solar PV systems commissioned"],
  ["KES 5.2M", "World Vision, Kisaku Dispensary", "2019–20 · Homa Bay County"],
  ["KES 3.4M", "Embu County Referral Hospital", "2020 · 10 kVA solar back-up"],
  ["KES 63M+", "Kenya Power substation civil works", "Migori, Ikonge, Muhoroni, Westlands"],
];

const INSTALLS = [
  ["ABC Place", "Westlands, Nairobi", "Grid-tie", "30.00 kWp", "Dec 2024"],
  ["Zahid A.", "Muthaiga, Nairobi", "Off-grid", "26.04 kWp", "Dec 2024"],
  ["A. Sagar", "Bamburi, Mombasa", "Solar hybrid", "12.30 kWp", "Mar 2025"],
  ["Nexus Business Centre", "Kamakis, Ruiru", "Off-grid", "11.20 kWp", "Feb 2025"],
  ["Pembe Flour Mills", "South B, Nairobi", "Borehole solar", "10.20 kWp", "Oct 2022"],
  ["Kevinsons Poultry", "Rongai, Kajiado", "Off-grid", "10.00 kWp", "Sep 2024"],
  ["Wicks Mwethi", "Muthaiga, Nairobi", "Solar hybrid", "7.50 kWp", "Jun 2025"],
  ["Amref Sacco", "Kasarani, Nairobi", "Borehole solar", "6.96 kWp", "Oct 2024"],
  ["Jamia Mosque", "Lodwar", "Solar hybrid", "6.20 kWp", "Jan 2025"],
];

const CLIENTS = ["REREC / REA", "Kenya Power", "National Irrigation Authority", "World Vision", "County Governments", "KCB Bank"];

function ProjectsPage() {
  return (
    <>
      <PageHero eyebrow="Track record" title="Projects we have delivered">
        Public institutions, county governments, NGOs and private clients across Kenya.
      </PageHero>

      <section className="container-site py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MAJOR.map(([v, t, s]) => (
            <article key={t} className="rounded-2xl border bg-card p-6 shadow-soft">
              <p className="font-display text-3xl font-extrabold text-sun">{v}</p>
              <h2 className="mt-3 font-bold text-navy">{t}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{s}</p>
            </article>
          ))}
        </div>

        <h2 className="mt-20 text-2xl font-extrabold text-navy md:text-3xl">Commercial and private installations</h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border bg-card shadow-soft">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-muted text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                {["Client", "Location", "System", "Capacity", "Date"].map((h) => (
                  <th key={h} className="px-5 py-3 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              {INSTALLS.map((r) => (
                <tr key={r[0]} className="hover:bg-surface">
                  <td className="px-5 py-3 font-semibold text-navy">{r[0]}</td>
                  <td className="px-5 py-3">{r[1]}</td>
                  <td className="px-5 py-3">{r[2]}</td>
                  <td className="px-5 py-3 font-display font-bold">{r[3]}</td>
                  <td className="px-5 py-3 text-muted-foreground">{r[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {CLIENTS.map((c) => (
            <span key={c} className="rounded-full border bg-card px-5 py-2 font-display text-sm font-bold text-navy/70">
              {c}
            </span>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button asChild variant="sun" size="lg"><Link to="/contact">Start your project</Link></Button>
        </div>
      </section>
    </>
  );
}
