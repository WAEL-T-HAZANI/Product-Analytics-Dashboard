import { seededRandom, pickOne, randomInt, weightedPick } from "./seed";
import type {
  ActivityEvent,
  ActivityEventType,
  ActivityFilters,
} from "./types";
import { getUserById, getUsers } from "./users";

// Generate activity events
let allEventsCache: ActivityEvent[] | null = null;

function generateAllEvents(): ActivityEvent[] {
  if (allEventsCache) {
    return allEventsCache;
  }

  const events: ActivityEvent[] = [];
  const rng = seededRandom(54321); // Different seed from users
  const users = getUsers({ pageSize: 2000 }).data; // Get all users

  // Generate 1500 events
  const totalEvents = 1500;

  for (let i = 0; i < totalEvents; i++) {
    const eventId = `event_${i + 1}`;
    const eventType = weightedPick<ActivityEventType>([
      { item: "user_signed_up", weight: 25 },
      { item: "user_upgraded", weight: 15 },
      { item: "invoice_paid", weight: 20 },
      { item: "payment_failed", weight: 5 },
      { item: "password_reset", weight: 10 },
      { item: "user_suspended", weight: 3 },
      { item: "user_reactivated", weight: 2 },
      { item: "feature_used", weight: 15 },
      { item: "trial_started", weight: 3 },
      { item: "trial_ended", weight: 2 },
    ]);

    // Pick a user (some events don't have users)
    let userId: string | null = null;
    if (eventType !== "user_signed_up" && users.length > 0) {
      userId = pickOne(users).id;
    } else if (eventType === "user_signed_up" && users.length > 0) {
      // New signups get a random user
      userId = pickOne(users).id;
    }

    // Generate timestamp: distributed over last 90 days, more recent = more events
    const daysAgo = Math.floor(Math.pow(rng.next(), 1.2) * 90);
    const createdAt = new Date();
    createdAt.setDate(createdAt.getDate() - daysAgo);

    // Business hours bias (9 AM - 6 PM)
    const hour = weightedPick<number>([
      { item: 9, weight: 5 },
      { item: 10, weight: 8 },
      { item: 11, weight: 10 },
      { item: 12, weight: 8 },
      { item: 13, weight: 7 },
      { item: 14, weight: 10 },
      { item: 15, weight: 12 },
      { item: 16, weight: 10 },
      { item: 17, weight: 8 },
      { item: 18, weight: 5 },
    ]);
    createdAt.setHours(hour, randomInt(0, 59), randomInt(0, 59));

    // Generate message based on event type
    let message = "";
    let metadata: Record<string, unknown> = {};

    const user = userId ? getUserById(userId) : null;
    const userName = user ? user.name : "A user";

    switch (eventType) {
      case "user_signed_up":
        message = `${userName} signed up`;
        metadata = { source: user?.signupSource || "Unknown" };
        break;
      case "user_upgraded":
        const fromPlan = user?.plan === "pro" ? "free" : "pro";
        const toPlan = user?.plan === "business" ? "business" : "pro";
        message = `${userName} upgraded from ${fromPlan} to ${toPlan}`;
        metadata = { fromPlan, toPlan };
        break;
      case "invoice_paid":
        const amount = user?.mrr || 0;
        message = `${userName} paid invoice of $${amount.toFixed(2)}`;
        metadata = { amount, plan: user?.plan };
        break;
      case "payment_failed":
        message = `Payment failed for ${userName}`;
        metadata = { plan: user?.plan };
        break;
      case "password_reset":
        message = `${userName} reset their password`;
        break;
      case "user_suspended":
        message = `${userName} was suspended`;
        metadata = {
          reason: pickOne([
            "Terms violation",
            "Payment issue",
            "Manual review",
          ]),
        };
        break;
      case "user_reactivated":
        message = `${userName} was reactivated`;
        break;
      case "feature_used":
        const features = [
          "Dashboard",
          "Reports",
          "API",
          "Export",
          "Integrations",
        ];
        const feature = pickOne(features);
        message = `${userName} used ${feature}`;
        metadata = { feature };
        break;
      case "trial_started":
        message = `${userName} started a trial`;
        metadata = { plan: "pro" };
        break;
      case "trial_ended":
        message = `${userName}'s trial ended`;
        metadata = { converted: rng.next() > 0.4 }; // 60% conversion
        break;
    }

    events.push({
      id: eventId,
      type: eventType,
      userId,
      message,
      metadata,
      createdAt,
    });
  }

  // Sort by date descending (most recent first)
  events.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  allEventsCache = events;
  return events;
}

export function getActivity(filters: ActivityFilters = {}): ActivityEvent[] {
  const { type, cursor, limit = 50 } = filters;

  let events = [...generateAllEvents()];

  // Filter by type
  if (type) {
    events = events.filter((e) => e.type === type);
  }

  // Cursor-based pagination (if cursor provided, get events after that date)
  if (cursor) {
    const cursorDate = new Date(cursor);
    events = events.filter((e) => e.createdAt < cursorDate);
  }

  // Limit results
  return events.slice(0, limit);
}
