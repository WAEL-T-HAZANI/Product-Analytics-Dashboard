export type DateRange = {
  start: Date;
  end: Date;
};

export type MetricType = 'activeUsers' | 'mrr' | 'sessions';

export type UserPlan = 'free' | 'pro' | 'business';
export type UserStatus = 'active' | 'invited' | 'suspended';

export interface User {
  id: string;
  name: string;
  email: string;
  plan: UserPlan;
  status: UserStatus;
  createdAt: Date;
  lastActiveAt: Date;
  avatar?: string;
}

export interface OverviewMetrics {
  mrr: number;
  mrrDelta: number;
  activeUsers: number;
  activeUsersDelta: number;
  conversionRate: number;
  conversionRateDelta: number;
  churn: number;
  churnDelta: number;
}

export interface TimeseriesPoint {
  date: string;
  value: number;
}

export interface FunnelStep {
  label: string;
  value: number;
  dropoff: number;
}

export interface ChannelData {
  channel: string;
  value: number;
  percentage: number;
}

export type ActivityType = 'all' | 'billing' | 'security' | 'product';

export interface Activity {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  timestamp: Date;
  userId?: string;
  userName?: string;
}

export interface UsersResponse {
  users: User[];
  total: number;
  page: number;
  pageSize: number;
}

export interface UsersParams {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: UserStatus;
  plan?: UserPlan;
  sort?: string;
  order?: 'asc' | 'desc';
}

export interface Settings {
  profile: {
    name: string;
    email: string;
  };
  security: {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
  };
  notifications: {
    email: boolean;
    push: boolean;
    weeklyReport: boolean;
  };
  billing: {
    plan: 'free' | 'pro' | 'business';
  };
}
