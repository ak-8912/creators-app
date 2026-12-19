"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  Globe,
  Plus,
  Shield,
  X,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants/routes";
import { createDemoId } from "@/lib/repositories/mock-creator-repository";
import {
  INITIAL_DEMO_AVAILABILITY,
  getDemoAvailabilitySnapshot,
  getServerDemoAvailabilitySnapshot,
  parseDemoAvailabilitySnapshot,
  saveDemoAvailability,
  subscribeDemoAvailability,
} from "@/lib/repositories/mock-bookings-repository";
import type { DayAvailability } from "@/types/creator";
import { cn } from "@/lib/utils";

const TIME_OPTIONS = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "7:00 PM",
];

const BREAK_OPTIONS = ["5 min", "10 min", "15 min", "30 min"];
const NOTICE_OPTIONS = ["2 hours", "6 hours", "12 hours", "24 hours", "48 hours"];
const BOOK_AHEAD_OPTIONS = [
  "7 days ahead",
  "14 days ahead",
  "30 days ahead",
  "60 days ahead",
];

function formatSlotLabel(start: string, end: string): string {
  const startMeridiem = start.split(" ")[1];
  const endMeridiem = end.split(" ")[1];
  if (startMeridiem === endMeridiem) {
    return `${start.replace(` ${startMeridiem}`, "")} – ${end}`;
  }
  return `${start} – ${end}`;
}

