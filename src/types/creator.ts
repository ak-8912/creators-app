export type AuthMethod = "email" | "phone";

export type WebsiteThemeColor = "purple" | "charcoal" | "orange" | "red";
export type WebsiteThemeFont = "geist" | "figtree" | "dm-sans" | "urbanist";

export interface CreatorProfile {
  id: string;
  firstName: string;
  lastName: string;
  username: string;
  email?: string;
  phone?: string;
  avatarUrl?: string;
  themeColor: WebsiteThemeColor;
  themeFont: WebsiteThemeFont;
}

export type CallType = "video" | "voice";

export interface CallRequest {
  id: string;
  fanName: string;
  fanHandle: string;
  fanAvatarUrl?: string;
  callType: CallType;
  durationMinutes: number;
  priceInr: number;
  isFirstTimeBooking: boolean;
  previousBookingsCount: number;
  respondWithinHours: number;
  scheduledDateLabel: string;
  scheduledTimeLabel: string;
  conflictNote?: string;
  fanNote: string;
}

export interface UpcomingCall {
  id: string;
  fanName: string;
  dateBadgeDay: string;
  dateBadgeNumber: string;
  timeRangeLabel: string;
  callType: CallType;
  durationMinutes: number;
  priceInr: number;
  startsInLabel: string;
  status: "scheduled" | "join_window_open" | "live";
}

export interface TimeSlot {
  id: string;
  startTime: string;
  endTime: string;
}

export interface DayAvailability {
  day:
    | "Monday"
    | "Tuesday"
    | "Wednesday"
    | "Thursday"
    | "Friday"
    | "Saturday"
    | "Sunday";
  isAvailable: boolean;
  slots: TimeSlot[];
}
