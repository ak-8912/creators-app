import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-base font-semibold leading-6 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--neutral-900)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:bg-[var(--surface-disabled)] disabled:text-[var(--text-disabled)]",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--neutral-900)] text-[var(--text-inverse)] hover:bg-[var(--neutral-900)]/90 rounded-[var(--radius-sm)]",
        brand:
          "bg-[var(--brand-primary)] text-[var(--text-inverse)] hover:bg-[var(--brand-primary)]/90 rounded-[var(--radius-sm)]",
        secondary:
          "bg-[var(--action-secondary)] text-[var(--text-primary)] border border-[var(--border-default)] hover:bg-[var(--surface-base)] rounded-[var(--radius-sm)]",
        social:
          "bg-[var(--action-secondary)] text-[var(--text-primary)] border border-[var(--border-default)] hover:bg-[var(--surface-base)] rounded-[var(--radius-md)] gap-[10px]",
        ghost:
          "bg-transparent text-[var(--text-secondary)] hover:bg-[var(--surface-base)] hover:text-[var(--text-primary)] rounded-[var(--radius-sm)]",
        link: "bg-transparent text-[var(--neutral-900)] underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        default: "h-12 px-[var(--space-300)] py-[var(--space-100)]",
        social: "h-auto px-6 py-2",
        sm: "h-9 px-3 text-sm",
        icon: "h-9 w-9 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
