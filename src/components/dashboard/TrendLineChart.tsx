import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Card } from "../common/Card";
import { Select } from "../common/Select";
import { Skeleton } from "../common/Skeleton";
import { ErrorState } from "../common/ErrorState";
import { useTimeseries } from "../../api/endpoints";
import type { DateRange, MetricType } from "../../mock/types";
import { formatNumber } from "../../utils/formatNumber";
import { formatDate } from "../../utils/formatDate";

interface TrendLineChartProps {
  dateRange: DateRange;
}

const metricOptions = [
  { value: "activeUsers", label: "Active Users" },
  { value: "mrr", label: "MRR" },
  { value: "sessions", label: "Sessions" },
];

export function TrendLineChart({ dateRange }: TrendLineChartProps) {
  const [metric, setMetric] = useState<MetricType>("activeUsers");
  const { data, isLoading, error, refetch, isFetching } = useTimeseries(
    metric,
    dateRange
  );

  // Force re-render when dateRange changes by using a key
  const dateRangeKey = `${dateRange.start.getTime()}-${dateRange.end.getTime()}`;

  if (error) {
    return (
      <Card>
        <ErrorState onRetry={() => refetch()} />
      </Card>
    );
  }

  return (
    <Card>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-text">Growth</h2>
        <div className="w-48">
          <Select
            value={metric}
            onChange={(e) => setMetric(e.target.value as MetricType)}
            options={metricOptions}
          />
        </div>
      </div>

      {isLoading || isFetching ? (
        <Skeleton className="h-64 w-full" />
      ) : data && data.length > 0 ? (
        <ResponsiveContainer width="100%" height={300} key={dateRangeKey}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis
              dataKey="date"
              stroke="var(--color-muted)"
              tickFormatter={(value) => formatDate(value)}
            />
            <YAxis
              stroke="var(--color-muted)"
              tickFormatter={(value) => formatNumber(value)}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius)",
              }}
              labelFormatter={(value) => formatDate(value)}
              formatter={(value: number) => [
                metric === "mrr"
                  ? `$${formatNumber(value)}`
                  : formatNumber(value),
                metricOptions.find((o) => o.value === metric)?.label,
              ]}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="value"
              stroke="var(--color-accent)"
              strokeWidth={2}
              dot={false}
              name={metricOptions.find((o) => o.value === metric)?.label}
            />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <div className="h-64 flex items-center justify-center text-muted">
          No data available
        </div>
      )}
    </Card>
  );
}
