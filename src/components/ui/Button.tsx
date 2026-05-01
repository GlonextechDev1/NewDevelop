"use client";

import { Slot } from "@radix-ui/react-slot";
import { cva,type VariantProps } from "class-variance-authority";
import type { LucideIcon } from "lucide-react";
import { type ButtonHTMLAttributes, forwardRef } from "react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-sm font-semibold transition-all outline-none focus-visible:outline-primary focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
  {
    variants: {
      variant: {
        primary:
          "rounded-pill bg-gradient-to-r from-primary to-accent text-white shadow-sm hover:scale-[1.02] hover:shadow-primary-cta motion-reduce:hover:scale-100",
        secondary:
          "rounded-pill border border-transparent bg-transparent text-primary underline-offset-4 hover:underline hover:border-border/0",
        ghost:
          "bg-transparent text-foreground-secondary hover:bg-teal-pale hover:text-secondary rounded-lg",
        outline:
          "rounded-pill border border-border bg-transparent text-foreground-secondary hover:border-primary/35 hover:bg-teal-pale/80 hover:text-primary",
        danger:
          "rounded-pill bg-error text-white hover:bg-error/90 hover:scale-[1.01] motion-reduce:hover:scale-100",
      },
      size: {
        sm: "h-8 px-tight py-xs text-xs",
        md: "h-10 px-lg py-sm text-sm",
        lg: "h-12 px-xl py-md text-base",
        icon: "h-9 w-9 rounded-lg p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

function Spinner({ className }: { className?: string }) {
  return (
    <svg
      className={cn("animate-spin", className)}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      loading = false,
      leftIcon: LeftIcon,
      rightIcon: RightIcon,
      asChild = false,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const isIcon = size === "icon";
    const iconSize = isIcon ? 18 : size === "sm" ? 14 : size === "lg" ? 18 : 16;

    const sharedProps = {
      ref,
      className: cn(buttonVariants({ variant, size, className })),
      disabled: disabled || loading,
      "aria-busy": loading || undefined,
      "aria-disabled": (disabled || loading) || undefined,
      ...props,
    };

    if (asChild) {
      return <Slot {...sharedProps}>{children}</Slot>;
    }

    return (
      <button {...sharedProps}>
        {loading ? (
          <Spinner className={isIcon ? "size-[18px]" : "size-4"} />
        ) : (
          LeftIcon && <LeftIcon size={iconSize} />
        )}
        {!isIcon && children}
        {!loading && RightIcon && <RightIcon size={iconSize} />}
      </button>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
