import { useState } from "react";
import { Card } from "../common/Card";
import { Tabs, Tab } from "../common/Tabs";
import { Skeleton } from "../common/Skeleton";
import { ErrorState } from "../common/ErrorState";
import { EmptyState } from "../common/EmptyState";
import { useActivities } from "../../api/endpoints";
import { formatRelativeTime } from "../../utils/formatDate";
import type { ActivityType } from "../../mock/types";

const activityTypes: { value: ActivityType; label: string }[] = [
  { value: "all", label: "All" },
  { value: "billing", label: "Billing" },
  { value: "security", label: "Security" },
  { value: "product", label: "Product" },
];

export function ActivityFeed() {
  const [type, setType] = useState<ActivityType>("all");
  const {
    data,
    isLoading,
    error,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useActivities(type === "all" ? undefined : type);

  const activities = data?.pages.flatMap((page) => page.activities) || [];

  if (error) {
    return (
      <Card>
        <ErrorState onRetry={() => refetch()} />
      </Card>
    );
  }

  return (
    <Card>
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-text mb-4">
          Recent Activity
        </h2>
        <Tabs>
          {activityTypes.map((tab) => (
            <Tab
              key={tab.value}
              active={type === tab.value}
              onClick={() => setType(tab.value)}
            >
              {tab.label}
            </Tab>
          ))}
        </Tabs>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-16 w-full" />
          ))}
        </div>
      ) : activities.length === 0 ? (
        <EmptyState
          title="No activities"
          description="No activities found for the selected filter."
        />
      ) : (
        <>
          <div className="space-y-3">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-3 p-3 rounded-md hover:bg-surface-elevated transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text">
                    {activity.title}
                  </p>
                  <p className="text-xs text-muted mt-1">
                    {activity.description}
                  </p>
                  <p className="text-xs text-muted mt-1">
                    {formatRelativeTime(activity.timestamp)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {hasNextPage && (
            <div className="mt-4 text-center">
              <button
                onClick={() => fetchNextPage()}
                disabled={isFetchingNextPage}
                className="text-sm text-accent hover:underline disabled:opacity-50"
              >
                {isFetchingNextPage ? "Loading..." : "Load more"}
              </button>
            </div>
          )}
        </>
      )}
    </Card>
  );
}
