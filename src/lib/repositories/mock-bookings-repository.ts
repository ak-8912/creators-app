import type { CallRequest, DayAvailability, UpcomingCall } from "@/types/creator";
import { getActiveDemoAccount } from "@/lib/repositories/mock-creator-repository";

export const INITIAL_CALL_REQUESTS: CallRequest[] = [
  {
    id: "req-1",
    fanName: "Priya Sharma",
    fanHandle: "@priya.wellness",
    callType: "video",
    durationMinutes: 30,
    priceInr: 1500,
    isFirstTimeBooking: true,
    previousBookingsCount: 0,
    respondWithinHours: 22,
    scheduledDateLabel: "Thu, Oct 8",
    scheduledTimeLabel: "4:00 – 4:30 PM",
    conflictNote: "1 other request for this time · the first accepted books the slot",
    fanNote:
      "Excited to chat about my wellness routine and get your advice on building a consistent morning practice.",
  },
  {
    id: "req-2",
    fanName: "Rohan Mehta",
    fanHandle: "@rohan.lifts",
    callType: "voice",
    durationMinutes: 15,
    priceInr: 800,
    isFirstTimeBooking: false,
    previousBookingsCount: 2,
    respondWithinHours: 40,
    scheduledDateLabel: "Fri, Oct 9",
    scheduledTimeLabel: "11:00 – 11:15 AM",
    fanNote:
      "Quick fitness Q&A, following up on your mobility program from last month.",
  },
];

export const INITIAL_UPCOMING_CALLS: UpcomingCall[] = [
  {
    id: "up-1",
    fanName: "Kabir Singh",
    dateBadgeDay: "TODAY",
    dateBadgeNumber: "5",
    timeRangeLabel: "4:00 – 4:30 PM",
    callType: "video",
    durationMinutes: 30,
    priceInr: 1500,
    startsInLabel: "Starts in 2h 15m",
    status: "scheduled",
  },
  {
    id: "up-2",
    fanName: "Ananya Rao",
    dateBadgeDay: "WED",
    dateBadgeNumber: "7",
    timeRangeLabel: "11:00 – 11:15 AM",
    callType: "voice",
    durationMinutes: 15,
    priceInr: 800,
    startsInLabel: "In 2 days",
    status: "join_window_open",
  },
  {
    id: "up-3",
    fanName: "Vikram Patel",
    dateBadgeDay: "THU",
    dateBadgeNumber: "8",
    timeRangeLabel: "6:00 – 6:30 PM",
    callType: "video",
    durationMinutes: 30,
    priceInr: 1500,
    startsInLabel: "Live now",
    status: "live",
  },
];

export const INITIAL_WEEKLY_AVAILABILITY: DayAvailability[] = [
  {
    day: "Monday",
    isAvailable: true,
    slots: [
      { id: "mon-1", startTime: "10:00 AM", endTime: "1:00 PM" },
      { id: "mon-2", startTime: "3:00 PM", endTime: "6:00 PM" },
    ],
  },
  {
    day: "Tuesday",
    isAvailable: true,
    slots: [
      { id: "tue-1", startTime: "10:00 AM", endTime: "1:00 PM" },
      { id: "tue-2", startTime: "2:00 PM", endTime: "6:00 PM" },
    ],
  },
  {
    day: "Wednesday",
    isAvailable: true,
    slots: [{ id: "wed-1", startTime: "10:00 AM", endTime: "6:00 PM" }],
  },
  {
    day: "Thursday",
    isAvailable: true,
    slots: [
      { id: "thu-1", startTime: "11:00 AM", endTime: "1:00 PM" },
      { id: "thu-2", startTime: "2:00 PM", endTime: "6:00 PM" },
    ],
  },
  {
    day: "Friday",
    isAvailable: true,
    slots: [{ id: "fri-1", startTime: "10:00 AM", endTime: "4:00 PM" }],
  },
  {
    day: "Saturday",
    isAvailable: true,
    slots: [{ id: "sat-1", startTime: "11:00 AM", endTime: "2:00 PM" }],
  },
  {
    day: "Sunday",
    isAvailable: false,
    slots: [],
  },
];

export interface DemoBookingsState {
  requests: CallRequest[];
  upcoming: UpcomingCall[];
}

export interface DemoUnavailableOverride {
  id: string;
  month: string;
  dates: string;
  title: string;
  subtitle: string;
}

export interface DemoAvailabilitySettings {
  days: DayAvailability[];
  overrides: DemoUnavailableOverride[];
  breakTime: string;
  noticeTime: string;
  bookAhead: string;
}

