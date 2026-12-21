import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { CATEGORIES } from "@/lib/categories";
import { MPESA, SITE, telLink } from "@/lib/site";
import { useStaffSession } from "@/lib/staff-session";

export function SiteFooter() {
  const { user } = useStaffSession();
  return (
    <footer className="mt-24 bg-gradient-navy text-navy-foreground">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="inline-block rounded-xl bg-card p-3">
            <img src="/images/lomia-logo.png" alt="Lomia Energy Ltd" className="h-12 w-auto" loading="lazy" />
          </div>
          <p className="mt-5 max-w-xs text-sm text-navy-foreground/75">
            EPRA-licensed solar PV contractor (Class C1 &amp; V1) and NCA 5 registered. Designing, supplying and
            financing solar across Kenya since 2012.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-sun">Shop</h3>
          <ul className="mt-4 space-y-2 text-sm text-navy-foreground/80">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link to="/shop" search={{ category: c.id }} className="hover:text-sun">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-sun">Company</h3>
          <ul className="mt-4 space-y-2 text-sm text-navy-foreground/80">
            <li><Link to="/size-my-system" className="hover:text-sun">Size my system</Link></li>
            <li><Link to="/solutions" className="hover:text-sun">Solutions &amp; financing</Link></li>
            <li><Link to="/projects" className="hover:text-sun">Projects</Link></li>
            <li><Link to="/news" search={{}} className="hover:text-sun">News &amp; press</Link></li>
            <li><Link to="/contact" className="hover:text-sun">Contact &amp; quotes</Link></li>
            <li><Link to="/cart" className="hover:text-sun">Your cart</Link></li>
            <li><Link to="/admin" className="hover:text-sun">{user ? "Staff account" : "Staff sign in"}</Link></li>
          </ul>
        </div>

        <div className="space-y-4 text-sm text-navy-foreground/80">
          <h3 className="text-sm font-bold uppercase tracking-wider text-sun">Talk to us</h3>
          {SITE.offices.map((o) => (
            <p key={o.label} className="flex gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-sun" />
              <span>
                <strong className="text-navy-foreground">{o.label}:</strong> {o.lines.join(", ")}
              </span>
            </p>
          ))}
          <p className="flex gap-2">
            <Phone className="mt-0.5 size-4 shrink-0 text-sun" />
            <span className="flex flex-col">
              {SITE.phones.map((p) => (
                <a key={p} href={telLink(p)} className="hover:text-sun">{p}</a>
              ))}
            </span>
          </p>
          <p className="flex gap-2">
            <Mail className="mt-0.5 size-4 shrink-0 text-sun" />
            <a href={`mailto:${SITE.email}`} className="hover:text-sun">{SITE.email}</a>
          </p>
          <div className="rounded-xl border border-navy-foreground/15 bg-navy-foreground/5 p-4">
            <p className="text-xs uppercase tracking-wider text-navy-foreground/60">Pay with M-Pesa</p>
            <p className="mt-1 font-display text-navy-foreground">
              Paybill <strong>{MPESA.paybillDisplay}</strong> · Acc <strong>{MPESA.accountDisplay}</strong>
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-navy-foreground/10">
        <div className="container-site flex flex-col gap-2 py-6 text-xs text-navy-foreground/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Lomia Energy Limited. All rights reserved.</p>
          <p>{SITE.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
