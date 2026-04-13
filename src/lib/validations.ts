import { z } from "zod";

/**
 * Shared, composable Zod field schemas for healthcare-oriented forms.
 * Import individual fields and combine them into page-specific schemas:
 *
 * ```ts
 * const SignUpSchema = z.object({
 *   ...nameFields,
 *   email: emailField,
 *   password: passwordField,
 * });
 * ```
 */

export const emailField = z
  .string()
  .min(1, "Email is required")
  .email("Please enter a valid email address");

export const passwordField = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/[0-9]/, "Password must contain at least one number");

export const nameFields = {
  firstName: z
    .string()
    .min(1, "First name is required")
    .max(50, "First name is too long"),
  lastName: z
    .string()
    .min(1, "Last name is required")
    .max(50, "Last name is too long"),
};

export const phoneField = z
  .string()
  .min(1, "Phone number is required")
  .regex(/^\+?[\d\s()-]{7,15}$/, "Please enter a valid phone number");

export const dateOfBirthField = z
  .string()
  .min(1, "Date of birth is required")
  .refine((val) => !isNaN(Date.parse(val)), "Please enter a valid date");

export const confirmPasswordFields = (passwordKey = "password" as const) =>
  z
    .object({})
    .passthrough()
    .refine(
      (data) => {
        const rec = data as Record<string, unknown>;
        return rec[passwordKey] === rec.confirmPassword;
      },
      { message: "Passwords do not match", path: ["confirmPassword"] },
    );
