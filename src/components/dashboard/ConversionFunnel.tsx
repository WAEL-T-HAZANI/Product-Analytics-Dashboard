import { Card } from '../common/Card';
import { Skeleton } from '../common/Skeleton';
import { ErrorState } from '../common/ErrorState';
import { useFunnel } from '../../api/endpoints';
import { formatNumber } from '../../utils/formatNumber';
import type { DateRange } from '../../mock/types';

interface ConversionFunnelProps {
  dateRange: DateRange;
}

export function ConversionFunnel({ dateRange }: ConversionFunnelProps) {
  const { data: funnel, isLoading, error, refetch } = useFunnel(dateRange);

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

  if (!funnel || funnel.length === 0) {
    return (
      <Card>
        <div className="text-center py-8 text-muted">No funnel data available</div>
      </Card>
    );
  }

  const maxValue = Math.max(...funnel.map((step) => step.value));

  return (
    <Card>
      <h2 className="text-lg font-semibold text-text mb-6">Conversion Funnel</h2>
      <div className="space-y-4">
        {funnel.map((step, index) => {
          const width = (step.value / maxValue) * 100;
          const isLast = index === funnel.length - 1;

          return (
            <div key={step.label} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-text">{step.label}</span>
                <div className="flex items-center gap-4">
                  <span className="text-muted">{formatNumber(step.value)}</span>
                  {!isLast && step.dropoff > 0 && (
                    <span className="text-red-400">-{step.dropoff}%</span>
                  )}
                </div>
              </div>
              <div className="relative h-8 bg-surface-elevated rounded-md overflow-hidden">
                <div
                  className="h-full bg-accent transition-all duration-500 flex items-center justify-end pr-2"
                  style={{ width: `${width}%` }}
                >
                  {width > 20 && (
                    <span className="text-xs text-white font-medium">
                      {width.toFixed(0)}%
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 p-4 bg-surface-elevated rounded-md">
        <p className="text-sm text-muted">
          <strong className="text-text">Insight:</strong> The conversion rate from{' '}
          {funnel[0]?.label} to {funnel[1]?.label} is{' '}
          {funnel[1] && funnel[0]
            ? ((funnel[1].value / funnel[0].value) * 100).toFixed(1)
            : 0}
          %. Consider optimizing the signup flow to improve this rate.
        </p>
      </div>
    </Card>
  );
}

