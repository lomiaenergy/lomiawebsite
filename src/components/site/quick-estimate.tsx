import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatKES, formatNumber } from "@/lib/format";
import { dailyWhFromBill, estimatePeakWFromDaily, sizeSystem } from "@/lib/sizing";

export function QuickEstimate() {
  const [bill, setBill] = useState(6000);
  const daily = dailyWhFromBill(bill);
  const r = sizeSystem({ dailyWh: daily, peakW: estimatePeakWFromDaily(daily), psh: 5.5, systemType: "hybrid" });

  return (
    <div className="rounded-2xl border bg-card p-6 text-card-foreground shadow-lift">
      <div className="flex items-center gap-2">
        <span className="grid size-8 place-items-center rounded-lg bg-gradient-sun text-sun-foreground">
          <Zap className="size-4" />
        </span>
        <p className="font-display font-bold text-navy">Quick estimate</p>
      </div>
      <Label htmlFor="qe-bill" className="mt-5 block text-sm text-muted-foreground">
        Your monthly KPLC bill (KSh)
      </Label>
      <Input
        id="qe-bill"
        type="number"
        inputMode="numeric"
        min={0}
        step={500}
        value={bill}
        onChange={(e) => setBill(Math.max(0, Number(e.target.value) || 0))}
        className="mt-1.5 h-12 text-lg font-semibold"
      />
      <dl className="mt-5 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-xl bg-muted p-3">
          <dt className="text-[11px] text-muted-foreground">Solar</dt>
          <dd className="font-display text-lg font-bold text-navy">{formatNumber(r.pvKwp)} kWp</dd>
        </div>
        <div className="rounded-xl bg-muted p-3">
          <dt className="text-[11px] text-muted-foreground">Inverter</dt>
          <dd className="font-display text-lg font-bold text-navy">{r.inverterKw} kW</dd>
        </div>
        <div className="rounded-xl bg-muted p-3">
          <dt className="text-[11px] text-muted-foreground">Battery</dt>
          <dd className="font-display text-lg font-bold text-navy">{formatNumber(r.batteryKwh)} kWh</dd>
        </div>
      </dl>
      <p className="mt-4 text-sm text-muted-foreground">
        Could save up to <strong className="text-foreground">{formatKES(r.monthlySavingsKes)}</strong> a month.
      </p>
      <Button asChild variant="navy" className="mt-4 w-full">
        <Link to="/size-my-system" search={{ bill }}>
          Get my full sizing <ArrowRight />
        </Link>
      </Button>
    </div>
  );
}
