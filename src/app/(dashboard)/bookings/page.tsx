"use client";

import * as React from "react";
import Link from "next/link";
import {
  Bell,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  MoreHorizontal,
  Phone,
  Radio,
  Sparkles,
  TrendingUp,
  Video,
  Wallet,
  X,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants/routes";
import { createDemoId } from "@/lib/repositories/mock-creator-repository";
import {
  getDemoBookingsSnapshot,
  getServerDemoBookingsSnapshot,
  parseDemoBookingsSnapshot,
  saveDemoBookings,
  subscribeDemoBookings,
} from "@/lib/repositories/mock-bookings-repository";
import type { CallRequest, UpcomingCall } from "@/types/creator";
import { cn } from "@/lib/utils";

const DECLINE_REASONS = [
  "Schedule conflict at this time",
  "Topic outside my area of expertise",
  "Need to reschedule to another day",
  "Other",
];

export default function BookingsPage() {
  const bookingsSnapshot = React.useSyncExternalStore(
    subscribeDemoBookings,
    getDemoBookingsSnapshot,
    getServerDemoBookingsSnapshot,
  );
  const { requests, upcoming } = parseDemoBookingsSnapshot(bookingsSnapshot);
  const [selectedRequest, setSelectedRequest] =
    React.useState<CallRequest | null>(null);
  const [decliningRequest, setDecliningRequest] =
    React.useState<CallRequest | null>(null);
  const [declineReason, setDeclineReason] = React.useState(DECLINE_REASONS[0]);
  const [openMenuId, setOpenMenuId] = React.useState<string | null>(null);
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);
  const [callNotification, setCallNotification] = React.useState<
    "join-window" | "started" | null
  >(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 4000);
  };

  const handleAcceptRequest = (req: CallRequest) => {
    const nextUpcoming: UpcomingCall[] = [
      {
        id: createDemoId("up"),
        fanName: req.fanName,
        dateBadgeDay: "THU",
        dateBadgeNumber: "8",
        timeRangeLabel: req.scheduledTimeLabel,
        callType: req.callType,
        durationMinutes: req.durationMinutes,
        priceInr: req.priceInr,
        startsInLabel: "Confirmed",
        status: "scheduled",
      },
      ...upcoming,
    ];
    saveDemoBookings({
      requests: requests.filter((request) => request.id !== req.id),
      upcoming: nextUpcoming,
    });
    if (selectedRequest?.id === req.id) setSelectedRequest(null);
    showToast(`${req.fanName}'s call request accepted`);
  };

  const handleConfirmDecline = () => {
    if (!decliningRequest) return;
    const target = decliningRequest;
    saveDemoBookings({
      requests: requests.filter((request) => request.id !== target.id),
      upcoming,
    });
    if (selectedRequest?.id === target.id) setSelectedRequest(null);
    setDecliningRequest(null);
    showToast(
      `Request declined · ₹${target.priceInr.toLocaleString("en-IN")} refunded to ${target.fanName.split(" ")[0]}`
    );
  };

  const handleCancelUpcoming = (call: UpcomingCall) => {
    saveDemoBookings({
      requests,
      upcoming: upcoming.filter((item) => item.id !== call.id),
    });
    setOpenMenuId(null);
    showToast(`Call with ${call.fanName} cancelled`);
  };

  const nextCall = upcoming[0] ?? null;

  return (
    <DashboardShell>
      <div className="flex flex-col gap-8 pb-12">
        {/* Header (3:3929) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-[24px] font-semibold leading-normal text-[#18171d]">
              Bookings
            </h1>
            <p className="text-[14px] font-normal leading-normal text-[#5f5f69]">
              Manage 1:1 call requests from fans and brands, and your upcoming
              calls.
            </p>
          </div>

          <Link
            href={ROUTES.dashboard.availability}
            className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#e2e0e6] bg-white px-[18px] py-[11px] text-[14px] font-semibold text-[#18171d] transition-colors hover:bg-[#f5f6f9]"
          >
            <Calendar className="size-4 text-[#18171d]" />
            <span>Manage availability &amp; Pricing</span>
          </Link>
        </div>

        {/* KPI Metric Cards + Divider (3:9656) */}
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
            <MetricCard
              label="Total live streams"
              value="1,000"
              trend="+12"
            />
            <MetricCard label="Total video calls" value="1,000" trend="+12" />
            <MetricCard label="Total audio calls" value="1,000" trend="+12" />
            <MetricCard label="Total bookings" value="1,000" trend="+12" />
          </div>
          <div className="h-px w-full bg-[#e2e0e6]" />
        </div>

        {/* Main 2-column Body (3:3936) */}
        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1fr_340px]">
          {/* Left Column (3:3937) */}
          <div className="flex min-w-0 flex-col gap-6">
            {/* Past calls link row */}
            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => showToast("No past calls yet")}
                className="inline-flex items-center gap-1 text-[14px] font-medium text-[#353241] hover:text-[#18171d]"
              >
                <span>Past calls</span>
                <ChevronRight className="size-3.5 text-[#353241]" />
              </button>
            </div>

            {/* NEEDS YOUR RESPONSE (3:3943) */}
            <section className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.6px] text-[#5f5f69]">
                  NEEDS YOUR RESPONSE
                </h2>
                <span className="inline-flex items-center justify-center rounded-full bg-[#f5f6f9] px-[7px] py-[2px] text-[11px] font-semibold text-[#18171d]">
                  {requests.length}
                </span>
                <div className="flex-1" />
                <p className="text-[12px] font-normal text-[#8a8a96]">
                  Unanswered requests expire after 48h, or 2h before the call
                </p>
              </div>

              {requests.length === 0 ? (
                <div className="rounded-[14px] border border-[#e2e0e6] bg-white p-6 text-center text-[14px] text-[#5f5f69]">
                  All caught up! No pending call requests.
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {requests.map((req) => (
                    <div
                      key={req.id}
                      className="flex flex-col gap-3.5 rounded-[14px] border border-[#e2e0e6] bg-white p-5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3.5">
                        <div className="flex min-w-0 flex-1 items-start gap-2.5">
                          <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#e5deeb] text-[10px] font-semibold text-[#613584]">
                            {req.fanName
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </div>
                          <div className="flex min-w-0 flex-col gap-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[15px] font-semibold leading-normal text-[#18171d]">
                                {req.fanName}
                              </span>
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#353241]">
                                {req.callType === "video" ? (
                                  <Video className="size-3 text-[#353241]" />
                                ) : (
                                  <Phone className="size-3 text-[#353241]" />
                                )}
                                {req.callType === "video" ? "Video" : "Voice"} ·{" "}
                                {req.durationMinutes} min
                              </span>
                            </div>
                            <p className="text-[13px] font-normal text-[#5f5f69]">
                              {req.fanHandle} ·{" "}
                              {req.isFirstTimeBooking
                                ? "First-time booking"
                                : `Booked ${req.previousBookingsCount} calls before`}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 flex-col items-end gap-1.5">
                          <p className="text-[15px] font-semibold leading-normal text-[#18171d]">
                            ₹{req.priceInr.toLocaleString("en-IN")}
                          </p>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff4e5] px-2.5 py-1 text-[11px] font-medium text-[#b06810]">
                            <Clock className="size-[11px] text-[#b06810]" />
                            Respond in {req.respondWithinHours}h
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col items-start gap-2">
                        <div className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#353241]">
                          <Calendar className="size-3.5 text-[#353241]" />
                          <span>
                            {req.scheduledDateLabel} · {req.scheduledTimeLabel}
                          </span>
                        </div>
                        {req.conflictNote ? (
                          <div className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#f5f6f9] px-2 py-1 text-[11px] font-medium text-[#353241]">
                            <Clock className="size-[11px] text-[#353241]" />
                            <span>{req.conflictNote}</span>
                          </div>
                        ) : null}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setSelectedRequest(req)}
                          className="inline-flex items-center gap-1 text-[13px] font-medium text-[#353241] hover:text-[#18171d]"
                        >
                          <span>View details</span>
                          <ChevronRight className="size-3 text-[#353241]" />
                        </button>
                        <div className="flex-1" />
                        <button
                          type="button"
                          onClick={() => setDecliningRequest(req)}
                          className="inline-flex items-center justify-center rounded-[10px] border border-[#e2e0e6] bg-white px-[14px] py-[8px] text-[13px] font-semibold text-[#18171d] transition-colors hover:bg-[#f5f6f9]"
                        >
                          Decline
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAcceptRequest(req)}
                          className="inline-flex items-center justify-center rounded-[10px] bg-[#18171d] px-[14px] py-[8px] text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
                        >
                          Accept
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* UPCOMING (3:4013) */}
            <section className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.6px] text-[#5f5f69]">
                  UPCOMING
                </h2>
                <span className="inline-flex items-center justify-center rounded-full bg-[#f5f6f9] px-[7px] py-[2px] text-[11px] font-semibold text-[#18171d]">
                  {upcoming.length}
                </span>
              </div>

              <div className="divide-y divide-[#e2e0e6] rounded-[14px] border border-[#e2e0e6] bg-white">
                {upcoming.map((call, idx) => {
                  const isToday = call.dateBadgeDay.toUpperCase() === "TODAY";
                  return (
                    <div
                      key={call.id}
                      className="relative flex flex-wrap items-center gap-4 px-5 py-4"
                    >
                      <div
                        className={cn(
                          "flex w-[54px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-[10px] py-2 font-semibold",
                          isToday ? "bg-[#18171d]" : "bg-[#f5f6f9]"
                        )}
                      >
                        <span
                          className={cn(
                            "text-[10px] uppercase tracking-[0.5px]",
                            isToday ? "text-[#c8c7d0]" : "text-[#8a8a96]"
                          )}
                        >
                          {call.dateBadgeDay}
                        </span>
                        <span
                          className={cn(
                            "text-[18px] leading-tight",
                            isToday ? "text-white" : "text-[#18171d]"
                          )}
                        >
                          {call.dateBadgeNumber}
                        </span>
                      </div>

                      <div className="flex min-w-0 flex-1 items-start gap-2.5">
                        <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#e5deeb] text-[10px] font-semibold text-[#613584]">
                          {call.fanName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col gap-1">
                          <p className="truncate text-[14px] font-semibold text-[#18171d]">
                            {call.fanName}
                          </p>
                          <div className="flex items-center gap-1.5 text-[13px] font-normal text-[#5f5f69]">
                            {call.callType === "video" ? (
                              <Video className="size-[13px] shrink-0 text-[#5f5f69]" />
                            ) : (
                              <Phone className="size-[13px] shrink-0 text-[#5f5f69]" />
                            )}
                            <span className="truncate">
                              {call.timeRangeLabel} ·{" "}
                              {call.callType === "video" ? "Video" : "Voice"} ·{" "}
                              {call.durationMinutes} min · ₹
                              {call.priceInr.toLocaleString("en-IN")}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        {call.status === "live" ||
                        call.status === "join_window_open" ? (
                          <button
                            type="button"
                            onClick={() =>
                              setCallNotification(
                                call.status === "live"
                                  ? "started"
                                  : "join-window"
                              )
                            }
                            className="inline-flex items-center justify-center rounded-[10px] bg-[#18171d] px-[14px] py-[8px] text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
                          >
                            {call.status === "live" ? "Join now" : "Join call"}
                          </button>
                        ) : idx === 0 && isToday ? (
                          <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1.5 text-[12px] font-medium text-[#353241]">
                            <Clock className="size-3 text-[#353241]" />
                            <span>{call.startsInLabel}</span>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              showToast(`Viewing details for ${call.fanName}`)
                            }
                            className="inline-flex items-center justify-center rounded-[10px] border border-[#e2e0e6] bg-white px-[14px] py-[8px] text-[13px] font-semibold text-[#18171d] transition-colors hover:bg-[#f5f6f9]"
                          >
                            Details
                          </button>
                        )}

                        <div className="relative">
                          <button
                            type="button"
                            onClick={() =>
                              setOpenMenuId((prev) =>
                                prev === call.id ? null : call.id
                              )
                            }
                            aria-label="More options"
                            className="flex size-[34px] items-center justify-center rounded-[8px] text-[#353241] hover:bg-[#f5f6f9]"
                          >
                            <MoreHorizontal className="size-4" />
                          </button>

                          {openMenuId === call.id ? (
                            <div className="absolute right-0 top-10 z-20 w-[200px] rounded-[10px] border border-[#e2e0e6] bg-white p-1.5 shadow-[0px_4px_12px_#00000014]">
                              <button
                                type="button"
                                onClick={() => handleCancelUpcoming(call)}
                                className="flex w-full items-center rounded-[6px] px-3 py-2 text-left text-[13px] font-medium text-[#db332e] hover:bg-[#f5f6f9]"
                              >
                                Cancel call
                              </button>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right Column (3:4070) */}
          <aside className="flex w-full flex-col gap-4">
            {/* Next Call Card (3:4071) */}
            {nextCall ? (
              <div className="flex flex-col gap-3.5 rounded-[14px] bg-[#18171d] p-5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#2e2d34] px-2.5 py-1 text-[11px] font-medium text-[#c8c7d0]">
                    Next call
                  </span>
                  <div className="flex-1" />
                  <span className="text-[12px] font-medium text-[#c8c7d0]">
                    in 2h 15m
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#2e2d34] text-[15px] font-semibold text-white">
                    {nextCall.fanName[0]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15px] font-semibold text-white">
                      {nextCall.fanName}
                    </p>
                    <p className="truncate text-[12px] font-normal text-[#c8c7d0]">
                      Today · {nextCall.timeRangeLabel.split(" – ")[0]} ·{" "}
                      {nextCall.callType === "video" ? "Video" : "Voice"} ·{" "}
                      {nextCall.durationMinutes} min
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setCallNotification("join-window")}
                  className="w-full rounded-[10px] bg-[#2e2d34] px-3.5 py-2 text-[13px] font-semibold text-[#c8c7d0] transition-colors hover:bg-[#3a3942]"
                >
                  Opens at 3:50 PM
                </button>

                <p className="text-[11px] font-normal text-[#8a8a96]">
                  You can join 10 minutes before the call.
                </p>
              </div>
            ) : null}

            {/* AI Banner (3:4086) */}
            <div className="flex items-center gap-3 rounded-[12px] border border-[#e2e0e6] bg-white px-4 py-3">
              <Sparkles className="size-4 shrink-0 text-[#18171d]" />
              <p className="min-w-0 flex-1 text-[13px] font-medium leading-normal text-[#18171d]">
                Your AI agent spoke with 2 brands — Zomato and Lenskart
              </p>
              <button
                type="button"
                onClick={() => showToast("Opening AI brand summaries")}
                className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[13px] font-semibold text-[#18171d] hover:underline"
              >
                <span>View all</span>
                <ChevronRight className="size-3 text-[#18171d]" />
              </button>
            </div>
          </aside>
        </div>
      </div>

      {/* C23 — Fan Request Details Side Panel (500px) */}
      {selectedRequest ? (
        <div className="fixed inset-0 z-40 flex justify-end">
          <div
            onClick={() => setSelectedRequest(null)}
            aria-hidden="true"
            className="fixed inset-0 bg-black/25 backdrop-blur-[1px]"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Fan request details"
            className="relative z-10 flex h-full w-full max-w-[500px] flex-col justify-between bg-white p-6 shadow-[var(--shadow-modal-lg)]"
          >
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-[#e2e0e6] pb-4">
                <h2 className="text-[18px] font-semibold text-[#18171d]">
                  Request details
                </h2>
                <button
                  type="button"
                  onClick={() => setSelectedRequest(null)}
                  aria-label="Close panel"
                  className="rounded-[8px] p-1 text-[#5f5f69] hover:bg-[#f5f6f9]"
                >
                  <X className="size-5" />
                </button>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-12 items-center justify-center rounded-full bg-[#e5deeb] text-[15px] font-semibold text-[#613584]">
                  {selectedRequest.fanName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="text-[16px] font-semibold text-[#18171d]">
                    {selectedRequest.fanName}
                  </p>
                  <p className="text-[13px] text-[#5f5f69]">
                    {selectedRequest.fanHandle}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 rounded-[14px] border border-[#e2e0e6] p-4 text-[13px]">
                <div className="flex items-center gap-2.5 text-[#18171d]">
                  <Calendar className="size-4 text-[#5f5f69]" />
                  <span>
                    {selectedRequest.scheduledDateLabel} ·{" "}
                    {selectedRequest.scheduledTimeLabel}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-[#18171d]">
                  <Video className="size-4 text-[#5f5f69]" />
                  <span>
                    {selectedRequest.callType === "video"
                      ? "Video call"
                      : "Voice call"}{" "}
                    · {selectedRequest.durationMinutes} min
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-[#18171d]">
                  <Wallet className="size-4 text-[#5f5f69]" />
                  <span>
                    ₹{selectedRequest.priceInr.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-[#5f5f69]">
                  <Clock className="size-4 text-[#5f5f69]" />
                  <span>Respond in {selectedRequest.respondWithinHours}h</span>
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.6px] text-[#5f5f69]">
                  Message from {selectedRequest.fanName.split(" ")[0]}
                </p>
                <p className="mt-2 rounded-[10px] bg-[#f5f6f9] p-4 text-[14px] leading-6 text-[#353241]">
                  {selectedRequest.fanNote}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-[#e2e0e6] pt-4">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setDecliningRequest(selectedRequest)}
                className="flex-1 rounded-[10px]"
              >
                Decline
              </Button>
              <Button
                type="button"
                onClick={() => handleAcceptRequest(selectedRequest)}
                className="flex-1 rounded-[10px] bg-[#18171d] text-white"
              >
                Accept
              </Button>
            </div>
          </aside>
        </div>
      ) : null}

      {/* C36 — Decline Request Modal (560px) */}
      {decliningRequest ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div
            onClick={() => setDecliningRequest(null)}
            aria-hidden="true"
            className="fixed inset-0 bg-black/30 backdrop-blur-[2px]"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Decline request"
            className="relative z-10 flex w-full max-w-[560px] flex-col gap-6 rounded-[20px] bg-white p-8 shadow-[var(--shadow-modal-lg)]"
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-[20px] font-semibold text-[#18171d]">
                  Decline {decliningRequest.fanName.split(" ")[0]}&apos;s
                  request?
                </h2>
                <p className="mt-1 text-[14px] text-[#5f5f69]">
                  They will receive a full refund of ₹
                  {decliningRequest.priceInr.toLocaleString("en-IN")}.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDecliningRequest(null)}
                aria-label="Close modal"
                className="rounded-[8px] p-1 text-[#5f5f69] hover:bg-[#f5f6f9]"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.6px] text-[#5f5f69]">
                Select a reason
              </p>
              {DECLINE_REASONS.map((reason) => (
                <button
                  key={reason}
                  type="button"
                  onClick={() => setDeclineReason(reason)}
                  className={cn(
                    "flex items-center justify-between rounded-[10px] border px-4 py-3 text-left text-[14px] transition-colors",
                    declineReason === reason
                      ? "border-[#18171d] bg-[#f5f6f9] font-medium text-[#18171d]"
                      : "border-[#e2e0e6] text-[#5f5f69] hover:bg-[#fafaf8]"
                  )}
                >
                  <span>{reason}</span>
                  {declineReason === reason ? (
                    <Check className="size-4 text-[#18171d]" />
                  ) : null}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setDecliningRequest(null)}
                className="flex-1 rounded-[10px]"
              >
                Keep request
              </Button>
              <Button
                type="button"
                onClick={handleConfirmDecline}
                className="flex-1 rounded-[10px] bg-[#18171d] text-white"
              >
                Decline &amp; Refund
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {/* C51 / C51b — Global Upcoming Call Notifications */}
      {callNotification ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
          <button
            type="button"
            aria-label="Dismiss call notification"
            onClick={() => setCallNotification(null)}
            className="fixed inset-0 bg-black/20 backdrop-blur-[2px]"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={
              callNotification === "started"
                ? "Call has started"
                : "Upcoming call"
            }
            className="relative z-10 w-full max-w-[440px] rounded-[16px] bg-white p-6 shadow-[var(--shadow-modal-lg)]"
          >
            <div className="flex items-start gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#e5deeb] text-[#613584]">
                {callNotification === "started" ? (
                  <Video className="size-5" />
                ) : (
                  <Bell className="size-5" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.6px] text-[#5f5f69]">
                  {callNotification === "started"
                    ? "CALL STARTED"
                    : "UPCOMING CALL"}
                </p>
                <h2 className="mt-1 text-[18px] font-semibold text-[#18171d]">
                  {callNotification === "started"
                    ? "Your call is ready"
                    : "Your call starts in 10 minutes"}
                </h2>
                <p className="mt-1 text-[14px] text-[#5f5f69]">
                  {callNotification === "started"
                    ? "Join now to start the call."
                    : "Get ready and join the call when you're ready."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCallNotification(null)}
                aria-label="Close notification"
                className="rounded-[8px] p-1 text-[#5f5f69] hover:bg-[#f5f6f9]"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="mt-5 flex justify-end gap-3">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setCallNotification(null)}
                className="rounded-[10px]"
              >
                Remind me later
              </Button>
              <Button
                type="button"
                onClick={() => {
                  setCallNotification(null);
                  showToast("Opening call...");
                }}
                className="rounded-[10px] bg-[#18171d] text-white"
              >
                {callNotification === "started" ? "Join now" : "Join call"}
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {/* C32 — Toast */}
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

function MetricCard({
  label,
  value,
  trend,
}: {
  label: string;
  value: string;
  trend: string;
}) {
  return (
    <div className="flex flex-col gap-5 rounded-[7px] border border-[#ededed] bg-white px-[10px] pb-6 pt-[10px]">
      <div className="flex h-16 items-start gap-[6px] rounded-[4px] bg-[#f5f5f5] p-[6px]">
        <span className="inline-flex shrink-0 items-center rounded-[4px] bg-[#e5deeb] p-[2px]">
          <Radio className="size-[15px] text-[#613584]" />
        </span>
        <div className="flex min-w-0 flex-col gap-[3px]">
          <p className="truncate text-[15px] font-normal leading-[1.4] text-[#757575]">
            {label}
          </p>
          <p className="text-[18px] font-semibold leading-[1.4] text-black">
            {value}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-1">
        <TrendingUp className="size-[17px] text-[#339933]" />
        <p className="text-[16px] font-normal leading-[1.4]">
          <span className="font-medium text-[#339933]">{trend}</span>{" "}
          <span className="text-[#929292]">from last week</span>
        </p>
      </div>
    </div>
  );
}
