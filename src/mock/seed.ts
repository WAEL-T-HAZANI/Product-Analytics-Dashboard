import type {
  User,
  UserPlan,
  UserStatus,
  TimeseriesPoint,
  FunnelStep,
  ChannelData,
  Activity,
  ActivityType,
  DateRange,
} from "./types";

const NAMES = [
  "Alex Johnson",
  "Sarah Chen",
  "Michael Brown",
  "Emily Davis",
  "James Wilson",
  "Olivia Martinez",
  "William Taylor",
  "Sophia Anderson",
  "Benjamin Thomas",
  "Isabella Jackson",
  "Daniel White",
  "Mia Harris",
  "Matthew Martin",
  "Charlotte Thompson",
  "David Garcia",
  "Amelia Martinez",
  "Joseph Robinson",
  "Harper Clark",
  "Andrew Rodriguez",
  "Evelyn Lewis",
];

const DOMAINS = [
  "example.com",
  "test.com",
  "demo.com",
  "mail.com",
  "company.com",
];

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFloat(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomDate(start: Date, end: Date): Date {
  return new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime())
  );
}

export function generateUsers(count: number): User[] {
  const users: User[] = [];
  const now = new Date();
  const oneYearAgo = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);

  for (let i = 0; i < count; i++) {
    const name = randomChoice(NAMES);
    const email = `${name.toLowerCase().replace(/\s+/g, ".")}@${randomChoice(
      DOMAINS
    )}`;
    const plan = randomChoice<UserPlan>(["free", "pro", "business"]);
    const status = randomChoice<UserStatus>([
      "active",
      "active",
      "active",
      "invited",
      "suspended",
    ]);
    const createdAt = randomDate(oneYearAgo, now);
    const lastActiveAt = randomDate(createdAt, now);

    users.push({
      id: `user-${i + 1}`,
      name,
      email,
      plan,
      status,
      createdAt,
      lastActiveAt,
    });
  }

  return users;
}

export function generateTimeseries(
  metric: "activeUsers" | "mrr" | "sessions",
  dateRange: DateRange,
  baseValue: number
): TimeseriesPoint[] {
  const points: TimeseriesPoint[] = [];
  const start = new Date(dateRange.start);
  const end = new Date(dateRange.end);
  const days = Math.ceil(
    (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
  );

  let currentValue = baseValue;
  const trend = randomFloat(0.95, 1.05); // Slight upward trend

  for (let i = 0; i <= days; i++) {
    const date = new Date(start);
    date.setDate(date.getDate() + i);

    // Add some realistic variation
    const variation = randomFloat(0.9, 1.1);
    currentValue = currentValue * trend * variation;

    // Metric-specific adjustments
    if (metric === "mrr") {
      currentValue = Math.max(1000, currentValue);
    } else if (metric === "activeUsers") {
      currentValue = Math.max(10, Math.round(currentValue));
    } else {
      currentValue = Math.max(100, Math.round(currentValue));
    }

    points.push({
      date: date.toISOString().split("T")[0],
      value: metric === "mrr" ? currentValue : Math.round(currentValue),
    });
  }

  return points;
}

export function generateFunnel(): FunnelStep[] {
  const visits = 10000;
  const signups = visits * randomFloat(0.15, 0.25);
  const activated = signups * randomFloat(0.6, 0.8);
  const paid = activated * randomFloat(0.3, 0.5);

  return [
    { label: "Visits", value: visits, dropoff: 0 },
    {
      label: "Signups",
      value: Math.round(signups),
      dropoff: Math.round((1 - signups / visits) * 100),
    },
    {
      label: "Activated",
      value: Math.round(activated),
      dropoff: Math.round((1 - activated / signups) * 100),
    },
    {
      label: "Paid",
      value: Math.round(paid),
      dropoff: Math.round((1 - paid / activated) * 100),
    },
  ];
}

export function generateChannels(): ChannelData[] {
  const channels = ["Organic", "Paid", "Referral", "Social", "Email"];
  const total = 10000;
  const values: number[] = [];

  // Generate random percentages that sum to ~100
  let remaining = 100;
  for (let i = 0; i < channels.length - 1; i++) {
    const pct = randomFloat(10, remaining - (channels.length - i - 1) * 10);
    values.push(pct);
    remaining -= pct;
  }
  values.push(remaining);

  return channels
    .map((channel, i) => ({
      channel,
      value: Math.round((values[i] / 100) * total),
      percentage: values[i],
    }))
    .sort((a, b) => b.value - a.value);
}

const ACTIVITY_TITLES: Record<ActivityType, string[]> = {
  all: [
    "Invoice paid",
    "Subscription upgraded",
    "Payment failed",
    "Plan changed",
    "Refund processed",
    "Password reset",
    "Two-factor enabled",
    "Login from new device",
    "Account locked",
    "Security alert",
    "User upgraded to Pro",
    "Feature flag enabled",
    "Export completed",
    "Report generated",
    "Integration connected",
  ],
  billing: [
    "Invoice paid",
    "Subscription upgraded",
    "Payment failed",
    "Plan changed",
    "Refund processed",
  ],
  security: [
    "Password reset",
    "Two-factor enabled",
    "Login from new device",
    "Account locked",
    "Security alert",
  ],
  product: [
    "User upgraded to Pro",
    "Feature flag enabled",
    "Export completed",
    "Report generated",
    "Integration connected",
  ],
};

export function generateActivities(
  count: number,
  type?: ActivityType
): Activity[] {
  const activities: Activity[] = [];
  const now = new Date();
  const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  for (let i = 0; i < count; i++) {
    const activityType =
      type && type !== "all"
        ? type
        : randomChoice<ActivityType>(["billing", "security", "product"]);

    const titles = ACTIVITY_TITLES[activityType];
    const title = randomChoice(titles);
    const timestamp = randomDate(oneWeekAgo, now);
    const userName = randomChoice(NAMES);

    activities.push({
      id: `activity-${i + 1}`,
      type: activityType,
      title,
      description: `${title} for ${userName}`,
      timestamp,
      userId: `user-${randomInt(1, 100)}`,
      userName,
    });
  }

  return activities.sort(
    (a, b) => b.timestamp.getTime() - a.timestamp.getTime()
  );
}
