import { useMemo } from 'react';
import { Lightbulb } from 'lucide-react';
import { Card } from '../common/Card';
import { Skeleton } from '../common/Skeleton';
import { useOverviewMetrics, useFunnel, useChannels, useActivities } from '../../api/endpoints';
import { generateInsights } from '../../utils/analytics';
import type { DateRange } from '../../mock/types';

interface InsightsPanelProps {
  dateRange: DateRange;
}

export function InsightsPanel({ dateRange }: InsightsPanelProps) {
  const { data: metrics } = useOverviewMetrics(dateRange);
  const { data: funnel } = useFunnel(dateRange);
  const { data: channels } = useChannels(dateRange);
  const { data: activitiesData } = useActivities();

  const insights = useMemo(() => {
    if (!metrics || !funnel || !channels) return [];

    const activities = activitiesData?.pages.flatMap((p) => p.activities) || [];
    return generateInsights(metrics, funnel, channels, activities);
  }, [metrics, funnel, channels, activitiesData]);

  if (!metrics || !funnel || !channels) {
    return (
      <Card>
        <Skeleton className="h-48 w-full" />
      </Card>
    );
  }

  return (
    <Card>
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="w-5 h-5 text-accent" />
        <h2 className="text-lg font-semibold text-text">Insights</h2>
      </div>

      {insights.length === 0 ? (
        <p className="text-sm text-muted">No insights available at this time.</p>
      ) : (
        <ul className="space-y-3">
          {insights.map((insight, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span className="text-sm text-text">{insight}</span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

