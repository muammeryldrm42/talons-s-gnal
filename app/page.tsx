import { AppShell } from "@/components/app-shell";
import { MetricCard } from "@/components/metric-card";
import { SectionTitle } from "@/components/section-title";
import { SignalGrid } from "@/components/signal-grid";
import { SignalTabs } from "@/components/signal-tabs";
import { TimeFilter } from "@/components/time-filter";
import { metrics, signalCards } from "@/lib/mock-data";

export default function HomePage() {
  return (
    <AppShell>
      <section className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {metrics.map((metric) => (
            <MetricCard key={metric.label} metric={metric} />
          ))}
        </div>

        <section className="panel rounded-[30px] p-4">
          <div className="mb-4 flex items-center justify-between gap-4">
            <SignalTabs />
            <TimeFilter />
          </div>
          <SignalGrid items={signalCards} />
        </section>
      </section>
    </AppShell>
  );
}
