import type {
  OverviewMetrics,
  FunnelStep,
  ChannelData,
  Activity,
} from "../mock/types";

export function calculateDelta(current: number, previous: number): number {
  if (previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
}

export function computeOverviewMetrics(
  currentPeriod: {
    mrr: number;
    users: number;
    conversions: number;
    churn: number;
  },
  previousPeriod: {
    mrr: number;
    users: number;
    conversions: number;
    churn: number;
  }
): OverviewMetrics {
  return {
    mrr: currentPeriod.mrr,
    mrrDelta: calculateDelta(currentPeriod.mrr, previousPeriod.mrr),
    activeUsers: currentPeriod.users,
    activeUsersDelta: calculateDelta(currentPeriod.users, previousPeriod.users),
    conversionRate: currentPeriod.conversions,
    conversionRateDelta: calculateDelta(
      currentPeriod.conversions,
      previousPeriod.conversions
    ),
    churn: currentPeriod.churn,
    churnDelta: calculateDelta(currentPeriod.churn, previousPeriod.churn),
  };
}

export function generateInsights(
  metrics: OverviewMetrics,
  funnel: FunnelStep[],
  channels: ChannelData[],
  activities: Activity[]
): string[] {
  const insights: string[] = [];

  // MRR insight
  if (metrics.mrrDelta > 5) {
    insights.push(
      `MRR increased ${metrics.mrrDelta.toFixed(1)}% vs last period`
    );
  } else if (metrics.mrrDelta < -5) {
    insights.push(
      `MRR decreased ${Math.abs(metrics.mrrDelta).toFixed(1)}% vs last period`
    );
  }

  // Churn insight
  if (metrics.churnDelta > 10) {
    insights.push(
      `Churn rate increased significantly (${metrics.churnDelta.toFixed(1)}%)`
    );
  } else if (metrics.churnDelta < -10) {
    insights.push(
      `Churn rate improved by ${Math.abs(metrics.churnDelta).toFixed(1)}%`
    );
  }

  // Conversion insight
  if (metrics.conversionRateDelta > 5) {
    insights.push(
      `Conversion rate improved by ${metrics.conversionRateDelta.toFixed(1)}%`
    );
  }

  // Channel insight
  if (channels.length > 0) {
    const topChannel = channels[0];
    insights.push(
      `${
        topChannel.channel
      } channel is performing best (${topChannel.percentage.toFixed(
        1
      )}% of traffic)`
    );
  }

  // Funnel insight
  if (funnel.length >= 4) {
    const signupRate = (funnel[1].value / funnel[0].value) * 100;
    if (signupRate < 20) {
      insights.push(
        `Signup rate is low (${signupRate.toFixed(
          1
        )}%) - consider optimizing landing page`
      );
    }
  }

  // Activity insight
  const recentBilling = activities
    .filter((a) => a.type === "billing")
    .slice(0, 5).length;
  if (recentBilling > 3) {
    insights.push(
      `High billing activity: ${recentBilling} recent transactions`
    );
  }

  return insights.slice(0, 5); // Limit to 5 insights
}
