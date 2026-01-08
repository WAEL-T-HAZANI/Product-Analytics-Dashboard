import { sleep } from "../utils/sleep";
import {
  generateUsers,
  generateTimeseries,
  generateFunnel,
  generateChannels,
  generateActivities,
} from "../mock/seed";
import type {
  DateRange,
  MetricType,
  OverviewMetrics,
  TimeseriesPoint,
  FunnelStep,
  ChannelData,
  Activity,
  User,
  UsersResponse,
  UsersParams,
} from "../mock/types";
import { computeOverviewMetrics } from "../utils/analytics";

// In-memory data store
let users: User[] = [];

// Initialize with seed data
function initializeData() {
  if (users.length === 0) {
    users = generateUsers(randomInt(100, 1500));
  }
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shouldError(): boolean {
  return Math.random() < 0.1; // 10% error rate
}

async function simulateLatency(): Promise<void> {
  await sleep(randomInt(400, 1200));
}

export async function getOverviewMetrics(
  dateRange: DateRange
): Promise<OverviewMetrics> {
  await simulateLatency();

  if (shouldError()) {
    throw new Error("Failed to fetch overview metrics");
  }

  // Currently dateRange is only used to trigger refetches and is not needed
  void dateRange;

  initializeData();

  // Simulate current and previous period metrics
  const currentPeriod = {
    mrr: randomInt(45000, 55000),
    users: randomInt(1200, 1500),
    conversions: randomInt(12, 18),
    churn: randomInt(2, 5),
  };

  const previousPeriod = {
    mrr: (currentPeriod.mrr * randomInt(92, 108)) / 100,
    users: (currentPeriod.users * randomInt(95, 105)) / 100,
    conversions: (currentPeriod.conversions * randomInt(90, 110)) / 100,
    churn: (currentPeriod.churn * randomInt(90, 110)) / 100,
  };

  return computeOverviewMetrics(currentPeriod, previousPeriod);
}

export async function getTimeseries(
  metric: MetricType,
  dateRange: DateRange
): Promise<TimeseriesPoint[]> {
  await simulateLatency();

  if (shouldError()) {
    throw new Error("Failed to fetch timeseries data");
  }

  const baseValues = {
    activeUsers: 1200,
    mrr: 50000,
    sessions: 50000,
  };

  return generateTimeseries(metric, dateRange, baseValues[metric]);
}

export async function getFunnel(dateRange: DateRange): Promise<FunnelStep[]> {
  await simulateLatency();

  if (shouldError()) {
    throw new Error("Failed to fetch funnel data");
  }

  // Currently dateRange is only used to trigger refetches and is not needed
  void dateRange;

  return generateFunnel();
}

export async function getChannels(
  dateRange: DateRange
): Promise<ChannelData[]> {
  await simulateLatency();

  if (shouldError()) {
    throw new Error("Failed to fetch channel data");
  }

  // Currently dateRange is only used to trigger refetches and is not needed
  void dateRange;

  return generateChannels();
}

export async function getActivity(params: {
  type?: Activity["type"];
  cursor?: string;
  limit?: number;
}): Promise<{ activities: Activity[]; nextCursor?: string }> {
  await simulateLatency();

  if (shouldError()) {
    throw new Error("Failed to fetch activities");
  }

  const limit = params.limit || 20;
  const activities = generateActivities(limit, params.type);

  return {
    activities,
    nextCursor:
      activities.length === limit ? `cursor-${Date.now()}` : undefined,
  };
}

export async function getUsers(
  params: UsersParams = {}
): Promise<UsersResponse> {
  await simulateLatency();

  if (shouldError()) {
    throw new Error("Failed to fetch users");
  }

  initializeData();

  let filtered = [...users];

  // Search filter
  if (params.search) {
    const searchLower = params.search.toLowerCase();
    filtered = filtered.filter(
      (u) =>
        u.name.toLowerCase().includes(searchLower) ||
        u.email.toLowerCase().includes(searchLower)
    );
  }

  // Status filter
  if (params.status) {
    filtered = filtered.filter((u) => u.status === params.status);
  }

  // Plan filter
  if (params.plan) {
    filtered = filtered.filter((u) => u.plan === params.plan);
  }

  // Sorting
  if (params.sort) {
    filtered.sort((a, b) => {
      let aVal: any = a[params.sort as keyof User];
      let bVal: any = b[params.sort as keyof User];

      if (aVal instanceof Date) {
        aVal = aVal.getTime();
        bVal = bVal.getTime();
      }

      if (typeof aVal === "string") {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      const comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      return params.order === "desc" ? -comparison : comparison;
    });
  }

  const total = filtered.length;
  const page = params.page || 1;
  const pageSize = params.pageSize || 25;
  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  return {
    users: filtered.slice(start, end),
    total,
    page,
    pageSize,
  };
}

export async function getUserById(id: string): Promise<User> {
  await simulateLatency();

  if (shouldError()) {
    throw new Error("Failed to fetch user");
  }

  initializeData();
  const user = users.find((u) => u.id === id);

  if (!user) {
    throw new Error("User not found");
  }

  return user;
}

export async function suspendUser(id: string): Promise<void> {
  await simulateLatency();

  if (shouldError()) {
    throw new Error("Failed to suspend user");
  }

  initializeData();
  const user = users.find((u) => u.id === id);
  if (user) {
    user.status = "suspended";
  }
}

export async function reactivateUser(id: string): Promise<void> {
  await simulateLatency();

  if (shouldError()) {
    throw new Error("Failed to reactivate user");
  }

  initializeData();
  const user = users.find((u) => u.id === id);
  if (user) {
    user.status = "active";
  }
}

export async function saveSettings(settings: any): Promise<void> {
  await simulateLatency();

  if (shouldError()) {
    throw new Error("Failed to save settings");
  }

  // Mock save - in real app this would persist
  void settings;

  return Promise.resolve();
}
