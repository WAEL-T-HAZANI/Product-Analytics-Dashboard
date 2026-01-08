import { seededRandom, randomFloat } from "./seed";
import type { DateRange, ChannelMetric } from "./types";

export function generateChannels(dateRange: DateRange): ChannelMetric[] {
  const seed = dateRange.start.getTime();
  const rng = seededRandom(seed);

  const channels: ChannelMetric[] = [
    {
      channel: "Organic",
      sessions: 0,
      signups: 0,
      paidConversions: 0,
      conversionRate: 0,
      paidConversionRate: 0,
    },
    {
      channel: "Paid",
      sessions: 0,
      signups: 0,
      paidConversions: 0,
      conversionRate: 0,
      paidConversionRate: 0,
    },
    {
      channel: "Referral",
      sessions: 0,
      signups: 0,
      paidConversions: 0,
      conversionRate: 0,
      paidConversionRate: 0,
    },
    {
      channel: "Social",
      sessions: 0,
      signups: 0,
      paidConversions: 0,
      conversionRate: 0,
      paidConversionRate: 0,
    },
    {
      channel: "Email",
      sessions: 0,
      signups: 0,
      paidConversions: 0,
      conversionRate: 0,
      paidConversionRate: 0,
    },
  ];

  // Organic: Highest volume, moderate conversion
  channels[0].sessions = 65000 + rng.nextInt(-5000, 5000);
  channels[0].signups = Math.round(
    channels[0].sessions * randomFloat(0.022, 0.035)
  );
  channels[0].paidConversions = Math.round(
    channels[0].signups * randomFloat(0.3, 0.45)
  );
  channels[0].conversionRate =
    (channels[0].signups / channels[0].sessions) * 100;
  channels[0].paidConversionRate =
    (channels[0].paidConversions / channels[0].signups) * 100;

  // Paid: Lower volume, higher conversion (better targeting)
  channels[1].sessions = 35000 + rng.nextInt(-3000, 3000);
  channels[1].signups = Math.round(
    channels[1].sessions * randomFloat(0.035, 0.055)
  );
  channels[1].paidConversions = Math.round(
    channels[1].signups * randomFloat(0.4, 0.55)
  );
  channels[1].conversionRate =
    (channels[1].signups / channels[1].sessions) * 100;
  channels[1].paidConversionRate =
    (channels[1].paidConversions / channels[1].signups) * 100;

  // Referral: Medium volume, best conversion (trust)
  channels[2].sessions = 15000 + rng.nextInt(-2000, 2000);
  channels[2].signups = Math.round(
    channels[2].sessions * randomFloat(0.045, 0.065)
  );
  channels[2].paidConversions = Math.round(
    channels[2].signups * randomFloat(0.5, 0.65)
  );
  channels[2].conversionRate =
    (channels[2].signups / channels[2].sessions) * 100;
  channels[2].paidConversionRate =
    (channels[2].paidConversions / channels[2].signups) * 100;

  // Social: Medium volume, lower conversion
  channels[3].sessions = 8000 + rng.nextInt(-1000, 1000);
  channels[3].signups = Math.round(
    channels[3].sessions * randomFloat(0.015, 0.028)
  );
  channels[3].paidConversions = Math.round(
    channels[3].signups * randomFloat(0.25, 0.4)
  );
  channels[3].conversionRate =
    (channels[3].signups / channels[3].sessions) * 100;
  channels[3].paidConversionRate =
    (channels[3].paidConversions / channels[3].signups) * 100;

  // Email: Low volume, strong conversion (warm leads)
  channels[4].sessions = 2000 + rng.nextInt(-300, 300);
  channels[4].signups = Math.round(
    channels[4].sessions * randomFloat(0.05, 0.08)
  );
  channels[4].paidConversions = Math.round(
    channels[4].signups * randomFloat(0.45, 0.6)
  );
  channels[4].conversionRate =
    (channels[4].signups / channels[4].sessions) * 100;
  channels[4].paidConversionRate =
    (channels[4].paidConversions / channels[4].signups) * 100;

  // Round rates to 2 decimals
  channels.forEach((ch) => {
    ch.conversionRate = Number(ch.conversionRate.toFixed(2));
    ch.paidConversionRate = Number(ch.paidConversionRate.toFixed(2));
  });

  // Sort by sessions descending
  return channels.sort((a, b) => b.sessions - a.sessions);
}