export default function AvailabilityPage() {
  const router = useRouter();
  const availabilitySnapshot = React.useSyncExternalStore(
    subscribeDemoAvailability,
    getDemoAvailabilitySnapshot,
    getServerDemoAvailabilitySnapshot,
  );
  const savedSettings = parseDemoAvailabilitySnapshot(availabilitySnapshot);
  const [draftSettings, setDraftSettings] =
    React.useState<typeof INITIAL_DEMO_AVAILABILITY | null>(null);
  const settings = draftSettings ?? savedSettings;
  const { days, overrides, breakTime, noticeTime, bookAhead } = settings;
  const updateSettings = (
    updater: (
      current: typeof INITIAL_DEMO_AVAILABILITY,
    ) => typeof INITIAL_DEMO_AVAILABILITY,
  ) => {
    setDraftSettings((current) => updater(current ?? savedSettings));
  };
  const [editingSlotId, setEditingSlotId] = React.useState<string | null>(null);
  const [isDirty, setIsDirty] = React.useState(false);
  const [isSaving, setIsSaving] = React.useState(false);
  const [copySourceDay, setCopySourceDay] = React.useState<string | null>(null);
  const [copyTargets, setCopyTargets] = React.useState<string[]>([]);
  const [showUnavailableModal, setShowUnavailableModal] = React.useState(false);
  const [newOverrideMonth, setNewOverrideMonth] = React.useState("NOV");
  const [newOverrideDates, setNewOverrideDates] = React.useState("");
  const [newOverrideTitle, setNewOverrideTitle] = React.useState("");
  const [showUnsavedModal, setShowUnsavedModal] = React.useState(false);
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const handleToggleDay = (dayName: DayAvailability["day"]) => {
    const defaultSlotId = createDemoId(dayName.toLowerCase());
    updateSettings((current) => ({
      ...current,
      days: current.days.map((d) => {
        if (d.day !== dayName) return d;
        const nextAvailable = !d.isAvailable;
        return {
          ...d,
          isAvailable: nextAvailable,
          slots:
            nextAvailable && d.slots.length === 0
              ? [
                  {
                    id: defaultSlotId,
                    startTime: "10:00 AM",
                    endTime: "1:00 PM",
                  },
                ]
              : d.slots,
        };
      }),
    }));
    setIsDirty(true);
  };

  const handleAddSlot = (dayName: DayAvailability["day"]) => {
    const newId = createDemoId(dayName.toLowerCase());
    updateSettings((current) => ({
      ...current,
      days: current.days.map((d) =>
        d.day === dayName
          ? {
              ...d,
              isAvailable: true,
              slots: [
                ...d.slots,
                {
                  id: newId,
                  startTime: "3:00 PM",
                  endTime: "6:00 PM",
                },
              ],
            }
          : d
      ),
    }));
    setEditingSlotId(newId);
    setIsDirty(true);
  };

  const handleRemoveSlot = (
    dayName: DayAvailability["day"],
    slotId: string
  ) => {
    updateSettings((current) => ({
      ...current,
      days: current.days.map((d) => {
        if (d.day !== dayName) return d;
        const nextSlots = d.slots.filter((s) => s.id !== slotId);
        return {
          ...d,
          isAvailable: nextSlots.length > 0,
          slots: nextSlots,
        };
      }),
    }));
    if (editingSlotId === slotId) setEditingSlotId(null);
    setIsDirty(true);
  };

  const handleUpdateSlot = (
    dayName: DayAvailability["day"],
    slotId: string,
    field: "startTime" | "endTime",
    value: string
  ) => {
    updateSettings((current) => ({
      ...current,
      days: current.days.map((d) =>
        d.day === dayName
          ? {
              ...d,
              slots: d.slots.map((s) =>
                s.id === slotId ? { ...s, [field]: value } : s
              ),
            }
          : d
      ),
    }));
    setIsDirty(true);
  };

  const handleApplyCopy = (sourceDayName: string) => {
    const source = days.find((d) => d.day === sourceDayName);
    if (!source) return;
    const copyId = createDemoId("copy");
    updateSettings((current) => ({
      ...current,
      days: current.days.map((d) =>
        copyTargets.includes(d.day)
          ? {
              ...d,
              isAvailable: source.isAvailable,
              slots: source.slots.map((s, idx) => ({
                ...s,
                id: `${copyId}-${d.day.toLowerCase()}-${idx}`,
              })),
            }
          : d
      ),
    }));
    setIsDirty(true);
    setCopySourceDay(null);
    setCopyTargets([]);
    showToast(`Copied ${sourceDayName} hours`);
  };

  const handleSave = () => {
    setIsSaving(true);
    window.setTimeout(() => {
      saveDemoAvailability({
        days,
        overrides,
        breakTime,
        noticeTime,
        bookAhead,
      });
      setIsSaving(false);
      setIsDirty(false);
      setEditingSlotId(null);
      setDraftSettings(null);
      showToast("Changes saved");
    }, 500);
  };

  const handleBack = () => {
    if (isDirty) {
      setShowUnsavedModal(true);
      return;
    }
    router.push(ROUTES.dashboard.bookings);
  };

  const handleResetRules = () => {
    updateSettings((current) => ({
      ...current,
      breakTime: "15 min",
      noticeTime: "24 hours",
      bookAhead: "30 days ahead",
    }));
    setIsDirty(true);
    showToast("Booking rules reset to recommended");
  };

  const handleCopyLink = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("https://creator.link/aisha").catch(() => {});
    }
    showToast("Booking link copied");
  };

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 pb-24">
        {/* Back link (3:6583) */}
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex w-fit items-center gap-1.5 text-[13px] font-medium text-[#5f5f69] transition-colors hover:text-[#18171d]"
        >
          <ArrowLeft className="size-3.5 text-[#5f5f69]" />
          <span>Bookings</span>
        </button>

        {/* Header (3:6586) */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-[24px] font-semibold leading-normal text-[#18171d]">
              Availability
            </h1>
            <p className="text-[14px] font-normal leading-normal text-[#5f5f69]">
              Set when people can book you, and what your calls cost.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-[10px] border border-[#e2e0e6] bg-white px-[14px] py-[10px] text-[13px] font-medium text-[#353241]">
              <Globe className="size-3.5 text-[#353241]" />
              <span>Asia/Kolkata (IST)</span>
              <ChevronDown className="size-3 text-[#5f5f69]" />
            </div>

            <button
              type="button"
              disabled={!isDirty || isSaving}
              onClick={handleSave}
              className={cn(
                "inline-flex items-center justify-center rounded-[10px] px-[18px] py-[11px] text-[14px] font-semibold transition-colors",
                isDirty && !isSaving
                  ? "bg-[#18171d] text-white hover:opacity-90"
                  : "cursor-not-allowed bg-[#eceae7] text-[#a09fa8]"
              )}
            >
              {isSaving ? "Saving…" : "Save availability"}
            </button>
          </div>
        </header>

        {/* 2-Column Body (3:6596) */}
        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1fr_360px]">
          {/* Left: Card / Weekly hours (3:6598) */}
          <section className="flex flex-col gap-[18px] rounded-[14px] border border-[#e2e0e6] bg-white p-6">
            <div className="flex flex-col gap-1">
              <h2 className="text-[16px] font-semibold text-[#18171d]">
                Weekly hours
              </h2>
              <p className="text-[13px] font-normal leading-[18px] text-[#5f5f69]">
                Set when you’re free. Fans and brands book from these hours —
                you approve every request. Brand calls follow your AI agent’s
                hours while it’s on.
              </p>
            </div>

            <div className="flex flex-col divide-y divide-[#e2e0e6]">
              {days.map((dayItem) => {
                const isActive = dayItem.isAvailable && dayItem.slots.length > 0;
                return (
                  <div
                    key={dayItem.day}
                    className="relative flex flex-wrap items-center gap-4 py-3"
                  >
                    {/* Checkbox */}
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={isActive}
                      aria-label={`Toggle ${dayItem.day}`}
                      onClick={() => handleToggleDay(dayItem.day)}
                      className={cn(
                        "flex size-5 shrink-0 items-center justify-center rounded-[5px] transition-colors",
                        isActive
                          ? "bg-[#18171d] text-white"
                          : "border-[1.5px] border-[#d8d5cf] bg-white"
                      )}
                    >
                      {isActive ? <Check className="size-[13px]" /> : null}
                    </button>

                    {/* Day name */}
                    <span
                      className={cn(
                        "w-[100px] shrink-0 text-[14px]",
                        isActive
                          ? "font-semibold text-[#18171d]"
                          : "font-medium text-[#8a8a96]"
                      )}
                    >
                      {dayItem.day}
                    </span>

                    {/* Time blocks */}
                    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
                      {!isActive ? (
                        <span className="text-[13px] font-normal text-[#8a8a96]">
                          Unavailable
                        </span>
                      ) : (
                        <>
                          {dayItem.slots.map((slot) =>
                            editingSlotId === slot.id ? (
                              <div
                                key={slot.id}
                                className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#18171d] bg-white px-2 py-1"
                              >
                                <select
                                  value={slot.startTime}
                                  onChange={(e) =>
                                    handleUpdateSlot(
                                      dayItem.day,
                                      slot.id,
                                      "startTime",
                                      e.target.value
                                    )
                                  }
                                  aria-label={`${dayItem.day} start time`}
                                  className="bg-transparent text-[13px] font-medium text-[#18171d] focus:outline-none"
                                >
                                  {TIME_OPTIONS.map((t) => (
                                    <option key={t} value={t}>
                                      {t}
                                    </option>
                                  ))}
                                </select>
                                <span className="text-[13px] text-[#8a8a96]">
                                  –
                                </span>
                                <select
                                  value={slot.endTime}
                                  onChange={(e) =>
                                    handleUpdateSlot(
                                      dayItem.day,
                                      slot.id,
                                      "endTime",
                                      e.target.value
                                    )
                                  }
                                  aria-label={`${dayItem.day} end time`}
                                  className="bg-transparent text-[13px] font-medium text-[#18171d] focus:outline-none"
                                >
                                  {TIME_OPTIONS.map((t) => (
                                    <option key={t} value={t}>
                                      {t}
                                    </option>
                                  ))}
                                </select>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleRemoveSlot(dayItem.day, slot.id)
                                  }
                                  aria-label="Remove slot"
                                  className="ml-0.5 text-[#8a8a96] hover:text-[#db332e]"
                                >
                                  <X className="size-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingSlotId(null)}
                                  aria-label="Done editing slot"
                                  className="text-[#18171d] hover:opacity-70"
                                >
                                  <Check className="size-3.5" />
                                </button>
                              </div>
                            ) : (
                              <button
                                key={slot.id}
                                type="button"
                                onClick={() => setEditingSlotId(slot.id)}
                                className="inline-flex items-center rounded-[8px] border border-[#d8d5cf] bg-white px-3 py-[7px] text-[13px] font-medium text-[#18171d] transition-colors hover:border-[#18171d]"
                              >
                                {formatSlotLabel(slot.startTime, slot.endTime)}
                              </button>
                            )
                          )}
                          <button
                            type="button"
                            onClick={() => handleAddSlot(dayItem.day)}
                            aria-label={`Add hours to ${dayItem.day}`}
                            className="flex size-[30px] shrink-0 items-center justify-center rounded-[8px] border border-[#e2e0e6] text-[#353241] transition-colors hover:bg-[#f5f6f9]"
                          >
                            <Plus className="size-3.5" />
                          </button>
                        </>
                      )}
                    </div>

                    {/* Copy link */}
                    <button
                      type="button"
                      onClick={() => {
                        setCopySourceDay((prev) =>
                          prev === dayItem.day ? null : dayItem.day
                        );
                        setCopyTargets([]);
                      }}
                      className="shrink-0 text-[12px] font-medium text-[#8a8a96] transition-colors hover:text-[#18171d]"
                    >
                      Copy
                    </button>

                    {/* C26 — Copy Hours Popover */}
                    {copySourceDay === dayItem.day ? (
                      <div className="absolute right-0 top-12 z-30 w-64 rounded-[12px] border border-[#e2e0e6] bg-white p-4 shadow-[0px_8px_24px_#0000001a]">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.6px] text-[#5f5f69]">
                          Copy {dayItem.day} to
                        </p>
                        <div className="mt-2.5 flex flex-col gap-1.5">
                          {days
                            .filter((d) => d.day !== dayItem.day)
                            .map((target) => {
                              const checked = copyTargets.includes(target.day);
                              return (
                                <label
                                  key={target.day}
                                  className="flex cursor-pointer items-center gap-2 text-[13px] text-[#18171d]"
                                >
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={(e) =>
                                      setCopyTargets((prev) =>
                                        e.target.checked
                                          ? [...prev, target.day]
                                          : prev.filter((x) => x !== target.day)
                                      )
                                    }
                                    className="accent-[#18171d]"
                                  />
                                  <span>{target.day}</span>
                                </label>
                              );
                            })}
                        </div>
                        <div className="mt-3 flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setCopySourceDay(null)}
                            className="text-[12px] font-medium text-[#5f5f69] hover:text-[#18171d]"
                          >
                            Cancel
                          </button>
                          <Button
                            type="button"
                            size="sm"
                            disabled={copyTargets.length === 0}
                            onClick={() => handleApplyCopy(dayItem.day)}
                            className="h-8 rounded-[8px] bg-[#18171d] px-3 text-[12px] text-white"
                          >
                            Apply
                          </Button>
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>

            {/* Approval note (3:6689) */}
            <div className="flex items-start gap-2.5 rounded-[10px] bg-[#f5f6f9] px-[14px] py-3">
              <Shield className="mt-0.5 size-3.5 shrink-0 text-[#353241]" />
              <p className="text-[12px] font-normal leading-[18px] text-[#353241]">
                Changes to your hours only apply to new bookings — calls already
                booked won’t change. Every request needs your approval, and
                unanswered requests expire after 48h or 2h before the call.
              </p>
            </div>
          </section>

          {/* Right Column (3:6692) */}
          <aside className="flex w-full flex-col gap-4">
            {/* Unavailable days (3:6693) */}
            <section className="flex flex-col gap-3 rounded-[14px] border border-[#e2e0e6] bg-white p-5">
              <h2 className="text-[15px] font-semibold text-[#18171d]">
                Unavailable days
              </h2>
              <p className="text-[12px] font-normal leading-normal text-[#5f5f69]">
                No one can book you on these days. If your AI agent is on, it
                still takes brand calls.
              </p>

              {overrides.map((ov) => (
                <div
                  key={ov.id}
                  className="flex items-center gap-3 rounded-[10px] bg-[#f5f6f9] px-3 py-2.5"
                >
                  <div className="flex w-[44px] shrink-0 flex-col items-center font-semibold">
                    <span className="text-[10px] text-[#8a8a96]">
                      {ov.month}
                    </span>
                    <span className="text-[15px] leading-tight text-[#18171d]">
                      {ov.dates}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-semibold text-[#18171d]">
                      {ov.title}
                    </p>
                    <p className="truncate text-[12px] font-normal text-[#5f5f69]">
                      {ov.subtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      updateSettings((current) => ({
                        ...current,
                        overrides: current.overrides.filter(
                          (item) => item.id !== ov.id,
                        ),
                      }));
                      setIsDirty(true);
                    }}
                    aria-label={`Remove ${ov.title}`}
                    className="shrink-0 text-[12px] text-[#8a8a96] hover:text-[#db332e]"
                  >
                    <X className="size-3.5" />
                  </button>
                </div>
              ))}

              <button
                type="button"
                onClick={() => setShowUnavailableModal(true)}
                className="inline-flex w-full items-center justify-center rounded-[10px] border border-[#e2e0e6] bg-white px-[14px] py-2 text-[13px] font-semibold text-[#18171d] transition-colors hover:bg-[#f5f6f9]"
              >
                Add unavailable days
              </button>
            </section>

            {/* Booking rules (3:6706) */}
            <section className="flex flex-col gap-3.5 rounded-[14px] border border-[#e2e0e6] bg-white p-5">
              <h2 className="text-[15px] font-semibold text-[#18171d]">
                Booking rules
              </h2>
              <p className="text-[12px] font-normal leading-normal text-[#5f5f69]">
                Recommended settings — most creators keep these.
              </p>

              <RuleSelect
                label="Break between calls"
                value={breakTime}
                options={BREAK_OPTIONS}
                onChange={(v) => {
                  updateSettings((current) => ({ ...current, breakTime: v }));
                  setIsDirty(true);
                }}
              />
              <RuleSelect
                label="Notice before a booking"
                value={noticeTime}
                options={NOTICE_OPTIONS}
                onChange={(v) => {
                  updateSettings((current) => ({ ...current, noticeTime: v }));
                  setIsDirty(true);
                }}
              />
              <RuleSelect
                label="Book up to"
                value={bookAhead}
                options={BOOK_AHEAD_OPTIONS}
                onChange={(v) => {
                  updateSettings((current) => ({ ...current, bookAhead: v }));
                  setIsDirty(true);
                }}
              />

              <button
                type="button"
                onClick={handleResetRules}
                className="w-fit text-[12px] font-semibold text-[#353241] hover:underline"
              >
                Reset to recommended
              </button>
            </section>

            {/* Barter collaborations (3:6725) */}
            <section className="flex flex-col gap-2.5 rounded-[14px] border border-[#e2e0e6] bg-white p-5">
              <h2 className="text-[15px] font-semibold text-[#18171d]">
                Barter collaborations
              </h2>
              <p className="text-[12px] font-normal leading-normal text-[#5f5f69]">
                Whether brands can offer you a product-exchange deal instead of
                a paid one — based on your Instagram follower count.
              </p>
              <div className="flex items-start gap-2">
                <span className="mt-1.5 size-2 shrink-0 rounded-full bg-[#18171d]" />
                <p className="text-[13px] font-semibold leading-snug text-[#18171d]">
                  Available to you — under 10,000 Instagram followers
                </p>
              </div>
              <p className="text-[12px] font-normal leading-normal text-[#5f5f69]">
                AI never takes a barter call, even if your AI agent is on.
                You’ll handle those yourself.
              </p>
            </section>
          </aside>
        </div>
      </div>

      {/* Floating booking link (3:6732) */}
      <div className="fixed bottom-6 right-8 z-20 flex items-center gap-2.5 rounded-full border border-[#e2e0e6] bg-white py-2 pl-4 pr-2 shadow-[0px_8px_12px_#00000024]">
        <Globe className="size-4 shrink-0 text-[#353241]" />
        <div className="flex flex-col">
          <span className="text-[11px] font-medium leading-tight text-[#5f5f69]">
            Your booking page
          </span>
          <span className="text-[13px] font-semibold leading-tight text-[#18171d]">
            creator.link/aisha
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center justify-center rounded-full border border-[#e2e0e6] bg-white px-[14px] py-2 text-[13px] font-semibold text-[#18171d] transition-colors hover:bg-[#f5f6f9]"
        >
          Copy
        </button>
        <Link
          href={ROUTES.onboarding.website}
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#18171d] px-[14px] py-2 text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
        >
          <ArrowUpRight className="size-3.5 text-white" />
          <span>Open</span>
        </Link>
      </div>

      {/* C27 — Add Unavailable Days Modal */}
      {showUnavailableModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div
            onClick={() => setShowUnavailableModal(false)}
            aria-hidden="true"
            className="fixed inset-0 bg-black/30 backdrop-blur-[2px]"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Add unavailable days"
            className="relative z-10 flex w-full max-w-[560px] flex-col gap-5 rounded-[20px] bg-white p-8 shadow-[var(--shadow-modal-lg)]"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-[20px] font-semibold text-[#18171d]">
                Add unavailable days
              </h2>
              <button
                type="button"
                onClick={() => setShowUnavailableModal(false)}
                aria-label="Close"
                className="rounded-[8px] p-1 text-[#5f5f69] hover:bg-[#f5f6f9]"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="grid grid-cols-[100px_1fr] gap-3">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="override-month"
                  className="text-[13px] font-medium text-[#5f5f69]"
                >
                  Month
                </label>
                <input
                  id="override-month"
                  type="text"
                  value={newOverrideMonth}
                  onChange={(e) =>
                    setNewOverrideMonth(e.target.value.toUpperCase().slice(0, 3))
                  }
                  className="h-11 rounded-[10px] border border-[#e2e0e6] px-3 text-[14px] text-[#18171d]"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="override-dates"
                  className="text-[13px] font-medium text-[#5f5f69]"
                >
                  Date or range
                </label>
                <input
                  id="override-dates"
                  type="text"
                  placeholder="e.g. 12–14"
                  value={newOverrideDates}
                  onChange={(e) => setNewOverrideDates(e.target.value)}
                  className="h-11 rounded-[10px] border border-[#e2e0e6] px-3 text-[14px] text-[#18171d]"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="override-title"
                className="text-[13px] font-medium text-[#5f5f69]"
              >
                Reason (optional)
              </label>
              <input
                id="override-title"
                type="text"
                placeholder="e.g. Travelling"
                value={newOverrideTitle}
                onChange={(e) => setNewOverrideTitle(e.target.value)}
                className="h-11 rounded-[10px] border border-[#e2e0e6] px-3 text-[14px] text-[#18171d]"
              />
            </div>

            <div className="flex items-center justify-end gap-3">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setShowUnavailableModal(false)}
                className="rounded-[10px]"
              >
                Cancel
              </Button>
              <Button
                type="button"
                disabled={newOverrideDates.trim().length === 0}
                onClick={() => {
                  const overrideId = createDemoId("ov");
                  updateSettings((current) => ({
                    ...current,
                    overrides: [
                      ...current.overrides,
                      {
                      id: overrideId,
                      month: newOverrideMonth || "NOV",
                      dates: newOverrideDates.trim(),
                      title: newOverrideTitle.trim() || "Unavailable",
                      subtitle: "Unavailable all day",
                      },
                    ],
                  }));
                  setNewOverrideDates("");
                  setNewOverrideTitle("");
                  setShowUnavailableModal(false);
                  setIsDirty(true);
                }}
                className="rounded-[10px] bg-[#18171d] text-white"
              >
                Save dates
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {/* C41 — Unsaved Changes Modal */}
      {showUnsavedModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div
            onClick={() => setShowUnsavedModal(false)}
            aria-hidden="true"
            className="fixed inset-0 bg-black/30 backdrop-blur-[2px]"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Unsaved changes"
            className="relative z-10 flex w-full max-w-[440px] flex-col gap-5 rounded-[16px] bg-white p-6 shadow-[var(--shadow-modal-lg)]"
          >
            <div>
              <h2 className="text-[18px] font-semibold text-[#18171d]">
                Unsaved changes
              </h2>
              <p className="mt-1 text-[14px] text-[#5f5f69]">
                You have unsaved availability changes. Discard them and leave?
              </p>
            </div>

            <div className="flex items-center justify-end gap-3">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setShowUnsavedModal(false)}
                className="rounded-[10px]"
              >
                Keep editing
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={() => router.push(ROUTES.dashboard.bookings)}
                className="rounded-[10px] bg-[#18171d] text-white"
              >
                Discard changes
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {/* C40b — Toast */}
      {toastMessage ? (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-50 flex h-[41px] -translate-x-1/2 items-center gap-2 rounded-[8px] bg-[#18171d] px-4 text-[14px] font-medium text-white shadow-[0px_4px_12px_#00000014]"
        >
          <Check className="size-4 text-[#c6ede5]" />
          <span>{toastMessage}</span>
        </div>
      ) : null}
    </DashboardShell>
  );
}

function RuleSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-2.5">
      <span className="text-[13px] font-medium text-[#353241]">{label}</span>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label={label}
          className="appearance-none rounded-[8px] bg-[#f5f6f9] py-[7px] pl-2.5 pr-7 text-[13px] font-medium text-[#18171d] focus:outline-none focus:ring-1 focus:ring-[#18171d]"
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-3 -translate-y-1/2 text-[#5f5f69]" />
      </div>
    </div>
  );
}