const DEFAULT_BOOKINGS_STATE: DemoBookingsState = {
  requests: INITIAL_CALL_REQUESTS,
  upcoming: INITIAL_UPCOMING_CALLS,
};
const EMPTY_BOOKINGS_STATE: DemoBookingsState = { requests: [], upcoming: [] };
const DEFAULT_BOOKINGS_SNAPSHOT = JSON.stringify(DEFAULT_BOOKINGS_STATE);
const EMPTY_BOOKINGS_SNAPSHOT = JSON.stringify(EMPTY_BOOKINGS_STATE);

export const INITIAL_DEMO_AVAILABILITY: DemoAvailabilitySettings = {
  days: INITIAL_WEEKLY_AVAILABILITY,
  overrides: [
    {
      id: "ov-1",
      month: "OCT",
      dates: "15–18",
      title: "Travelling",
      subtitle: "Unavailable all day",
    },
  ],
  breakTime: "15 min",
  noticeTime: "24 hours",
  bookAhead: "30 days ahead",
};
const INITIAL_DEMO_AVAILABILITY_SNAPSHOT = JSON.stringify(
  INITIAL_DEMO_AVAILABILITY,
);

function demoStorageKey(kind: "bookings" | "availability"): string {
  const accountId = getActiveDemoAccount()?.id ?? "preview";
  return `creators_app_${kind}_${accountId}`;
}

export function subscribeDemoBookings(callback: () => void): () => void {
  if (typeof window === "undefined") return () => undefined;
  window.addEventListener("storage", callback);
  window.addEventListener("creators-demo-bookings-change", callback);
  window.addEventListener("creators-demo-backend-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("creators-demo-bookings-change", callback);
    window.removeEventListener("creators-demo-backend-change", callback);
  };
}

export function getDemoBookingsSnapshot(): string {
  if (typeof window === "undefined") return DEFAULT_BOOKINGS_SNAPSHOT;
  const raw = window.localStorage.getItem(demoStorageKey("bookings"));
  if (raw) return raw;
  return getActiveDemoAccount()?.isNewCreator
    ? EMPTY_BOOKINGS_SNAPSHOT
    : DEFAULT_BOOKINGS_SNAPSHOT;
}

export function getServerDemoBookingsSnapshot(): string {
  return DEFAULT_BOOKINGS_SNAPSHOT;
}

export function parseDemoBookingsSnapshot(snapshot: string): DemoBookingsState {
  try {
    const parsed = JSON.parse(snapshot) as Partial<DemoBookingsState>;
    return {
      requests: Array.isArray(parsed.requests) ? parsed.requests : [],
      upcoming: Array.isArray(parsed.upcoming) ? parsed.upcoming : [],
    };
  } catch {
    return DEFAULT_BOOKINGS_STATE;
  }
}

export function saveDemoBookings(state: DemoBookingsState): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(demoStorageKey("bookings"), JSON.stringify(state));
  window.dispatchEvent(new Event("creators-demo-bookings-change"));
}

export function saveDemoAvailability(settings: DemoAvailabilitySettings): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(
    demoStorageKey("availability"),
    JSON.stringify(settings),
  );
  window.dispatchEvent(new Event("creators-demo-availability-change"));
}

export function subscribeDemoAvailability(callback: () => void): () => void {
  if (typeof window === "undefined") return () => undefined;
  window.addEventListener("storage", callback);
  window.addEventListener("creators-demo-availability-change", callback);
  window.addEventListener("creators-demo-backend-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("creators-demo-availability-change", callback);
    window.removeEventListener("creators-demo-backend-change", callback);
  };
}

export function getDemoAvailabilitySnapshot(): string {
  if (typeof window === "undefined") return INITIAL_DEMO_AVAILABILITY_SNAPSHOT;
  return (
    window.localStorage.getItem(demoStorageKey("availability")) ??
    INITIAL_DEMO_AVAILABILITY_SNAPSHOT
  );
}

export function getServerDemoAvailabilitySnapshot(): string {
  return INITIAL_DEMO_AVAILABILITY_SNAPSHOT;
}

export function parseDemoAvailabilitySnapshot(
  snapshot: string,
): DemoAvailabilitySettings {
  try {
    const saved = JSON.parse(snapshot) as Partial<DemoAvailabilitySettings>;
    if (Array.isArray(saved.days)) {
      return { ...INITIAL_DEMO_AVAILABILITY, ...saved } as DemoAvailabilitySettings;
    }
  } catch {
    return INITIAL_DEMO_AVAILABILITY;
  }
  return INITIAL_DEMO_AVAILABILITY;
}
