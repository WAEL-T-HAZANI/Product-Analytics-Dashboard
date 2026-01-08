import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card } from "../common/Card";
import { Skeleton } from "../common/Skeleton";
import { ErrorState } from "../common/ErrorState";
import { useChannels } from "../../api/endpoints";
import { formatNumber } from "../../utils/formatNumber";
import type { DateRange } from "../../mock/types";

interface ChannelBarChartProps {
  dateRange: DateRange;
}

export function ChannelBarChart({ dateRange }: ChannelBarChartProps) {
  const { data: channels, isLoading, error, refetch } = useChannels(dateRange);

  if (error) {
    return (
      <Card>
        <ErrorState onRetry={() => refetch()} />
      </Card>
    );
  }

  if (isLoading) {
    return (
      <Card>
        <Skeleton className="h-64 w-full" />
      </Card>
    );
  }

  if (!channels || channels.length === 0) {
    return (
      <Card>
        <h2 className="text-lg font-semibold text-text mb-6">
          Acquisition Channels
        </h2>
        <div className="h-64 flex items-center justify-center text-muted">
          No data available
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <h2 className="text-lg font-semibold text-text mb-6">
        Acquisition Channels
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={channels}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="channel" stroke="var(--color-muted)" />
          <YAxis
            stroke="var(--color-muted)"
            tickFormatter={(value) => formatNumber(value)}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius)",
              color: "var(--color-text)",
            }}
            labelStyle={{
              color: "var(--color-text)",
            }}
            formatter={(value: number, payload: any) => {
              // In Recharts BarChart, payload is an array with the first element containing the data
              const data = Array.isArray(payload)
                ? payload[0]?.payload
                : payload?.payload || payload;
              const percentage = data?.percentage || 0;
              return [
                `${formatNumber(value)} (${percentage.toFixed(1)}%)`,
                "Users",
              ];
            }}
            labelFormatter={(label) => `Channel: ${label}`}
          />
          <Bar
            dataKey="value"
            fill="var(--color-accent)"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
