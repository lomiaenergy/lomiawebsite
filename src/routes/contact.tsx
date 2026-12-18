import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/page-hero";
import { QuoteForm } from "@/components/site/quote-form";
import { SITE, telLink, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Contact Lomia Energy — get a solar quote" },
      {
        name: "description",
        content: "Get a solar quote from Lomia Energy. Offices in Lodwar and Nairobi. Call +254 707 693 326 or WhatsApp us.",
      },
      { property: "og:title", content: "Get a quote from Lomia Energy" },
      { property: "og:description", content: "Offices in Lodwar and Nairobi. Call, WhatsApp or send the form." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const LEADERSHIP = [
  ["Abdullahi Hassan Mohamed", "Overall Director"],
  ["Yassin Yusuf Ali", "Executive Director"],
  ["Ahmed Farah", "Operations Manager & Chief Engineer"],
  ["Hansroy Ochieng", "ICT Operations Director"],
  ["Sylvester Nyaolo Juma", "Lead Solar PV Technician, EPRA Class T3"],
] as const;

function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Get a quote for your site">
        Message us on WhatsApp or send the form. We reply with the next steps within one working day.
      </PageHero>

      <section className="container-site grid gap-10 py-16 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-6">
          <Button asChild variant="mpesa" size="xl" className="w-full sm:w-auto">
            <a href={whatsappLink("Hello Lomia Energy, I'd like a solar quote.")} target="_blank" rel="noreferrer">
              <MessageCircle /> Chat on WhatsApp
            </a>
          </Button>
          {SITE.offices.map((o) => (
            <div key={o.label} className="flex gap-3">
              <MapPin className="mt-1 size-5 shrink-0 text-sun" />
              <div>
                <p className="font-display font-bold text-navy">{o.label}</p>
                {o.lines.map((l) => <p key={l} className="text-sm text-muted-foreground">{l}</p>)}
              </div>
            </div>
          ))}
          <div className="flex gap-3">
            <Phone className="mt-1 size-5 shrink-0 text-sun" />
            <div>
              <p className="font-display font-bold text-navy">Phone</p>
              {SITE.phones.map((p) => (
                <a key={p} href={telLink(p)} className="block text-sm text-muted-foreground hover:text-navy">{p}</a>
              ))}
            </div>
          </div>
          <div className="flex gap-3">
            <Mail className="mt-1 size-5 shrink-0 text-sun" />
            <div>
              <p className="font-display font-bold text-navy">Email</p>
              <a href={`mailto:${SITE.email}`} className="text-sm text-muted-foreground hover:text-navy">{SITE.email}</a>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border bg-card p-6 shadow-soft md:p-8">
          <h2 className="text-2xl font-extrabold text-navy">Send an enquiry</h2>
          <p className="mt-1 text-sm text-muted-foreground">Send your location, recent electricity bills and what you want to power.</p>
          <div className="mt-6">
            <QuoteForm />
          </div>
        </div>
      </section>

      <section className="container-site">
        <h2 className="text-2xl font-extrabold text-navy">Our leadership</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {LEADERSHIP.map(([n, r]) => (
            <li key={n} className="rounded-2xl border bg-card p-5 shadow-soft">
              <div className="grid size-12 place-items-center rounded-full bg-gradient-sun font-display font-bold text-sun-foreground">
                {n.split(" ").map((w) => w[0]).slice(0, 2).join("")}
              </div>
              <p className="mt-4 font-bold text-navy">{n}</p>
              <p className="text-sm text-muted-foreground">{r}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
