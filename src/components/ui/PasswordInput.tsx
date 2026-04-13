"use client";

import { Eye, EyeOff } from "lucide-react";
import { forwardRef, type InputHTMLAttributes, useState } from "react";

import { cn } from "@/lib/utils";

export interface PasswordInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  error?: boolean;
}

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, error, disabled, ...props }, ref) => {
    const [visible, setVisible] = useState(false);
    const Icon = visible ? EyeOff : Eye;

    return (
      <div className="relative">
        <input
          ref={ref}
          type={visible ? "text" : "password"}
          disabled={disabled}
          className={cn(
            "w-full rounded-lg border bg-transparent px-tight py-sm pr-9 text-sm text-foreground outline-none transition-colors",
            "placeholder:text-muted-foreground",
            "focus:border-primary focus:ring-1 focus:ring-primary",
            "disabled:pointer-events-none disabled:opacity-50",
            error ? "border-error" : "border-border",
            className,
          )}
          {...props}
        />
        <button
          type="button"
          tabIndex={-1}
          disabled={disabled}
          onClick={() => setVisible((v) => !v)}
          className="absolute top-1/2 right-tight -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground-secondary disabled:pointer-events-none"
          aria-label={visible ? "Hide password" : "Show password"}
        >
          <Icon className="size-4" />
        </button>
      </div>
    );
  },
);
PasswordInput.displayName = "PasswordInput";

export { PasswordInput };
