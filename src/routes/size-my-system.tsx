import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { BatteryCharging, Cpu, Minus, Plus, ShoppingCart, SunMedium, Trash2, Zap } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHero } from "@/components/site/page-hero";
import { QuoteForm } from "@/components/site/quote-form";
import { SizingBreakdown } from "@/components/site/sizing-breakdown";
import { useCart } from "@/lib/cart";
import { formatKES, formatNumber } from "@/lib/format";
import { productsQuery } from "@/lib/shop.queries";
import {
  APPLIANCE_PRESETS,
  PANEL_WATTS,
  REGIONS,
  breakdownAsText,
  buildBreakdown,
  dailyWhFromAppliances,
  dailyWhFromBill,
  estimatePeakWFromDaily,
  peakWFromAppliances,
  recommendKit,
  sizeSystem,
  type ApplianceLine,
  type RegionId,
  type SystemType,
} from "@/lib/sizing";

export const Route = createFileRoute("/size-my-system")({
  staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): { bill?: number | undefined } => {
    const n = Number(search['bill']);
    return Number.isFinite(n) && n > 0 ? { bill: Math.min(n, 5_000_000) } : {};
  },
  head: () => ({
    meta: [
      { title: "Size my solar system — Lomia Energy calculator" },
      {
        name: "description",
        content:
          "Free solar sizing calculator for Kenya. Enter your KPLC bill or appliances to get the panels, inverter and battery you need — and a matching kit.",
      },
      { property: "og:title", content: "Size your solar system in 2 minutes — Lomia Energy" },
      { property: "og:description", content: "Enter your KPLC bill or appliances and get a recommended solar system and kit." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery()),
  component: SizingPage,
});

const SYSTEM_TYPES: { id: SystemType; label: string; text: string }[] = [
  { id: "hybrid", label: "Hybrid", text: "Solar + battery + KPLC. Cuts bills and covers outages." },
  { id: "off-grid", label: "Off-grid", text: "No KPLC connection. Battery carries you through the night." },
  { id: "grid-tied", label: "Grid-tied", text: "Daytime savings only, no battery." },
];

let lineId = 0;
const newLine = (p: Omit<ApplianceLine, "id" | "qty">, qty = 1): ApplianceLine => ({ ...p, qty, id: `l${++lineId}` });

const STARTER_LINES: ApplianceLine[] = [
  newLine(APPLIANCE_PRESETS[0]!, 8),
  newLine(APPLIANCE_PRESETS[1]!, 1),
  newLine(APPLIANCE_PRESETS[2]!, 1),
  newLine(APPLIANCE_PRESETS[4]!, 1),
  newLine(APPLIANCE_PRESETS[6]!, 2),
];

function SizingPage() {
  const search = Route.useSearch();
  const { data: products } = useSuspenseQuery(productsQuery());
  const { add } = useCart();

  const [mode, setMode] = useState<"bill" | "appliances">(search.bill ? "bill" : "appliances");
  const [bill, setBill] = useState<number>(search.bill ?? 6000);
  const [lines, setLines] = useState<ApplianceLine[]>(STARTER_LINES);
  const [region, setRegion] = useState<RegionId>("north");
  const [systemType, setSystemType] = useState<SystemType>("hybrid");
  const [autonomy, setAutonomy] = useState(1);

  const psh = REGIONS.find((r) => r.id === region)?.psh ?? 5.5;
  const dailyWh = mode === "bill" ? dailyWhFromBill(bill) : dailyWhFromAppliances(lines);
  const peakW = mode === "bill" ? estimatePeakWFromDaily(dailyWh) : peakWFromAppliances(lines);
  const result = sizeSystem({ dailyWh, peakW, psh, systemType, autonomyDays: autonomy });
  const sizingInput = { dailyWh, peakW, psh, systemType, autonomyDays: autonomy };
  const breakdown = useMemo(() => buildBreakdown(sizingInput, result), [dailyWh, peakW, psh, systemType, autonomy]); // eslint-disable-line react-hooks/exhaustive-deps
  const kit = recommendKit(result, systemType);
  const kitProduct = kit ? products.find((p) => p.slug === kit.slug) : undefined;

  const sizingSummary = useMemo(
    () => ({
      mode,
      monthly_bill_kes: mode === "bill" ? bill : undefined,
      appliances: mode === "appliances" ? lines.map(({ name, watts, hours, qty }) => ({ name, watts, hours, qty })) : undefined,
      region,
      system_type: systemType,
      daily_kwh: Number(result.dailyKwh.toFixed(2)),
      pv_kwp: result.pvKwp,
      panels: result.panels,
      inverter_kw: result.inverterKw,
      battery_kwh: Number(result.batteryKwh.toFixed(2)),
      recommended_kit: kit?.slug ?? null,
      breakdown: breakdown.map(({ group, name, quantity, basis }) => ({ group, name, quantity, basis })),
    }),
    [mode, bill, lines, region, systemType, result, kit, breakdown],
  );

  const updateLine = (id: string, patch: Partial<ApplianceLine>) =>
    setLines((ls) => ls.map((l) => (l.id === id ? { ...l, ...patch } : l)));

  return (
    <>
      <PageHero eyebrow="Free sizing calculator" title="Size your solar system in two minutes">
        Tell us your monthly KPLC bill or list what you want to power. We'll work out the panels, inverter and battery you
        need — and match a ready-made kit.
      </PageHero>

      <section className="container-site grid gap-8 py-12 lg:grid-cols-[1.35fr_1fr]">
        {/* Inputs */}
        <div className="space-y-6">
          <div className="rounded-2xl border bg-card p-6 shadow-soft">
            <h2 className="text-lg font-bold text-navy">1. Your energy use</h2>
            <Tabs value={mode} onValueChange={(v) => setMode(v as typeof mode)} className="mt-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="bill">Use my KPLC bill</TabsTrigger>
                <TabsTrigger value="appliances">List my appliances</TabsTrigger>
              </TabsList>
              <TabsContent value="bill" className="pt-4">
                <Label htmlFor="bill">Average monthly electricity bill (KSh)</Label>
                <Input
                  id="bill"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={500}
                  value={bill}
                  onChange={(e) => setBill(Math.max(0, Number(e.target.value) || 0))}
                  className="mt-1.5 h-12 max-w-xs text-lg font-semibold"
                />
                <div className="mt-3 flex flex-wrap gap-2">
                  {[2500, 5000, 10000, 20000, 50000].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setBill(v)}
                      className="rounded-full border px-3 py-1 text-xs font-medium hover:border-sun hover:bg-sun-soft"
                    >
                      {formatKES(v)}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  We assume about KSh 30 per kWh including levies — that's roughly {formatNumber(dailyWh / 1000)} kWh a day.
                </p>
              </TabsContent>
              <TabsContent value="appliances" className="pt-4">
                <div className="hidden grid-cols-[1fr_80px_70px_96px_32px] gap-2 px-1 text-xs font-medium text-muted-foreground sm:grid">
                  <span>Appliance</span>
                  <span>Watts</span>
                  <span>Hrs/day</span>
                  <span>Qty</span>
                  <span />
                </div>
                <ul className="mt-2 space-y-2">
                  {lines.map((l) => (
                    <li key={l.id} className="grid grid-cols-[1fr_auto] gap-2 rounded-xl border p-2 sm:grid-cols-[1fr_80px_70px_96px_32px] sm:items-center sm:border-0 sm:p-0">
                      <Input value={l.name} aria-label="Appliance" onChange={(e) => updateLine(l.id, { name: e.target.value })} className="col-span-2 sm:col-span-1" />
                      <Input type="number" min={0} aria-label="Watts" value={l.watts} onChange={(e) => updateLine(l.id, { watts: Math.max(0, Number(e.target.value) || 0) })} />
                      <Input type="number" min={0} max={24} step={0.5} aria-label="Hours per day" value={l.hours} onChange={(e) => updateLine(l.id, { hours: Math.min(24, Math.max(0, Number(e.target.value) || 0)) })} />
                      <div className="flex items-center gap-1">
                        <Button type="button" size="icon" variant="outline" className="size-8" aria-label="Fewer" onClick={() => updateLine(l.id, { qty: Math.max(0, l.qty - 1) })}><Minus /></Button>
                        <span className="w-6 text-center text-sm font-semibold">{l.qty}</span>
                        <Button type="button" size="icon" variant="outline" className="size-8" aria-label="More" onClick={() => updateLine(l.id, { qty: l.qty + 1 })}><Plus /></Button>
                      </div>
                      <Button type="button" size="icon" variant="ghost" className="size-8" aria-label={`Remove ${l.name}`} onClick={() => setLines((ls) => ls.filter((x) => x.id !== l.id))}><Trash2 /></Button>
                    </li>
                  ))}
                </ul>
                <div className="mt-4">
                  <p className="text-xs font-medium text-muted-foreground">Add an appliance</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {APPLIANCE_PRESETS.map((p) => (
                      <button
                        key={p.name}
                        type="button"
                        onClick={() => setLines((ls) => [...ls, newLine(p)])}
                        className="rounded-full border px-3 py-1 text-xs font-medium hover:border-sun hover:bg-sun-soft"
                      >
                        + {p.name}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setLines((ls) => [...ls, newLine({ name: "Other appliance", watts: 100, hours: 2 })])}
                      className="rounded-full border border-dashed px-3 py-1 text-xs font-medium hover:border-sun"
                    >
                      + Custom
                    </button>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <div className="rounded-2xl border bg-card p-6 shadow-soft">
            <h2 className="text-lg font-bold text-navy">2. Your site</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="grid gap-1.5">
                <Label htmlFor="region">Where is the system?</Label>
                <select
                  id="region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value as RegionId)}
                  className="h-10 rounded-md border border-input bg-card px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  {REGIONS.map((r) => (
                    <option key={r.id} value={r.id}>{r.label} (~{r.psh} sun hours)</option>
                  ))}
                </select>
              </div>
              {systemType === "off-grid" && (
                <div className="grid gap-1.5">
                  <Label htmlFor="autonomy">Days of backup without sun</Label>
                  <select
                    id="autonomy"
                    value={autonomy}
                    onChange={(e) => setAutonomy(Number(e.target.value))}
                    className="h-10 rounded-md border border-input bg-card px-3 text-sm shadow-sm"
                  >
                    {[1, 2, 3].map((d) => <option key={d} value={d}>{d} day{d > 1 ? "s" : ""}</option>)}
                  </select>
                </div>
              )}
            </div>
            <p className="mt-5 text-sm font-medium">System type</p>
            <div className="mt-2 grid gap-3 sm:grid-cols-3">
              {SYSTEM_TYPES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSystemType(t.id)}
                  aria-pressed={systemType === t.id}
                  className={`rounded-xl border p-4 text-left transition-colors ${systemType === t.id ? "border-sun bg-sun-soft" : "hover:border-sun/50"}`}
                >
                  <p className="font-display font-bold text-navy">{t.label}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{t.text}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="overflow-hidden rounded-2xl bg-gradient-navy text-navy-foreground shadow-lift">
            <div className="p-6">
              <p className="eyebrow">Your recommended system</p>
              <p className="mt-2 text-sm text-navy-foreground/75">
                Daily energy: <strong className="text-navy-foreground">{formatNumber(result.dailyKwh)} kWh</strong>
              </p>
              <dl className="mt-5 grid grid-cols-3 gap-3">
                <Stat icon={SunMedium} label="Solar" value={`${formatNumber(result.pvKwp)} kWp`} sub={`${result.panels} × ${PANEL_WATTS}W`} />
                <Stat icon={Cpu} label="Inverter" value={`${result.inverterKw} kW`} sub={result.inverterKw >= 12 ? "3-phase likely" : "single-phase"} />
                <Stat icon={BatteryCharging} label="Battery" value={`${formatNumber(result.batteryKwh)} kWh`} sub={result.batteryKwh ? "lithium" : "none"} />
              </dl>
              {systemType !== "off-grid" && result.monthlySavingsKes > 0 && (
                <p className="mt-5 flex items-center gap-2 rounded-xl bg-navy-foreground/10 p-3 text-sm">
                  <Zap className="size-4 shrink-0 text-sun" />
                  Could save up to <strong>{formatKES(result.monthlySavingsKes)}</strong> a month on KPLC.
                </p>
              )}
            </div>
            <div className="bg-card p-6 text-card-foreground">
              {kitProduct ? (
                <div className="flex gap-4">
                  <img src={kitProduct.image_url} alt="" className="size-20 shrink-0 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-sun">Best matching kit</p>
                    <Link to="/shop/$slug" params={{ slug: kitProduct.slug }} className="font-display font-bold leading-tight text-navy hover:underline">
                      {kitProduct.name}
                    </Link>
                    <p className="mt-1 font-display text-lg font-bold">{formatKES(kitProduct.price_kes)}</p>
                    <Button
                      size="sm"
                      variant="sun"
                      className="mt-2"
                      onClick={() => {
                        add({ productId: kitProduct.id, slug: kitProduct.slug, name: kitProduct.name, image: kitProduct.image_url, priceKes: kitProduct.price_kes });
                        toast.success("Kit added to cart");
                      }}
                    >
                      <ShoppingCart /> Add kit to cart
                    </Button>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  {result.dailyKwh > 0
                    ? "Your needs are bigger than our standard kits — we'll design a custom system. Send your sizing below for a free quote."
                    : "Add your bill or appliances to see a recommendation."}
                </p>
              )}
              <p className="mt-4 text-[11px] text-muted-foreground">
                Estimates only. Final design follows a site survey (roof space, shading, surge loads).
              </p>
            </div>
          </div>
        </aside>
      </section>

      <SizingBreakdown items={breakdown} result={result} input={sizingInput} />

      <section className="container-site">
        <div className="grid gap-8 rounded-3xl border bg-surface p-8 md:grid-cols-[1fr_1.4fr] md:p-10">
          <div>
            <p className="eyebrow">Free quote</p>
            <h2 className="mt-2 text-2xl font-extrabold text-navy md:text-3xl">Send us this sizing</h2>
            <p className="mt-3 text-muted-foreground">
              We'll check it, confirm prices for installation and mounting, and get back to you within one working day.
            </p>
          </div>
          <QuoteForm
            defaultType={systemType === "off-grid" ? "Solar and battery storage" : "Home solar system"}
            defaultDetails={`Calculator: ${formatNumber(result.dailyKwh)} kWh/day → ${formatNumber(result.pvKwp)} kWp solar, ${result.inverterKw} kW inverter, ${formatNumber(result.batteryKwh)} kWh battery (${systemType}).${breakdown.length ? `\n\nSystem components:\n${breakdownAsText(breakdown)}` : ""}`}
            sizing={sizingSummary}
          />
        </div>
      </section>
    </>
  );
}

function Stat({ icon: Icon, label, value, sub }: { icon: typeof SunMedium; label: string; value: string; sub: string }) {
  return (
    <div className="rounded-xl bg-navy-foreground/10 p-3">
      <Icon className="size-4 text-sun" />
      <dt className="mt-2 text-[11px] uppercase tracking-wider text-navy-foreground/60">{label}</dt>
      <dd className="font-display text-lg font-bold leading-tight">{value}</dd>
      <p className="text-[11px] text-navy-foreground/60">{sub}</p>
    </div>
  );
}
