import * as React from "react";
import { Sidebar } from "@/components/layout/sidebar";

interface DashboardShellProps {
  children: React.ReactNode;
}

/**
 * Dashboard shell matching Figma Bookings frames (266px fixed Sidebar + Main area).
 * Collapses Sidebar below lg (1024px) until mobile drawer specs are defined.
 */
export function DashboardShell({ children }: DashboardShellProps) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-[var(--surface-raised)]">
      <div className="hidden h-screen shrink-0 lg:block">
        <Sidebar />
      </div>
      <main className="h-screen min-w-0 flex-1 overflow-y-auto px-6 py-8 lg:px-10">
        <div className="mx-auto max-w-[1180px]">{children}</div>
      </main>
    </div>
  );
}
