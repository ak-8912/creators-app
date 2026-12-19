import type { CreatorProfile } from "@/types/creator";

export interface DemoAccount {
  id: string;
  email?: string;
  phone?: string;
  password?: string;
  profile: CreatorProfile;
  isNewCreator: boolean;
  websiteComplete?: boolean;
}

interface PendingRegistration {
  identifier: string;
  password?: string;
  profile: Partial<CreatorProfile>;
}

interface DemoBackendState {
  accounts: DemoAccount[];
  activeAccountId: string | null;
  pendingRegistration: PendingRegistration | null;
}

const BACKEND_STORAGE_KEY = "creators_app_demo_backend";
const PROFILE_STORAGE_KEY = "creators_app_onboarding_profile";
export const DEMO_SESSION_COOKIE = "creators_demo_session";
export const DEMO_PASSWORD = "Creator123!";

export function createDemoId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

const SEEDED_ACCOUNTS: DemoAccount[] = [
  {
    id: "demo-aanya",
    email: "aanya@example.com",
    phone: "+91 98765 43210",
    password: DEMO_PASSWORD,
    isNewCreator: false,
    profile: {
      id: "demo-aanya",
      firstName: "Aanya",
      lastName: "Kapoor",
      username: "aanya",
      email: "aanya@example.com",
      phone: "+91 98765 43210",
      themeColor: "purple",
      themeFont: "geist",
    },
  },
  {
    id: "demo-karina",
    email: "karinadang.design@gmail.com",
    phone: "9876543210",
    password: DEMO_PASSWORD,
    isNewCreator: false,
    profile: {
      id: "demo-karina",
      firstName: "Karina",
      lastName: "Dang",
      username: "karina",
      email: "karinadang.design@gmail.com",
      phone: "9876543210",
      themeColor: "purple",
      themeFont: "geist",
    },
  },
];

function defaultState(): DemoBackendState {
  return {
    accounts: SEEDED_ACCOUNTS,
    activeAccountId: null,
    pendingRegistration: null,
  };
}

function mergeAccounts(savedAccounts: DemoAccount[] = []): DemoAccount[] {
  const accounts = new Map(SEEDED_ACCOUNTS.map((account) => [account.id, account]));
  for (const account of savedAccounts) accounts.set(account.id, account);
  return [...accounts.values()];
}

function readState(): DemoBackendState {
  if (typeof window === "undefined") return defaultState();
  const raw = window.localStorage.getItem(BACKEND_STORAGE_KEY);
  if (!raw) return defaultState();

  try {
    const parsed = JSON.parse(raw) as Partial<DemoBackendState>;
    return {
      accounts: mergeAccounts(parsed.accounts),
      activeAccountId: parsed.activeAccountId ?? null,
      pendingRegistration: parsed.pendingRegistration ?? null,
    };
  } catch {
    return defaultState();
  }
}

