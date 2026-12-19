"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Calendar, Handshake } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { ROUTES } from "@/lib/constants/routes";

export default function BookingsIntroPage() {
  const router = useRouter();

  return (
    <DashboardShell>
      <div className="flex flex-col gap-5 pb-12 pt-2">
        {/* Header */}
        <header className="flex flex-col gap-1">
          <h1 className="text-[28px] font-semibold leading-normal text-[#18171d]">
            Bookings
          </h1>
          <p className="text-[14px] font-normal leading-normal text-[#5f5f69]">
            Get booked for 1:1 calls by fans and brands.
          </p>
        </header>

        {/* Intro Hero (3:6455) */}
        <section className="relative flex flex-col items-start gap-10 overflow-hidden rounded-[24px] bg-[#18171d] px-10 py-[52px] lg:flex-row lg:items-center lg:px-[56px]">
          <div className="relative z-10 flex min-w-0 flex-1 flex-col items-start gap-[18px]">
            <p className="text-[12px] font-semibold uppercase tracking-[2px] text-[#aaa8b4]">
              BOOKINGS · 1:1 CALLS
            </p>
            <h2 className="text-[34px] font-semibold leading-[42px] text-white sm:text-[38px] sm:leading-[46px]">
              Get paid for your time,
              <br />
              and let brands come to you
            </h2>
            <p className="max-w-[520px] text-[16px] font-normal leading-[25px] text-[#c8c7d0]">
              Fans book paid video or voice calls with you. Brands book calls to
              talk collabs. You set the hours and prices — and approve every
              request.
            </p>

            <button
              type="button"
              onClick={() => router.push(ROUTES.dashboard.availability)}
              className="inline-flex items-center justify-center gap-2 rounded-[12px] bg-white px-[22px] py-[14px] text-[15px] font-semibold text-[#18171d] transition-opacity hover:opacity-90"
            >
              <span>Set up bookings</span>
              <ArrowUpRight className="size-4 text-[#18171d]" />
            </button>

            <p className="text-[13px] font-normal text-[#9695a0]">
              Takes about 3 minutes. Nothing goes live until you share your
              link.
            </p>
          </div>

          {/* Right visual (3:6465) */}
          <div
            aria-hidden="true"
            className="relative h-[300px] w-full max-w-[360px] shrink-0"
          >
            {/* Concentric rings */}
            <div className="pointer-events-none absolute left-[20px] top-[-60px] size-[420px] rounded-full border border-white/[0.06]" />
            <div className="pointer-events-none absolute left-[80px] top-0 size-[300px] rounded-full border border-white/[0.08]" />
            <div className="pointer-events-none absolute left-[140px] top-[60px] size-[180px] rounded-full border border-white/[0.10]" />

            {/* Floating request preview card */}
            <div className="absolute left-[34px] top-[70px] w-[260px] rotate-3 rounded-[14px] bg-white p-4 shadow-[0px_8px_12px_#00000040]">
              <div className="flex items-center gap-2">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#f5f6f9] text-[9px] font-semibold text-[#353241]">
                  P
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold leading-normal text-[#18171d]">
                    Priya Sharma
                  </p>
                  <p className="truncate text-[11px] font-normal leading-normal text-[#5f5f69]">
                    Video · 30 min · Thu 4:00 PM
                  </p>
                </div>
                <p className="shrink-0 text-[13px] font-semibold text-[#18171d]">
                  ₹1,500
                </p>
              </div>
              <div className="mt-2.5 flex gap-1.5">
                <span className="flex flex-1 items-center justify-center rounded-[10px] border border-[#e2e0e6] bg-white px-[14px] py-[8px] text-[13px] font-semibold text-[#18171d]">
                  Decline
                </span>
                <span className="flex flex-1 items-center justify-center rounded-[10px] bg-[#18171d] px-[14px] py-[8px] text-[13px] font-semibold text-white">
                  Accept
                </span>
              </div>
            </div>

            {/* Brand tag pill */}
            <div className="absolute left-[150px] top-[210px] inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1.5 shadow-[0px_8px_12px_#00000033]">
              <Handshake className="size-3 text-[#18171d]" />
              <span className="whitespace-nowrap text-[11px] font-semibold text-[#18171d]">
                Nike wants a collab call
              </span>
            </div>
          </div>
        </section>

        {/* Get started card (3:6485) */}
        <section className="overflow-hidden rounded-[20px] border border-[#e2e0e6] bg-white">
          <div className="flex flex-wrap items-center gap-2.5 border-b border-[#e2e0e6] px-7 py-[18px]">
            <p className="text-[12px] font-semibold uppercase tracking-[1.6px] text-[#5f5f69]">
              GET STARTED · 2 STEPS + 1 OPTIONAL
            </p>
            <div className="flex-1" />
            <div className="flex items-center gap-1">
              <span className="h-1 w-7 rounded-[2px] bg-[#e2e0e6]" />
              <span className="h-1 w-7 rounded-[2px] bg-[#e2e0e6]" />
            </div>
            <p className="text-[12px] font-medium text-[#5f5f69]">0 of 2 done</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Step 1 */}
            <div className="flex flex-col items-start gap-2.5 border-b border-[#e2e0e6] px-7 pb-7 pt-6 md:border-b-0 md:border-r">
              <span className="flex size-[30px] items-center justify-center rounded-[8px] bg-[#f5f6f9] text-[13px] font-semibold text-[#353241]">
                1
              </span>
              <h3 className="text-[17px] font-semibold text-[#18171d]">
                Set your hours &amp; prices
              </h3>
              <p className="text-[14px] leading-[21px] text-[#5f5f69]">
                Pick when people can book you and what each call costs — all on
                one page.
              </p>
              <button
                type="button"
                onClick={() => router.push(ROUTES.dashboard.availability)}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#18171d] px-[14px] py-[8px] text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
              >
                <Calendar className="size-3.5 text-white" />
                <span>Set hours &amp; prices</span>
              </button>
            </div>

            {/* Step 2 (optional) */}
            <div className="flex flex-col items-start gap-2.5 px-7 pb-7 pt-6">
              <span className="flex size-[30px] items-center justify-center rounded-[8px] bg-[#f5f6f9] text-[13px] font-semibold text-[#353241]">
                2
              </span>
              <div className="flex items-center gap-2">
                <h3 className="text-[17px] font-semibold text-[#18171d]">
                  Let AI take brand calls
                </h3>
                <span className="inline-flex items-center rounded-full bg-[#f5f6f9] px-2.5 py-1 text-[11px] font-medium text-[#353241]">
                  Optional
                </span>
              </div>
              <p className="text-[14px] leading-[21px] text-[#5f5f69]">
                Your AI agent talks in your voice, finds out budget and
                timeline, and sends you a summary.
              </p>
            </div>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
