import { ArrowRight, BatteryCharging, Cpu, Home, Info, SunMedium, Wrench } from "lucide-react";
import { formatNumber } from "@/lib/format";
import {
  BREAKDOWN_GROUPS,
  dailyProductionKwh,
  type BreakdownItem,
  type SizingInput,
  type SizingResult,
} from "@/lib/sizing";

interface Props {
  items: BreakdownItem[];
  result: SizingResult;
  input: SizingInput;
}

export function SizingBreakdown({ items, result, input }: Props) {
  if (items.length === 0) return null;
  const production = dailyProductionKwh(result, input.psh);
  const hasBattery = result.batteryModules > 0 && input.systemType !== "grid-tied";
  const flow = [
    { icon: SunMedium, label: "Solar panels", value: `${result.panels} panels`, sub: `${formatNumber(result.pvKwp, 2)} kWp` },
    { icon: Cpu, label: "Inverter", value: `${result.inverterKw} kW`, sub: "converts DC to AC" },
    ...(hasBattery
      ? [{ icon: BatteryCharging, label: "Battery", value: `${formatNumber(result.batteryKwh, 2)} kWh`, sub: `${result.batteryModules} modules` }]
      : []),
    { icon: Home, label: input.systemType === "off-grid" ? "Your loads" : "Your loads + grid", value: `${formatNumber(result.dailyKwh)} kWh/day`, sub: "what you use" },
  ];

  return (
    <section className="container-site py-16" aria-labelledby="breakdown-title">
      <p className="eyebrow">What is in your system</p>
      <h2 id="breakdown-title" className="mt-2 text-2xl font-extrabold text-navy md:text-3xl">
        How your complete solar system is put together
      </h2>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        A working solar system is more than panels. Here is every part that is combined to power your site, and how each one was sized.
      </p>

      {/* Energy flow */}
      <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:flex lg:items-stretch" aria-label="How energy flows through the system">
        {flow.map((f, i) => (
          <li key={f.label} className="flex items-center gap-3 lg:flex-1">
            <div className="flex-1 rounded-2xl border bg-card p-4 shadow-soft">
              <f.icon className="size-5 text-sun" />
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{f.label}</p>
              <p className="font-display text-lg font-bold text-navy">{f.value}</p>
              <p className="text-xs text-muted-foreground">{f.sub}</p>
            </div>
            {i < flow.length - 1 && <ArrowRight className="hidden size-5 shrink-0 text-muted-foreground lg:block" aria-hidden />}
          </li>
        ))}
      </ol>
      <p className="mt-3 text-sm text-muted-foreground">
        On an average day in your region these panels make about <strong className="text-navy">{formatNumber(production)} kWh</strong>, against the{" "}
        <strong className="text-navy">{formatNumber(result.dailyKwh)} kWh</strong> you use.
      </p>

      {/* Parts list */}
      <div className="mt-8 space-y-6">
        {BREAKDOWN_GROUPS.map((group) => {
          const rows = items.filter((i) => i.group === group);
          if (rows.length === 0) return null;
          return (
            <div key={group} className="overflow-hidden rounded-2xl border bg-card shadow-soft">
              <h3 className="border-b bg-surface px-5 py-3 text-sm font-bold uppercase tracking-wider text-navy">{group}</h3>
              <ul className="divide-y">
                {rows.map((row) => (
                  <li key={row.name} className="grid gap-2 px-5 py-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1.6fr)] md:gap-6">
                    <div>
                      <p className="font-semibold text-navy">{row.name}</p>
                      <p className="mt-0.5 text-sm text-muted-foreground">{row.role}</p>
                    </div>
                    <div>
                      <p className="font-display font-bold">{row.quantity}</p>
                      {row.basis === "at_survey" && (
                        <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <Wrench className="size-3" /> Exact quantity confirmed at survey
                        </p>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium text-foreground/80">How it is sized: </span>
                      {row.how}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <p className="mt-4 flex items-start gap-2 text-xs text-muted-foreground">
        <Info className="mt-0.5 size-3.5 shrink-0" />
        Panels, inverter and battery are sized from your inputs. Cabling, mounting and protection quantities depend on your site and are confirmed during the free survey, so your final quotation lists every item with a price.
      </p>
    </section>
  );
}