function publishState(state: DemoBackendState): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(BACKEND_STORAGE_KEY, JSON.stringify(state));
  const session = state.activeAccountId
    ? `${DEMO_SESSION_COOKIE}=${encodeURIComponent(state.activeAccountId)}; Path=/; Max-Age=2592000; SameSite=Lax`
    : `${DEMO_SESSION_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
  document.cookie = session;
  window.dispatchEvent(new Event("creators-demo-backend-change"));
}

function normalizeIdentifier(identifier: string): string {
  const value = identifier.trim();
  return value.includes("@")
    ? value.toLowerCase()
    : value.replace(/\D/g, "");
}

function findAccount(
  state: DemoBackendState,
  identifier: string,
): DemoAccount | undefined {
  const normalized = normalizeIdentifier(identifier);
  return state.accounts.find(
    (account) =>
      (account.email && normalizeIdentifier(account.email) === normalized) ||
      (account.phone && normalizeIdentifier(account.phone) === normalized),
  );
}

function storeProfile(profile: CreatorProfile): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
}

function profileFromPartial(
  partial: Partial<CreatorProfile>,
  fallback?: CreatorProfile,
): CreatorProfile {
  return {
    id: partial.id ?? fallback?.id ?? "creator-pending",
    firstName: partial.firstName ?? fallback?.firstName ?? "Aanya",
    lastName: partial.lastName ?? fallback?.lastName ?? "Kapoor",
    username: partial.username ?? fallback?.username ?? "aanya",
    email: partial.email ?? fallback?.email,
    phone: partial.phone ?? fallback?.phone,
    avatarUrl: partial.avatarUrl ?? fallback?.avatarUrl,
    themeColor: partial.themeColor ?? fallback?.themeColor ?? "purple",
    themeFont: partial.themeFont ?? fallback?.themeFont ?? "geist",
  };
}

export function subscribeDemoBackend(callback: () => void): () => void {
  if (typeof window === "undefined") return () => undefined;
  window.addEventListener("storage", callback);
  window.addEventListener("creators-demo-backend-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("creators-demo-backend-change", callback);
  };
}

export function getDemoBackendSnapshot(): string | null {
  return typeof window === "undefined"
    ? null
    : window.localStorage.getItem(BACKEND_STORAGE_KEY);
}

export function getAccountFromSnapshot(snapshot: string | null): DemoAccount | null {
  if (!snapshot) return null;
  try {
    const state = JSON.parse(snapshot) as DemoBackendState;
    return (
      mergeAccounts(state.accounts).find(
        (account) => account.id === state.activeAccountId,
      ) ?? null
    );
  } catch {
    return null;
  }
}

export function getActiveDemoAccount(): DemoAccount | null {
  const state = readState();
  return (
    state.accounts.find((account) => account.id === state.activeAccountId) ?? null
  );
}

export function isExistingAccount(identifier: string): boolean {
  return Boolean(findAccount(readState(), identifier));
}

export function beginDemoRegistration(identifier: string): void {
  const state = readState();
  state.pendingRegistration = {
    identifier: identifier.trim(),
    profile: identifier.includes("@") ? { email: identifier.trim() } : { phone: identifier.trim() },
  };
  publishState(state);
}

export function setDemoRegistrationPassword(password: string): void {
  const state = readState();
  if (!state.pendingRegistration) return;
  state.pendingRegistration.password = password;
  publishState(state);
}

export function authenticateDemoAccount(
  identifier: string,
  password: string,
): boolean {
  const state = readState();
  const account = findAccount(state, identifier);
  if (!account || account.password !== password) return false;
  state.activeAccountId = account.id;
  state.pendingRegistration = null;
  publishState(state);
  storeProfile(account.profile);
  return true;
}

export function authenticateDemoPhone(identifier: string): boolean {
  const state = readState();
  const account = findAccount(state, identifier);
  if (!account) return false;
  state.activeAccountId = account.id;
  state.pendingRegistration = null;
  publishState(state);
  storeProfile(account.profile);
  return true;
}

export function authenticateDemoProvider(): void {
  authenticateDemoAccount("karinadang.design@gmail.com", DEMO_PASSWORD);
}

export function registerDemoAccount(
  profile: Partial<CreatorProfile>,
): DemoAccount | null {
  const state = readState();
  const pending = state.pendingRegistration;
  if (
    !pending ||
    (pending.identifier.includes("@") && !pending.password) ||
    findAccount(state, pending.identifier)
  ) {
    return null;
  }

  const identifier = pending.identifier.trim();
  const email = identifier.includes("@") ? identifier : undefined;
  const phone = email ? undefined : identifier;
  const id = createDemoId("creator");
  const nextProfile = profileFromPartial(
    { ...pending.profile, ...profile, id, email, phone },
    getOnboardingProfile() ?? undefined,
  );
  const account: DemoAccount = {
    id,
    email,
    phone,
    password: pending.password,
    profile: nextProfile,
    isNewCreator: true,
    websiteComplete: false,
  };
  state.accounts.push(account);
  state.activeAccountId = id;
  state.pendingRegistration = null;
  publishState(state);
  storeProfile(nextProfile);
  return account;
}

export function saveOnboardingProfile(partial: Partial<CreatorProfile>): void {
  if (typeof window === "undefined") return;
  const state = readState();
  const activeAccount = state.accounts.find(
    (account) => account.id === state.activeAccountId,
  );
  const baseProfile =
    activeAccount?.profile ??
    (state.pendingRegistration
      ? profileFromPartial(state.pendingRegistration.profile)
      : getStoredProfile());
  const nextProfile = profileFromPartial(partial, baseProfile ?? undefined);

  if (activeAccount) activeAccount.profile = nextProfile;
  else if (state.pendingRegistration) {
    state.pendingRegistration.profile = nextProfile;
  }

  publishState(state);
  storeProfile(nextProfile);
}

function getStoredProfile(): CreatorProfile | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as CreatorProfile;
  } catch {
    return null;
  }
}

export function getOnboardingProfile(): CreatorProfile | null {
  const activeAccount = getActiveDemoAccount();
  if (activeAccount) return activeAccount.profile;
  const state = readState();
  if (state.pendingRegistration?.profile) {
    return profileFromPartial(state.pendingRegistration.profile);
  }
  return getStoredProfile();
}

export function logoutDemoAccount(): void {
  const state = readState();
  state.activeAccountId = null;
  state.pendingRegistration = null;
  publishState(state);
}

export function completeDemoWebsite(): void {
  const state = readState();
  const account = state.accounts.find(
    (candidate) => candidate.id === state.activeAccountId,
  );
  if (!account) return;
  account.websiteComplete = true;
  publishState(state);
}

export function isDemoUsernameTaken(username: string): boolean {
  const normalized = username.trim().replace(/^@/, "").toLowerCase();
  return readState().accounts.some(
    (account) => account.profile.username.toLowerCase() === normalized,
  );
}
