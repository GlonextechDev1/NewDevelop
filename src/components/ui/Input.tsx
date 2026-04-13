"use client";

import type { LucideIcon } from "lucide-react";
import { forwardRef,type InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
  error?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, leftIcon: LeftIcon, rightIcon: RightIcon, error, disabled, ...props }, ref) => {
    return (
      <div className="relative">
        {LeftIcon && (
          <LeftIcon
            className="pointer-events-none absolute top-1/2 left-tight size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
        )}
        <input
          ref={ref}
          disabled={disabled}
          className={cn(
            "w-full rounded-lg border bg-transparent px-tight py-sm text-sm text-foreground outline-none transition-colors",
            "placeholder:text-muted-foreground",
            "focus:border-primary focus:ring-1 focus:ring-primary",
            "disabled:pointer-events-none disabled:opacity-50",
            error ? "border-error" : "border-border",
            LeftIcon && "pl-9",
            RightIcon && "pr-9",
            className,
          )}
          {...props}
        />
        {RightIcon && (
          <RightIcon
            className="pointer-events-none absolute top-1/2 right-tight size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
        )}
      </div>
    );
  },
);
Input.displayName = "Input";

export { Input };
