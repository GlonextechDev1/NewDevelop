"use client";

import { forwardRef,type TextareaHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, disabled, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        disabled={disabled}
        className={cn(
          "w-full rounded-lg border bg-transparent px-tight py-sm text-sm text-foreground outline-none transition-colors",
          "placeholder:text-muted-foreground",
          "focus:border-primary focus:ring-1 focus:ring-primary",
          "disabled:pointer-events-none disabled:opacity-50",
          "min-h-20 resize-y",
          error ? "border-error" : "border-border",
          className,
        )}
        {...props}
      />
    );
  },
);
Textarea.displayName = "Textarea";

export { Textarea };
