"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AuthFlowModal } from "@/components/auth/auth-flow-modal";
import { ROUTES } from "@/lib/constants/routes";
import {
  getAccountFromSnapshot,
  getDemoBackendSnapshot,
  subscribeDemoBackend,
} from "@/lib/repositories/mock-creator-repository";

export default function LandingPage() {
  const router = useRouter();
  const backendSnapshot = React.useSyncExternalStore(
    subscribeDemoBackend,
    getDemoBackendSnapshot,
    () => null,
  );
  const activeAccount = getAccountFromSnapshot(backendSnapshot);
  const activeAccountId = activeAccount?.id;
  const [authModalOpen, setAuthModalOpen] = React.useState(false);

  React.useEffect(() => {
    if (activeAccountId) router.replace(ROUTES.dashboard.bookings);
  }, [activeAccountId, router]);

  if (activeAccountId) return null;

  return (
    <div className="min-h-screen w-full bg-[var(--surface-raised)] text-[var(--text-primary)]">
      {/* Nav (65px height) */}
      <header className="mx-auto flex h-[65px] max-w-[1440px] items-center justify-between border-b border-[var(--border-subtle)] px-6">
        <div className="flex items-center gap-12">
          <div
            aria-label="Creators.app Logo"
            className="h-6 w-[110px] rounded-[var(--radius-sm)] bg-[var(--surface-disabled)]"
          />
          <nav className="hidden items-center gap-8 text-sm font-medium text-[var(--text-secondary)] md:flex">
            <a href="#features" className="hover:text-[var(--text-primary)]">
              Nav 1
            </a>
            <a href="#creators" className="hover:text-[var(--text-primary)]">
              Nav 2
            </a>
            <a href="#pricing" className="hover:text-[var(--text-primary)]">
              Nav 3
            </a>
            <a href="#faq" className="hover:text-[var(--text-primary)]">
              Nav 4
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => setAuthModalOpen(true)}
            className="text-sm font-medium text-[var(--text-primary)] hover:underline"
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setAuthModalOpen(true)}
            className="inline-flex h-[33px] items-center justify-center rounded-[var(--radius-sm)] bg-[var(--neutral-900)] px-4 text-sm font-semibold text-[var(--text-inverse)] transition-colors hover:bg-[var(--neutral-900)]/90"
          >
            Join as a Creator
          </button>
        </div>
      </header>

      {/* Hero */}
      <main className="mx-auto flex max-w-[1440px] flex-col items-center px-6 pb-20 pt-24 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-tertiary)]">
          PLACEHOLDER EYEBROW TEXT
        </p>

        <h1 className="mt-5 max-w-[760px] text-5xl font-bold leading-[1.15] tracking-tight text-[var(--text-primary)]">
          Lo-Fi Dummy Headline Goes Here
        </h1>

        <p className="mt-5 max-w-[560px] text-base leading-6 text-[var(--text-secondary)]">
          Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until content is finalized.
        </p>

        <div className="mt-8 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setAuthModalOpen(true)}
            className="inline-flex h-[41px] w-[126px] items-center justify-center rounded-[var(--radius-sm)] bg-[var(--neutral-900)] text-sm font-semibold text-[var(--text-inverse)] transition-colors hover:bg-[var(--neutral-900)]/90"
          >
            Get Started
          </button>
          <a
            href="#features"
            className="inline-flex h-[43px] w-[126px] items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--action-secondary)] text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-base)]"
          >
            Learn More
          </a>
        </div>

        <div className="mt-10 flex h-[460px] w-full max-w-[1000px] items-center justify-center rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-[var(--surface-base)]">
          <span className="text-sm font-medium tracking-wide text-[var(--text-tertiary)]">
            IMAGE PLACEHOLDER
          </span>
        </div>
      </main>

      <AuthFlowModal open={authModalOpen} onOpenChange={setAuthModalOpen} />
    </div>
  );
}
