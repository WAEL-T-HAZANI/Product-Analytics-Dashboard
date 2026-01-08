import { TrendingUp, TrendingDown } from "lucide-react";
import { Card } from "../common/Card";
import { Skeleton } from "../common/Skeleton";
import { cn } from "../../utils/cn";

interface KpiCardProps {
  label: string;
  value: string | number;
  delta?: number;
  loading?: boolean;
  sparkline?: number[];
}

export function KpiCard({
  label,
  value,
  delta,
  loading,
  sparkline,
}: KpiCardProps) {
  if (loading) {
    return (
      <Card>
        <Skeleton className="h-4 w-24 mb-2" />
        <Skeleton className="h-8 w-32 mb-2" />
        <Skeleton className="h-3 w-20" />
      </Card>
    );
  }

  const isPositive = delta !== undefined && delta >= 0;
  const deltaColor = isPositive ? "text-green-400" : "text-red-400";
  const DeltaIcon = isPositive ? TrendingUp : TrendingDown;

  return (
    <Card>
      <div className="space-y-2">
        <p className="text-sm text-muted">{label}</p>
        <div className="flex items-baseline justify-between">
          <p className="text-2xl font-bold text-text">{value}</p>
          {delta !== undefined && (
            <div className={cn("flex items-center gap-1 text-sm", deltaColor)}>
              <DeltaIcon className="w-4 h-4" />
              <span>{Math.abs(delta).toFixed(1)}%</span>
            </div>
          )}
        </div>
        {sparkline && sparkline.length > 0 && (
          <div className="h-12 flex items-end gap-0.5 mt-4">
            {sparkline.map((point, i) => (
              <div
                key={i}
                className="flex-1 bg-accent/30 rounded-t"
                style={{ height: `${(point / Math.max(...sparkline)) * 100}%` }}
              />
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}
