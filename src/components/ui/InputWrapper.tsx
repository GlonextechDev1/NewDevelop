import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface InputWrapperProps {
  label?: string;
  htmlFor?: string;
  helperText?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
}

export default function InputWrapper({
  label,
  htmlFor,
  helperText,
  error,
  disabled,
  className,
  children,
}: InputWrapperProps) {
  return (
    <div className={cn("flex flex-col gap-xs", disabled && "opacity-50", className)}>
      {label && (
        <label
          htmlFor={htmlFor}
          className="text-sm font-medium text-foreground"
        >
          {label}
        </label>
      )}
      {children}
      {error ? (
        <p className="text-xs text-error" role="alert">
          {error}
        </p>
      ) : helperText ? (
        <p className="text-xs text-muted-foreground">{helperText}</p>
      ) : null}
    </div>
  );
}
