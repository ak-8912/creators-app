"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  BadgeCheck,
  ChevronDown,
  CreditCard,
  Image as ImageIcon,
  Link2,
  Pin,
  Send,
  Sparkles,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants/routes";
import {
  completeDemoWebsite,
  getActiveDemoAccount,
  saveOnboardingProfile,
} from "@/lib/repositories/mock-creator-repository";
import type { WebsiteThemeColor, WebsiteThemeFont } from "@/types/creator";
import { cn } from "@/lib/utils";

const COLOR_OPTIONS: { id: WebsiteThemeColor; label: string; hex: string }[] = [
  { id: "purple", label: "Purple", hex: "#592eff" },
  { id: "charcoal", label: "Charcoal", hex: "#18171d" },
  { id: "orange", label: "Orange", hex: "#ea580c" },
  { id: "red", label: "Red", hex: "#dc2626" },
];

const FONT_OPTIONS: { id: WebsiteThemeFont; label: string; fontClass: string }[] = [
  { id: "geist", label: "Geist", fontClass: "font-sans" },
  { id: "figtree", label: "Figtree", fontClass: "font-[family-name:var(--font-figtree)]" },
  { id: "dm-sans", label: "DM Sans", fontClass: "font-[family-name:var(--font-dm-sans)]" },
  { id: "urbanist", label: "Urbanist", fontClass: "font-[family-name:var(--font-urbanist)]" },
];

const STORAGE_KEY = "creators_app_onboarding_profile";

