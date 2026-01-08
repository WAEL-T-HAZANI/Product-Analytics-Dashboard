import { useMemo } from 'react';
import { Card } from '../common/Card';
import { useUsers } from '../../api/endpoints';
import { formatNumber } from '../../utils/formatNumber';

export function SegmentsBar() {
  const { data: allUsers } = useUsers({ pageSize: 1000 });

  const segments = useMemo(() => {
    if (!allUsers) return [];

    const planCounts = allUsers.users.reduce(
      (acc, user) => {
        acc[user.plan] = (acc[user.plan] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );

    const statusCounts = allUsers.users.reduce(
      (acc, user) => {
        acc[user.status] = (acc[user.status] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );

    return [
      { label: 'Total Users', value: allUsers.total },
      { label: 'Free Plan', value: planCounts.free || 0 },
      { label: 'Pro Plan', value: planCounts.pro || 0 },
      { label: 'Business Plan', value: planCounts.business || 0 },
      { label: 'Active', value: statusCounts.active || 0 },
      { label: 'Suspended', value: statusCounts.suspended || 0 },
    ];
  }, [allUsers]);

  return (
    <Card>
      <h2 className="text-lg font-semibold text-text mb-4">User Segments</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {segments.map((segment) => (
          <div key={segment.label} className="text-center">
            <p className="text-2xl font-bold text-text">{formatNumber(segment.value)}</p>
            <p className="text-xs text-muted mt-1">{segment.label}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

