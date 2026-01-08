import { useState, useCallback } from "react";
import { PageShell } from "../components/layout/PageShell";
import { KpiRow } from "../components/dashboard/KpiRow";
import { TrendLineChart } from "../components/dashboard/TrendLineChart";
import { ConversionFunnel } from "../components/dashboard/ConversionFunnel";
import { ChannelBarChart } from "../components/dashboard/ChannelBarChart";
import { ActivityFeed } from "../components/dashboard/ActivityFeed";
import { InsightsPanel } from "../components/dashboard/InsightsPanel";
import { DateRangePicker } from "../components/dashboard/DateRangePicker";
import { startOfDay, endOfDay, subDays } from "date-fns";
import type { DateRange } from "../mock/types";

export function Dashboard() {
  const [dateRange, setDateRange] = useState<DateRange>({
    start: startOfDay(subDays(new Date(), 30)),
    end: endOfDay(new Date()),
  });

  const handleDateRangeChange = useCallback((range: DateRange) => {
    // Create a new object reference to ensure React Query detects the change
    // Normalize dates to start/end of day to ensure consistent serialization
    const newRange = {
      start: startOfDay(new Date(range.start)),
      end: endOfDay(new Date(range.end)),
    };
    setDateRange(newRange);
  }, []);

  return (
    <PageShell
      title="Dashboard"
      description="Overview of your product metrics"
      actions={
        <DateRangePicker value={dateRange} onChange={handleDateRangeChange} />
      }
    >
      <div className="space-y-6">
        <KpiRow dateRange={dateRange} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TrendLineChart dateRange={dateRange} />
          <ConversionFunnel dateRange={dateRange} />
        </div>

        <ChannelBarChart dateRange={dateRange} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ActivityFeed />
          </div>
          <InsightsPanel dateRange={dateRange} />
        </div>
      </div>
    </PageShell>
  );
}
