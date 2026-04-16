"use client";

import { Search, X } from "lucide-react";
import { forwardRef, type InputHTMLAttributes, useCallback } from "react";

import { cn } from "@/lib/utils";

export interface SearchInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  onClear?: () => void;
}

const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className, value, onClear, disabled, ...props }, ref) => {
    const hasValue = value != null && String(value).length > 0;

    const handleClear = useCallback(() => {
      onClear?.();
    }, [onClear]);

    return (
      <div className="relative min-w-0 flex-1">
        <Search
          className="pointer-events-none absolute top-1/2 left-tight size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <input
          ref={ref}
          type="search"
          value={value}
          disabled={disabled}
          className={cn(
            "w-full rounded-lg border border-border bg-transparent py-sm pl-9 text-sm text-foreground outline-none transition-colors",
            "placeholder:text-muted-foreground",
            "focus:border-primary focus:ring-1 focus:ring-primary",
            "disabled:pointer-events-none disabled:opacity-50",
            hasValue ? "pr-9" : "pr-tight",
            className,
          )}
          {...props}
        />
        {hasValue && (
          <button
            type="button"
            tabIndex={-1}
            disabled={disabled}
            onClick={handleClear}
            className="absolute top-1/2 right-tight -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground-secondary disabled:pointer-events-none"
            aria-label="Clear search"
          >
            <X className="size-4" />
          </button>
        )}
      </div>
    );
  },
);
SearchInput.displayName = "SearchInput";

export { SearchInput };
