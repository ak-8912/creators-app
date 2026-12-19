import * as React from "react";
import { cn } from "@/lib/utils";

interface AuthShellProps {
  children: React.ReactNode;
  blurIntensity?: "light" | "heavy";
  cardVariant?: "auth" | "profile";
  className?: string;
}

/**
 * Centered authentication and onboarding layout matching Figma frames 3a–3f.
 * Preserves 560px (24px radius) for auth cards and 440px (16px radius) for profile completion.
 */
export function AuthShell({
  children,
  blurIntensity = "heavy",
  cardVariant = "auth",
  className,
}: AuthShellProps) {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center bg-[var(--surface-raised)] px-4 py-8">
      <div
        aria-hidden="true"
        className={cn(
          "fixed inset-0",
          blurIntensity === "light"
            ? "bg-[var(--backdrop-auth-light)] backdrop-blur-[2px]"
            : "bg-[var(--backdrop-auth-heavy)] backdrop-blur-[9.3px]"
        )}
      />
      <main
        className={cn(
          "relative z-10 w-full border border-[var(--border-default)] bg-[var(--surface-raised)] overflow-hidden",
          cardVariant === "auth"
            ? "max-w-[560px] rounded-[var(--radius-2xl)] shadow-[var(--shadow-elevation-md)]"
            : "max-w-[440px] rounded-[var(--radius-lg)] shadow-[var(--shadow-card-sm)]",
          className
        )}
      >
        {children}
      </main>
    </div>
  );
}
