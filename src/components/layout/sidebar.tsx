"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  Calendar,
  ChartBar,
  Check,
  ChevronDown,
  Handshake,
  Home,
  Images,
  LogOut,
  MessageCircleMore,
  Monitor,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Sun,
  UserCog,
  Wallet,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/constants/routes";
import {
  getAccountFromSnapshot,
  getDemoBackendSnapshot,
  logoutDemoAccount,
  subscribeDemoBackend,
} from "@/lib/repositories/mock-creator-repository";

type AccountRole = "creator" | "fan";
type AccountTheme = "light" | "dark" | "system";

interface SidebarProps {
  creatorHandle?: string;
  userName?: string;
  userEmail?: string;
  defaultCollapsed?: boolean;
  onSignOut?: () => void;
}

const ROLE_OPTIONS: { id: AccountRole; label: string }[] = [
  { id: "creator", label: "Creator" },
  { id: "fan", label: "Fan" },
];

const THEME_OPTIONS: {
  id: AccountTheme;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
  { id: "system", label: "System", icon: Monitor },
];

export function Sidebar({
  creatorHandle,
  userName,
  userEmail,
  defaultCollapsed = false,
  onSignOut,
}: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const backendSnapshot = React.useSyncExternalStore(
    subscribeDemoBackend,
    getDemoBackendSnapshot,
    () => null,
  );
  const activeAccount = getAccountFromSnapshot(backendSnapshot);
  const resolvedName =
    userName ??
    (activeAccount
      ? `${activeAccount.profile.firstName} ${activeAccount.profile.lastName}`.trim()
      : "Karina Dang");
  const resolvedEmail =
    userEmail ?? activeAccount?.email ?? "karinadang.design@gmail.com";
  const resolvedHandle =
    creatorHandle ?? `creators.app/${activeAccount?.profile.username ?? "aanya"}`;
  const profileInitials = activeAccount
    ? `${activeAccount.profile.firstName[0] ?? ""}${activeAccount.profile.lastName[0] ?? ""}`
    : "AK";
  const [collapsed, setCollapsed] = React.useState(defaultCollapsed);
  const [accountMenuOpen, setAccountMenuOpen] = React.useState(false);
  const [role, setRole] = React.useState<AccountRole>("creator");
  const [theme, setTheme] = React.useState<AccountTheme>("light");
  const accountContainerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!accountMenuOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        accountContainerRef.current &&
        !accountContainerRef.current.contains(event.target as Node)
      ) {
        setAccountMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAccountMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [accountMenuOpen]);

  const overviewItems = [
    { label: "Home", href: ROUTES.home, icon: Home },
    { label: "Bookings", href: ROUTES.dashboard.bookings, icon: Calendar },
    { label: "Messages", href: "#", icon: MessageCircleMore },
    { label: "Analytics", href: "#", icon: ChartBar },
  ];

  const mainItems = [
    { label: "Brands & Work", href: "#", icon: Handshake, badge: "3" },
    { label: "DM Automation", href: "#", icon: Zap },
    { label: "Scheduling Posts", href: "#", icon: Images },
  ];

  const moreItems = [
    { label: "Wallet & Earnings", href: "#", icon: Wallet },
    { label: "Learn & Earn", href: "#", icon: BookOpen },
  ];

  const initials = resolvedName
    .split(" ")
    .map((n) => n[0])
    .join("");

  const handleSignOut = () => {
    setAccountMenuOpen(false);
    logoutDemoAccount();
    if (onSignOut) {
      onSignOut();
      return;
    }
    router.push(ROUTES.home);
  };

  return (
    <aside
      className={cn(
        "relative flex h-screen shrink-0 flex-col gap-5 border-r border-[#c0bebc] bg-[#f5f6f9] py-6 transition-[width] duration-200",
        collapsed ? "w-[72px] px-3" : "w-[266px] px-5"
      )}
    >
      <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-x-hidden overflow-y-auto">
        <div
          className={cn(
            "flex items-center",
            collapsed ? "justify-center" : "justify-between gap-2"
          )}
        >
          {!collapsed && (
            <div className="flex min-w-0 items-center gap-2 overflow-hidden">
              <span
                aria-hidden="true"
                className="size-6 shrink-0 rounded-[6px] bg-[var(--neutral-900)]"
              />
              <span className="truncate text-base font-semibold text-[var(--text-primary)]">
                Creators.app
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="flex size-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] text-[var(--icon-secondary)] transition-colors hover:bg-[var(--surface-base)] hover:text-[var(--text-primary)]"
          >
            {collapsed ? (
              <PanelLeftOpen className="size-4" />
            ) : (
              <PanelLeftClose className="size-4" />
            )}
          </button>
        </div>

        <div className="flex flex-col gap-2">
          {!collapsed && (
            <span className="px-1 pt-1 text-xs leading-4 text-[var(--text-tertiary)]">
              YOUR WEBSITE
            </span>
          )}
          <Link
            href={ROUTES.onboarding.website}
            title={resolvedHandle}
            aria-label={resolvedHandle}
            className={cn(
              "flex h-14 w-full items-center rounded-xl border border-[var(--border-default)] bg-white hover:bg-[var(--action-secondary)]",
              collapsed ? "justify-center px-0" : "gap-2.5 px-[11px]"
            )}
          >
            <span
              aria-hidden="true"
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#2b2b2b] text-xs font-semibold tracking-[0.01em] text-white"
            >
              {activeAccount?.profile.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={activeAccount.profile.avatarUrl}
                  alt=""
                  className="size-8 rounded-full object-cover"
                />
              ) : (
                profileInitials
              )}
            </span>
            {!collapsed && (
              <>
                <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-[var(--text-primary)]">
                  {resolvedHandle}
                </span>
                <ChevronDown className="size-4 shrink-0 text-[var(--icon-secondary)]" />
              </>
            )}
          </Link>
        </div>

        <nav className="flex flex-col gap-5" aria-label="Dashboard navigation">
          <NavGroup
            title="OVERVIEW"
            items={overviewItems}
            pathname={pathname}
            collapsed={collapsed}
          />
          <NavGroup
            title="MAIN"
            items={mainItems}
            pathname={pathname}
            collapsed={collapsed}
          />
          <NavGroup
            title="MORE"
            items={moreItems}
            pathname={pathname}
            collapsed={collapsed}
          />
        </nav>
      </div>

      <div ref={accountContainerRef} className="relative mt-auto">
        {accountMenuOpen && (
          <div
            role="menu"
            aria-label="Account menu"
            className={cn(
              "absolute bottom-full z-50 mb-2 rounded-xl border border-[var(--border-default)] bg-white p-1.5 shadow-[var(--shadow-elevation-md)]",
              collapsed ? "left-0 w-[232px]" : "right-0 left-0"
            )}
          >
            <div className="border-b border-[var(--border-subtle)] px-2.5 py-2">
              <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                {resolvedName}
              </p>
              <p className="truncate text-xs text-[var(--text-tertiary)]">
                {resolvedEmail}
              </p>
            </div>

            <div className="border-b border-[var(--border-subtle)] py-1.5">
              <div className="flex items-center gap-1.5 px-2.5 pb-1 text-[11px] font-medium tracking-wide text-[var(--text-tertiary)] uppercase">
                <UserCog className="size-3.5" />
                <span>Role</span>
              </div>
              {ROLE_OPTIONS.map((option) => {
                const isSelected = role === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={isSelected}
                    onClick={() => setRole(option.id)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-[var(--radius-sm)] px-2.5 py-1.5 text-left text-sm transition-colors",
                      isSelected
                        ? "bg-[var(--surface-base)] font-medium text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--surface-base)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    <span>{option.label}</span>
                    {isSelected && <Check className="size-3.5 shrink-0" />}
                  </button>
                );
              })}
            </div>

            <div className="border-b border-[var(--border-subtle)] py-1.5">
              <div className="px-2.5 pb-1 text-[11px] font-medium tracking-wide text-[var(--text-tertiary)] uppercase">
                Theme
              </div>
              {THEME_OPTIONS.map((option) => {
                const Icon = option.icon;
                const isSelected = theme === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={isSelected}
                    onClick={() => setTheme(option.id)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-[var(--radius-sm)] px-2.5 py-1.5 text-left text-sm transition-colors",
                      isSelected
                        ? "bg-[var(--surface-base)] font-medium text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--surface-base)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    <span className="flex items-center gap-2">
                      <Icon className="size-3.5 shrink-0" />
                      <span>{option.label}</span>
                    </span>
                    {isSelected && <Check className="size-3.5 shrink-0" />}
                  </button>
                );
              })}
            </div>

            <div className="pt-1.5">
              <button
                type="button"
                role="menuitem"
                onClick={handleSignOut}
                className="flex w-full items-center gap-2 rounded-[var(--radius-sm)] px-2.5 py-1.5 text-left text-sm font-medium text-[var(--text-error)] transition-colors hover:bg-[var(--surface-base)]"
              >
                <LogOut className="size-4 shrink-0" />
                <span>Sign out</span>
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setAccountMenuOpen((prev) => !prev)}
          aria-haspopup="menu"
          aria-expanded={accountMenuOpen}
          aria-label="Account menu"
            title={collapsed ? resolvedName : undefined}
          className={cn(
            "flex w-full items-center rounded-[var(--radius-sm)] py-2 text-left transition-colors hover:bg-[var(--surface-base)]",
            collapsed ? "justify-center px-0" : "justify-between gap-2 px-2",
            accountMenuOpen && "bg-[var(--surface-base)]"
          )}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#d9d9d9] text-xs font-semibold text-[var(--text-primary)]">
              {initials}
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                  {resolvedName}
                </p>
                <p className="truncate text-xs text-[var(--text-tertiary)]">
                  {resolvedEmail}
                </p>
              </div>
            )}
          </div>
          {!collapsed && (
            <ChevronDown
              className={cn(
                "size-4 shrink-0 text-[var(--icon-secondary)] transition-transform duration-150",
                accountMenuOpen && "rotate-180"
              )}
            />
          )}
        </button>
      </div>
    </aside>
  );
}

