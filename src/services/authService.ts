import { z } from "zod";

import type {
  ForgotPasswordValues,
  LoginValues,
  RegisterValues,
} from "@/lib/schemas/auth";

/* ═══════════════════════════════════════════════════════════════════════════
   PD-336 — Auth service stubs.
   Mocked implementations that mirror the future API contract.
   Replace the body of each function with a real HTTP/SDK call once the
   backend is ready — the signatures and return types stay the same.
   ═══════════════════════════════════════════════════════════════════════════ */

const STUB_DELAY_MS = 1200;
const sleep = (ms = STUB_DELAY_MS) =>
  new Promise<void>((r) => setTimeout(r, ms));

/* ── Shared types ────────────────────────────────────────────────────────── */

export const AuthUserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  firstName: z.string(),
  lastName: z.string(),
  /** Profile photo — absolute URL or app-relative path (e.g. `/images/profile/...`). */
  imageUrl: z.string().min(1).optional(),
});

export type AuthUser = z.infer<typeof AuthUserSchema>;

export const AuthTokensSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
  expiresIn: z.number(),
});

export type AuthTokens = z.infer<typeof AuthTokensSchema>;

/* ── Login ───────────────────────────────────────────────────────────────── */

export const LoginResponseSchema = z.object({
  user: AuthUserSchema,
  tokens: AuthTokensSchema,
});

export type LoginResponse = z.infer<typeof LoginResponseSchema>;

/** Stub demo account (trimmed / case-normalized before compare). */
const DEMO_EMAIL = "test@nexus.health";
const DEMO_PASSWORD = "Test1234";

/**
 * Authenticate a user with email + password.
 * Stub: resolves with mock data for the demo account, rejects otherwise.
 */
export async function login(data: LoginValues): Promise<LoginResponse> {
  await sleep();

  const email = data.email.trim().toLowerCase();
  const password = data.password.trim();

  if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
    return LoginResponseSchema.parse({
      user: {
        id: "usr_stub_001",
        email: data.email,
        firstName: "Test",
        lastName: "User",
        imageUrl: "/images/profile/user-default.jpg",
      },
      tokens: {
        accessToken: "stub_access_token",
        refreshToken: "stub_refresh_token",
        expiresIn: 3600,
      },
    });
  }

  throw new AuthServiceError("Invalid credentials. Please check your email and password.");
}

/* ── Register ────────────────────────────────────────────────────────────── */

export const RegisterResponseSchema = z.object({
  user: AuthUserSchema,
  tokens: AuthTokensSchema,
});

export type RegisterResponse = z.infer<typeof RegisterResponseSchema>;

/**
 * Create a new user account.
 * Stub: rejects for `taken@nexus.health`, resolves for all others.
 */
export async function register(
  data: RegisterValues,
): Promise<RegisterResponse> {
  await sleep();

  if (data.email.toLowerCase() === "taken@nexus.health") {
    throw new AuthServiceError("An account with this email already exists.");
  }

  return RegisterResponseSchema.parse({
    user: {
      id: "usr_stub_002",
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      imageUrl: "/images/profile/user-default.jpg",
    },
    tokens: {
      accessToken: "stub_access_token",
      refreshToken: "stub_refresh_token",
      expiresIn: 3600,
    },
  });
}

/* ── Forgot Password ─────────────────────────────────────────────────────── */

export const ForgotPasswordResponseSchema = z.object({
  message: z.string(),
  email: z.string().email(),
});

export type ForgotPasswordResponse = z.infer<
  typeof ForgotPasswordResponseSchema
>;

/**
 * Request a password-reset email.
 * Stub: rejects for `fail@nexus.health`, resolves for all others.
 */
export async function forgotPassword(
  data: ForgotPasswordValues,
): Promise<ForgotPasswordResponse> {
  await sleep();

  if (data.email.toLowerCase() === "fail@nexus.health") {
    throw new AuthServiceError(
      "Unable to process your request. Please try again later.",
    );
  }

  return ForgotPasswordResponseSchema.parse({
    message: "If an account exists with that email, a reset link has been sent.",
    email: data.email,
  });
}

/* ── Logout ──────────────────────────────────────────────────────────────── */

export const LogoutResponseSchema = z.object({
  success: z.boolean(),
});

export type LogoutResponse = z.infer<typeof LogoutResponseSchema>;

/**
 * End the current session and invalidate tokens.
 * Stub: always succeeds after a short delay.
 */
export async function logout(): Promise<LogoutResponse> {
  await sleep(600);

  return LogoutResponseSchema.parse({ success: true });
}

/* ── Refresh Session ─────────────────────────────────────────────────────── */

export const RefreshSessionResponseSchema = z.object({
  tokens: AuthTokensSchema,
});

export type RefreshSessionResponse = z.infer<
  typeof RefreshSessionResponseSchema
>;

/**
 * Exchange a refresh token for new access + refresh tokens.
 * Stub: resolves for any non-empty token, rejects for empty/expired markers.
 */
export async function refreshSession(
  refreshToken: string,
): Promise<RefreshSessionResponse> {
  await sleep(400);

  if (!refreshToken || refreshToken === "expired") {
    throw new AuthServiceError("Session expired. Please sign in again.");
  }

  return RefreshSessionResponseSchema.parse({
    tokens: {
      accessToken: "stub_access_token_refreshed",
      refreshToken: "stub_refresh_token_refreshed",
      expiresIn: 3600,
    },
  });
}

/* ── Custom error class ──────────────────────────────────────────────────── */

export class AuthServiceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AuthServiceError";
  }
}
