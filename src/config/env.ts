import { z } from "zod";

/**
 * Schema for all NEXT_PUBLIC_* environment variables used by the frontend.
 * Zod validates at import-time so missing or malformed vars surface
 * immediately during development rather than at runtime deep in a component.
 */
const envSchema = z.object({
  // API
  NEXT_PUBLIC_API_BASE_URL: z.string().url(),
  NEXT_PUBLIC_APP_ENV: z.enum(["development", "staging", "production"]),

  // Feature flags
  NEXT_PUBLIC_ENABLE_DEMO_MODULE: z
    .string()
    .transform((v) => v === "true")
    .default("true"),

  // File upload config
  NEXT_PUBLIC_MAX_UPLOAD_SIZE_MB: z.coerce.number().positive().default(10),
  NEXT_PUBLIC_ALLOWED_FILE_TYPES: z
    .string()
    .transform((v) => v.split(",").map((s) => s.trim()))
    .default("pdf,jpg,png,docx"),
});

const parsed = envSchema.safeParse({
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
  NEXT_PUBLIC_APP_ENV: process.env.NEXT_PUBLIC_APP_ENV,
  NEXT_PUBLIC_ENABLE_DEMO_MODULE: process.env.NEXT_PUBLIC_ENABLE_DEMO_MODULE,
  NEXT_PUBLIC_MAX_UPLOAD_SIZE_MB: process.env.NEXT_PUBLIC_MAX_UPLOAD_SIZE_MB,
  NEXT_PUBLIC_ALLOWED_FILE_TYPES: process.env.NEXT_PUBLIC_ALLOWED_FILE_TYPES,
});

if (!parsed.success) {
  console.error(
    "Invalid environment variables:\n",
    parsed.error.flatten().fieldErrors,
  );
  throw new Error("Invalid environment variables — check .env.local");
}

const env = parsed.data;

/**
 * Type-safe, validated environment configuration.
 *
 * Usage:
 * ```ts
 * import { env } from "@/config/env";
 * fetch(`${env.NEXT_PUBLIC_API_BASE_URL}/patients`);
 * ```
 */
export { env };
