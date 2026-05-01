"use client";

import { CheckCircle2, Info, TriangleAlert } from "lucide-react";
import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from "react";

import { cn } from "@/lib/utils";

export type FamilyVaultFieldState = "default" | "success" | "error";

interface FieldChromeProps {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  hint?: string;
  error?: string;
  success?: string;
  children: (props: {
    describedBy?: string;
    invalid?: true;
    inputClassName: string;
  }) => ReactNode;
}

const inputBaseClass =
  "w-full rounded-xl border bg-card px-md py-sm text-sm text-foreground placeholder:text-muted-foreground transition-colors outline-none focus:ring-2 disabled:pointer-events-none disabled:opacity-50";

function getFieldIds(id: string, hint?: string, error?: string, success?: string) {
  const describedBy = error
    ? `${id}-error`
    : success
      ? `${id}-success`
      : hint
        ? `${id}-hint`
        : undefined;

  return {
    describedBy,
    hintId: `${id}-hint`,
    errorId: `${id}-error`,
    successId: `${id}-success`,
  };
}

function FieldChrome({
  id,
  label,
  required,
  optional,
  hint,
  error,
  success,
  children,
}: FieldChromeProps) {
  const { describedBy, hintId, errorId, successId } = getFieldIds(
    id,
    hint,
    error,
    success,
  );
  const inputClassName = cn(
    inputBaseClass,
    error
      ? "border-error/60 focus:border-error focus:ring-error/20"
      : success
        ? "border-trust/60 focus:border-trust focus:ring-trust/20"
        : "border-border/60 focus:border-primary focus:ring-primary/20",
  );

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-xs font-bold text-foreground-secondary">
        {label}{" "}
        {required && <span className="text-error">*</span>}
        {optional && (
          <span className="font-normal text-muted-foreground">(optional)</span>
        )}
      </label>
      {children({
        describedBy,
        invalid: error ? true : undefined,
        inputClassName,
      })}
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="flex items-start gap-1.5 text-[11px] font-medium leading-relaxed text-error"
        >
          <TriangleAlert size={13} aria-hidden="true" className="mt-0.5 shrink-0" />
          {error}
        </p>
      ) : success ? (
        <p
          id={successId}
          className="flex items-start gap-1.5 text-[11px] font-medium leading-relaxed text-trust"
        >
          <CheckCircle2 size={13} aria-hidden="true" className="mt-0.5 shrink-0" />
          {success}
        </p>
      ) : hint ? (
        <p
          id={hintId}
          className="flex items-start gap-1.5 text-[11px] leading-relaxed text-muted-foreground"
        >
          <Info size={13} aria-hidden="true" className="mt-0.5 shrink-0" />
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export interface FamilyVaultTextFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  hint?: string;
  error?: string;
  success?: string;
}

export const FamilyVaultTextField = forwardRef<
  HTMLInputElement,
  FamilyVaultTextFieldProps
>(
  (
    {
      id,
      label,
      required,
      optional,
      hint,
      error,
      success,
      className,
      ...props
    },
    ref,
  ) => (
    <FieldChrome
      id={id}
      label={label}
      required={required}
      optional={optional}
      hint={hint}
      error={error}
      success={success}
    >
      {({ describedBy, invalid, inputClassName }) => (
        <input
          id={id}
          ref={ref}
          aria-describedby={describedBy}
          aria-invalid={invalid}
          className={cn(inputClassName, className)}
          {...props}
        />
      )}
    </FieldChrome>
  ),
);
FamilyVaultTextField.displayName = "FamilyVaultTextField";

export interface FamilyVaultTextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  hint?: string;
  error?: string;
  success?: string;
}

export const FamilyVaultTextarea = forwardRef<
  HTMLTextAreaElement,
  FamilyVaultTextareaProps
>(
  (
    {
      id,
      label,
      required,
      optional,
      hint,
      error,
      success,
      className,
      ...props
    },
    ref,
  ) => (
    <FieldChrome
      id={id}
      label={label}
      required={required}
      optional={optional}
      hint={hint}
      error={error}
      success={success}
    >
      {({ describedBy, invalid, inputClassName }) => (
        <textarea
          id={id}
          ref={ref}
          aria-describedby={describedBy}
          aria-invalid={invalid}
          className={cn(inputClassName, "resize-none", className)}
          {...props}
        />
      )}
    </FieldChrome>
  ),
);
FamilyVaultTextarea.displayName = "FamilyVaultTextarea";
