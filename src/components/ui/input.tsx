import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, hasError, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        aria-invalid={hasError || undefined}
        className={cn(
          "flex h-14 w-full rounded-[var(--radius-sm)] bg-[var(--surface-raised)] px-4 text-base font-normal leading-6 text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-colors focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          hasError
            ? "border-[1.5px] border-[var(--border-error)] text-[#17171c]"
            : "border border-[var(--border-default)] focus-visible:border-[var(--neutral-900)]",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
