import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-xs rounded-[4px] border px-sm py-xs font-sans text-[11px] font-bold uppercase tracking-[0.05em]",
  {
    variants: {
      variant: {
        success:
          "border-success/30 bg-success/10 text-success",
        warning:
          "border-warning-border bg-warning-subtle text-warning-foreground",
        error:
          "border-error/30 bg-error/10 text-error",
        info:
          "border-primary/30 bg-teal-pale text-primary",
        trust:
          "border-trust/30 bg-trust/10 text-trust",
        outline:
          "border-border bg-transparent text-foreground-secondary",
        secondary:
          "border-secondary/20 bg-secondary/10 text-secondary",
        staging:
          "border-staging-border bg-staging-subtle text-staging-foreground",
      },
    },
    defaultVariants: {
      variant: "info",
    },
  },
);

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean;
}

export function Badge({
  className,
  variant,
  dot = false,
  children,
  ...props
}: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, className }))} {...props}>
      {dot && (
        <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      )}
      {children}
    </span>
  );
}

export { badgeVariants };
