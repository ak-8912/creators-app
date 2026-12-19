import type {
  CallRequest,
  CreatorProfile,
  DayAvailability,
  UpcomingCall,
} from "@/types/creator";

/**
 * Repository boundary for Creator data.
 * Currently backed by deterministic mock data; will be wired to Supabase Auth/Postgres/Storage in backend phase.
 */
export interface CreatorRepository {
  checkAccountExists(identifier: string): Promise<boolean>;
  getProfile(): Promise<CreatorProfile | null>;
  getCallRequests(): Promise<CallRequest[]>;
  getUpcomingCalls(): Promise<UpcomingCall[]>;
  getAvailability(): Promise<DayAvailability[]>;
}
