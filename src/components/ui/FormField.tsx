"use client";

import {
  type FieldValues,
  type Path,
  type UseFormReturn,
} from "react-hook-form";

import { Input } from "@/components/ui/Input";
import InputWrapper from "@/components/ui/InputWrapper";
import { PasswordInput } from "@/components/ui/PasswordInput";

interface FormFieldProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  name: Path<T>;
  label: string;
  type?: React.HTMLInputTypeAttribute;
  placeholder?: string;
  helperText?: string;
  className?: string;
}

/**
 * Reusable form field that reads error state from React Hook Form and
 * renders a label, input, and inline error message via InputWrapper.
 *
 * Pair with `useZodForm` for full type-safe, Zod-validated forms:
 * ```tsx
 * <FormField form={form} name="email" label="Email" type="email" />
 * <FormField form={form} name="password" label="Password" type="password" />
 * ```
 */
export default function FormField<T extends FieldValues>({
  form,
  name,
  label,
  type = "text",
  placeholder,
  helperText,
  className,
}: FormFieldProps<T>) {
  const {
    register,
    formState: { errors },
  } = form;

  const error = errors[name];
  const errorMsg = error?.message ? String(error.message) : undefined;
  const fieldId = String(name);

  const InputComp = type === "password" ? PasswordInput : Input;

  return (
    <InputWrapper
      label={label}
      htmlFor={fieldId}
      error={errorMsg}
      helperText={helperText}
      className={className}
    >
      <InputComp
        id={fieldId}
        type={type === "password" ? undefined : type}
        placeholder={placeholder}
        error={!!errorMsg}
        {...register(name)}
      />
    </InputWrapper>
  );
}
