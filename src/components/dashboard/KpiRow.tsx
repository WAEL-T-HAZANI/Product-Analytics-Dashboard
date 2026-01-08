import { useMemo } from "react";
import { KpiCard } from "./KpiCard";
import { useOverviewMetrics } from "../../api/endpoints";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatNumber } from "../../utils/formatNumber";
import type { DateRange } from "../../mock/types";

interface KpiRowProps {
  dateRange: DateRange;
}

export function KpiRow({ dateRange }: KpiRowProps) {
  const { data: metrics, isLoading } = useOverviewMetrics(dateRange);

  const kpis = useMemo(() => {
    if (!metrics) return [];

    return [
      {
        label: "MRR",
        value: formatCurrency(metrics.mrr),
        delta: metrics.mrrDelta,
      },
      {
        label: "Active Users",
        value: formatNumber(metrics.activeUsers),
        delta: metrics.activeUsersDelta,
      },
      {
        label: "Conversion Rate",
        value: `${metrics.conversionRate.toFixed(1)}%`,
        delta: metrics.conversionRateDelta,
      },
      {
        label: "Churn",
        value: `${metrics.churn.toFixed(2)}%`,
        delta: metrics.churnDelta,
      },
    ];
  }, [metrics]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((kpi) => (
        <KpiCard key={kpi.label} {...kpi} loading={isLoading} />
      ))}
    </div>
  );
}
