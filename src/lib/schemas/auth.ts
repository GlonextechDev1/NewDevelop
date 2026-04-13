import { z } from "zod";

import { emailField, nameFields, passwordField } from "@/lib/validations";

/* ═══════════════════════════════════════════════════════════════════════════
   PD-316 — Centralized auth form schemas.
   Each schema composes reusable field validators from `@/lib/validations`.
   Pages import the schema + inferred type; no inline z.object() in pages.
   ═══════════════════════════════════════════════════════════════════════════ */

/* ── Login ──────────────────────────────────────────────────────────────── */

export const LoginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z.string().trim().min(1, "Password is required"),
});

export type LoginValues = z.infer<typeof LoginSchema>;

/* ── Register ───────────────────────────────────────────────────────────── */

export const RegisterSchema = z
  .object({
    ...nameFields,
    email: emailField,
    password: passwordField,
    confirmPassword: z.string().min(1, "Please confirm your password"),
    terms: z.literal(true, {
      errorMap: () => ({ message: "You must accept the terms to continue" }),
    }),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterValues = z.infer<typeof RegisterSchema>;

/* ── Forgot Password ────────────────────────────────────────────────────── */

export const ForgotPasswordSchema = z.object({
  email: emailField,
});

export type ForgotPasswordValues = z.infer<typeof ForgotPasswordSchema>;