function subscribeToProfile(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getProfileSnapshot() {
  return window.localStorage.getItem(STORAGE_KEY);
}

function getServerProfileSnapshot() {
  return null;
}

export default function WebsiteCustomizePage() {
  const router = useRouter();
  const profileSnapshot = React.useSyncExternalStore(
    subscribeToProfile,
    getProfileSnapshot,
    getServerProfileSnapshot,
  );
  const profile = profileSnapshot
    ? (JSON.parse(profileSnapshot) as {
        username?: string;
        firstName?: string;
        lastName?: string;
        avatarUrl?: string;
      })
    : null;
  const username = profile?.username || "aanya";
  const displayName =
    `${profile?.firstName ?? ""} ${profile?.lastName ?? ""}`.trim() ||
    "Maya Chen";
  const avatarUrl = profile?.avatarUrl;
  const [themeColor, setThemeColor] =
    React.useState<WebsiteThemeColor>("purple");
  const [themeFont, setThemeFont] =
    React.useState<WebsiteThemeFont>("geist");

  const activeColorHex =
    COLOR_OPTIONS.find((c) => c.id === themeColor)?.hex ?? "#592eff";
  const activeFontClass =
    FONT_OPTIONS.find((f) => f.id === themeFont)?.fontClass ?? "font-sans";

  const handleFinish = () => {
    const isFirstWebsiteSetup =
      getActiveDemoAccount()?.websiteComplete !== true;
    saveOnboardingProfile({ themeColor, themeFont });
    completeDemoWebsite();
    router.push(
      isFirstWebsiteSetup
        ? ROUTES.dashboard.bookingsIntro
        : ROUTES.dashboard.bookings,
    );
  };

  return (
    <div className="min-h-screen w-full bg-[var(--surface-raised)] px-6 py-10 text-[var(--text-primary)] lg:px-12">
      <div className="mx-auto max-w-[1344px]">
        <header className="mb-10 text-center">
          <h1 className="text-[28px] font-semibold leading-9 text-[var(--text-primary)]">
            Here&apos;s your website
          </h1>
          <p className="mt-1 text-base text-[var(--text-secondary)]">
            Preview and customize the look — you can always change this later.
          </p>
        </header>

        <div className="flex flex-col items-start gap-8 lg:flex-row">
          {/* Left: Browser Chrome (800px) + Bottom CTAs */}
          <div className="flex w-full flex-col gap-6 lg:w-[800px] lg:shrink-0">
            <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-[var(--surface-raised)] shadow-[var(--shadow-elevation-md)]">
              {/* Chrome Bar (44px) */}
              <div className="flex h-11 items-center gap-4 border-b border-[var(--border-subtle)] bg-[var(--action-secondary)] px-4">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-[#e2e0e6]" />
                  <span className="size-2 rounded-full bg-[#e2e0e6]" />
                  <span className="size-2 rounded-full bg-[#e2e0e6]" />
                </div>
                <div className="rounded-[6px] border border-[var(--border-default)] bg-[var(--surface-raised)] px-3 py-1 text-xs text-[var(--text-secondary)]">
                  creators.app/{username}
                </div>
              </div>

              {/* Site Content Preview */}
              <div className={cn("h-[660px] overflow-y-auto bg-white", activeFontClass)}>
                {/* Sticky Header */}
                <div className="sticky top-0 z-10 flex h-10 items-center justify-between border-b border-[var(--border-subtle)] bg-white/95 px-6 backdrop-blur-xs">
                  <div className="flex items-center gap-5 text-xs font-medium">
                    <span className="border-b border-[var(--neutral-900)] pb-1 text-[var(--text-primary)]">
                      Home
                    </span>
                    <span className="text-[var(--text-secondary)]">Exclusive</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-[var(--text-secondary)]">Log In</span>
                    <span
                      style={{ backgroundColor: activeColorHex }}
                      className="rounded-[6px] px-2.5 py-1 font-semibold text-white"
                    >
                      Subscribe
                    </span>
                    <Send className="size-3.5 text-[var(--icon-secondary)]" />
                  </div>
                </div>

                {/* 3-Column Creator Site Preview */}
                <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-[210px_1fr_165px]">
                  {/* Column 1: Profile */}
                  <div className="flex flex-col gap-4">
                    <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-subtle)]">
                      <div
                        style={{ backgroundColor: `${activeColorHex}18` }}
                        className="h-36 w-full"
                      />
                      <div className="-mt-7 flex flex-col items-center px-3 pb-4 text-center">
                        <div className="flex size-14 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-[#d9d9d9] text-sm font-semibold">
                          {avatarUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={avatarUrl}
                              alt={displayName}
                              className="size-full object-cover"
                            />
                          ) : (
                            displayName.slice(0, 2).toUpperCase()
                          )}
                        </div>
                        <div className="mt-2 flex items-center gap-1 text-sm font-semibold">
                          <span>{displayName}</span>
                          <BadgeCheck
                            style={{ color: activeColorHex }}
                            className="size-3.5"
                          />
                        </div>
                        <p className="mt-1.5 text-[11px] leading-4 text-[var(--text-secondary)]">
                          Yoga teacher &amp; wellness coach · slow living advocate.
                        </p>
                        <div className="mt-3 flex w-full gap-1.5">
                          <span
                            style={{ backgroundColor: activeColorHex }}
                            className="flex-1 rounded-[6px] py-1.5 text-center text-[11px] font-semibold text-white"
                          >
                            Subscribe
                          </span>
                          <span className="flex flex-1 items-center justify-center gap-1 rounded-[6px] border border-[var(--border-default)] py-1.5 text-[11px] font-medium">
                            Connect <ChevronDown className="size-3" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Column 2: Posts Feed */}
                  <div className="flex flex-col gap-3">
                    <div className="flex gap-1.5 text-[11px]">
                      <span className="rounded-full bg-[var(--neutral-900)] px-2.5 py-1 font-medium text-white">
                        All
                      </span>
                      <span className="rounded-full border border-[var(--border-default)] px-2.5 py-1 text-[var(--text-secondary)]">
                        Members Only
                      </span>
                      <span className="rounded-full border border-[var(--border-default)] px-2.5 py-1 text-[var(--text-secondary)]">
                        Public
                      </span>
                    </div>

                    <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] p-3">
                      <div className="flex items-center gap-2 text-[10px] text-[var(--text-tertiary)]">
                        <span className="flex items-center gap-1 font-medium text-[var(--text-primary)]">
                          <Pin className="size-3" /> Pinned
                        </span>
                        <span>1h ago</span>
                      </div>
                      <div className="mt-2 grid h-36 grid-cols-3 gap-1">
                        <div className="col-span-2 flex items-center justify-center rounded-[6px] bg-[var(--surface-base)]">
                          <ImageIcon className="size-4 text-[var(--text-tertiary)]" />
                        </div>
                        <div className="grid grid-rows-2 gap-1">
                          <div className="flex items-center justify-center rounded-[6px] bg-[var(--surface-base)]">
                            <ImageIcon className="size-3.5 text-[var(--text-tertiary)]" />
                          </div>
                          <div className="flex items-center justify-center rounded-[6px] bg-[var(--neutral-900)]/75 text-xs font-semibold text-white">
                            +3
                          </div>
                        </div>
                      </div>
                      <p className="mt-2 text-xs text-[var(--text-primary)]">
                        Sunday market haul + what&apos;s in my studio bag this week
                      </p>
                    </div>
                  </div>

                  {/* Column 3: Subscriptions */}
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span>Subscriptions</span>
                      <span className="text-[10px] font-normal text-[var(--text-tertiary)]">
                        View all ›
                      </span>
                    </div>
                    <div className="rounded-[var(--radius-sm)] border border-[var(--border-default)] p-3">
                      <p className="text-[11px] font-semibold">Community</p>
                      <p className="mt-1 text-sm font-bold">
                        ₹199<span className="text-[10px] font-normal">/mo</span>
                      </p>
                      <p className="mt-1 text-[10px] text-[var(--text-secondary)]">
                        Community posts &amp; Lives
                      </p>
                      <div
                        style={{ backgroundColor: activeColorHex }}
                        className="mt-2.5 rounded-[6px] py-1.5 text-center text-[11px] font-semibold text-white"
                      >
                        Join
                      </div>
                    </div>
                    <div className="rounded-[var(--radius-sm)] border border-[var(--border-default)] p-3">
                      <p className="text-[11px] font-semibold">Inner Circle</p>
                      <p className="mt-1 text-sm font-bold">
                        ₹599<span className="text-[10px] font-normal">/mo</span>
                      </p>
                      <p className="mt-1 text-[10px] text-[var(--text-secondary)]">
                        Everything + 1:1 access
                      </p>
                      <div
                        style={{ backgroundColor: activeColorHex }}
                        className="mt-2.5 rounded-[6px] py-1.5 text-center text-[11px] font-semibold text-white"
                      >
                        Join
                      </div>
                    </div>
                    <div className="mt-2 flex items-center gap-1.5 rounded-full bg-[var(--surface-base)] px-2.5 py-1.5 text-[10px] font-medium">
                      <Sparkles className="size-3" />
                      <span>Create your own website</span>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="border-t border-[var(--border-subtle)] px-6 py-4 text-[10px] text-[var(--text-tertiary)]">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 font-medium text-[var(--text-primary)]">
                      <Zap className="size-3" /> Powered by Creator-O
                    </span>
                    <span>2.4K Subscribers</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex w-full max-w-[512px] items-center gap-4">
              <Button
                type="button"
                onClick={handleFinish}
                className="h-16 flex-1 text-base"
              >
                Go to Dashboard
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => router.push(ROUTES.home)}
                className="h-16 w-[217px] text-base"
              >
                Back
              </Button>
            </div>
          </div>

          {/* Right: Customize Panel (512px) */}
          <div className="flex w-full flex-col gap-5 lg:w-[512px] lg:shrink-0">
            <div className="flex flex-col gap-6 rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-[var(--surface-raised)] p-7">
              <div>
                <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                  Make it yours
                </h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Pick a look for your site. You can change this anytime.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <span className="text-sm font-semibold text-[var(--text-primary)]">
                  Color
                </span>
                <div className="flex items-center gap-4">
                  {COLOR_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setThemeColor(option.id)}
                      className="flex flex-col items-center gap-1.5"
                    >
                      <span
                        style={{ backgroundColor: option.hex }}
                        className={cn(
                          "size-12 rounded-full transition-all",
                          themeColor === option.id
                            ? "ring-2 ring-[var(--neutral-900)] ring-offset-2"
                            : "opacity-85 hover:opacity-100"
                        )}
                      />
                      <span className="text-xs font-medium text-[var(--text-secondary)]">
                        {option.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <span className="text-sm font-semibold text-[var(--text-primary)]">
                  Font
                </span>
                <div className="flex flex-col gap-2.5">
                  {FONT_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setThemeFont(option.id)}
                      className={cn(
                        "flex h-11 w-full items-center gap-3 rounded-[var(--radius-sm)] border px-4 text-left transition-colors",
                        themeFont === option.id
                          ? "border-[var(--neutral-900)] bg-[var(--surface-base)]"
                          : "border-[var(--border-default)] bg-[var(--surface-raised)] hover:bg-[var(--action-secondary)]",
                        option.fontClass
                      )}
                    >
                      <span className="text-lg font-semibold text-[var(--text-primary)]">
                        Aa
                      </span>
                      <span className="text-sm font-medium text-[var(--text-primary)]">
                        {option.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-5 rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-[var(--surface-raised)] p-7">
              <div className="flex items-center gap-3 text-sm text-[var(--text-primary)]">
                <ImageIcon className="size-5 shrink-0 text-[var(--icon-primary)]" />
                <span>Post exclusive content for your subscribers</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[var(--text-primary)]">
                <CreditCard className="size-5 shrink-0 text-[var(--icon-primary)]" />
                <span>Sell memberships &amp; one-off unlocks</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[var(--text-primary)]">
                <Link2 className="size-5 shrink-0 text-[var(--icon-primary)]" />
                <span>Replace every other bio link with this one</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