function NavGroup({
  title,
  items,
  pathname,
  collapsed,
}: {
  title: string;
  items: {
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string;
  }[];
  pathname: string;
  collapsed: boolean;
}) {
  return (
    <div className="flex flex-col gap-1">
      {!collapsed && (
        <span className="px-[10px] pt-1 pb-1 text-xs font-normal leading-4 text-[var(--text-tertiary)]">
          {title}
        </span>
      )}
      {items.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.href !== "#" && pathname.startsWith(item.href) && item.href !== "/";

        return (
          <Link
            key={item.label}
            href={item.href}
            title={collapsed ? item.label : undefined}
            aria-label={collapsed ? item.label : undefined}
            className={cn(
              "relative flex items-center rounded-[var(--radius-sm)] py-[9px] text-base font-normal leading-6 transition-colors",
              collapsed
                ? "justify-center px-0"
                : "justify-between px-[10px]",
              isActive
                ? "border border-[var(--border-default)] bg-white text-[var(--text-primary)]"
                : "text-[var(--text-primary)] hover:bg-[var(--surface-base)]"
            )}
          >
            <span className="flex items-center gap-2.5">
              <Icon className="size-4 shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </span>
            {item.badge ? (
              collapsed ? (
                <span
                  aria-label={`${item.badge} notifications`}
                  className="absolute top-1.5 right-2 size-2 rounded-full bg-[#e5484d]"
                />
              ) : (
                <span className="flex size-[18px] items-center justify-center rounded-[9px] bg-[#e5484d] text-xs font-normal text-white">
                  {item.badge}
                </span>
              )
            ) : null}
          </Link>
        );
      })}
    </div>
  );
}
