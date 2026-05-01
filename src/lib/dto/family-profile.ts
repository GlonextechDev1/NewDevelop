/**
 * Family Profile DTO — wire contract for `GET /profiles` (list view).
 *
 * Why a separate DTO from `ProfileDto`:
 *   - The list endpoint is a different resource shape from the detail
 *     endpoint. The grid card needs vault-aggregate fields the detail
 *     view doesn't (`status`, `last_activity_date`, `record_count`,
 *     `active_plans`, etc.) and skips fields the detail view owns
 *     (`first_name` / `last_name` split, release-readiness state,
 *     wizard `is_newly_created` flag).
 *   - Pre-composed `name` keeps the list response shallow (no per-row
 *     formatting allocation on the client). The detail endpoint sends
 *     the parts so the hero can format them.
 *   - Any future evolution of the list view (e.g. adding `record_count`
 *     subtypes) lands in this schema without disturbing detail callers.
 *
 * Pairs with:
 *   - `src/lib/api/family-profile.ts`        — boundary parse
 *   - `src/lib/mappers/family-profile.ts`    — DTO -> domain `FamilyProfile`
 *   - `src/lib/api/_mocks/family-profile-fixtures.ts` — canonical mocks
 */
import { z } from "zod";

import { ProfileTypeDtoSchema } from "@/lib/dto/profile";

/* ── Enum DTOs ──────────────────────────────────────────────────────────── */

/**
 * Wire-side `ProfileStatus`. All values are identical strings to the
 * domain (`@/components/family-vault/FamilyProfileCard#ProfileStatus`),
 * so the mapper does not need a translation table — but having the
 * enum here documents the contract for the backend team.
 */
export const ProfileStatusDtoSchema = z.enum([
  "active",
  "attention",
  "stable",
  "new",
  "inactive",
]);
export type ProfileStatusDto = z.infer<typeof ProfileStatusDtoSchema>;

/**
 * Wire-side `IndependenceStatus`. Domain equivalent uses the same
 * kebab-case strings; kept explicit for backend-team contract clarity.
 */
export const IndependenceStatusDtoSchema = z.enum([
  "full-access",
  "shared-access",
  "view-only",
  "independent",
]);
export type IndependenceStatusDto = z.infer<typeof IndependenceStatusDtoSchema>;

/* ── Family Profile DTO ─────────────────────────────────────────────────── */

/**
 * The wire shape of a single row in `GET /profiles`. Notable choices:
 *
 *   - `name` is **pre-composed** by the backend (e.g. "Sophia
 *     Williams"). This keeps the list response shallow; the detail
 *     endpoint (`GET /profiles/:id`) returns `first_name` / `last_name`
 *     separately so the hero can format them.
 *
 *   - `avatar_color_seed` mirrors the detail DTO — backend never sends
 *     a CSS gradient. Mapper derives the gradient via
 *     `gradientForSeed()` so the visual palette can evolve without a
 *     backend migration.
 *
 *   - `avatar_url` is reserved for a future avatar-upload feature
 *     (PD-XXX). When present, the UI prefers it over the gradient.
 *
 *   - Most counters / activity strings are non-nullable but allow `""`
 *     so a brand-new profile with no activity yet stays valid (the
 *     existing UI mock renders empty strings as "no recent activity").
 *
 *   - Boolean flags (`is_locked`, `is_incomplete`) default to `false`
 *     so backend rows that omit the field stay valid.
 */
export const FamilyProfileDtoSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  relationship: z.string().min(1),
  profile_type: ProfileTypeDtoSchema,
  age: z.number().int().nonnegative(),
  dob: z.string().nullable(),
  avatar_initials: z.string().min(1).max(3),
  avatar_color_seed: z.string().nullable(),
  avatar_url: z.string().url().nullable(),
  status: ProfileStatusDtoSchema,
  independence_status: IndependenceStatusDtoSchema.nullable(),
  last_activity: z.string(),
  last_activity_date: z.string(),
  record_count: z.number().int().nonnegative(),
  active_plans: z.number().int().nonnegative(),
  group: z.string().min(1),
  alerts: z.number().int().nonnegative().nullable(),
  shared_with: z.number().int().nonnegative().nullable(),
  is_locked: z.boolean().default(false),
  lock_reason: z.string().nullable(),
  is_incomplete: z.boolean().default(false),
  completion_percent: z.number().int().min(0).max(100).nullable(),
  managed_by: z.string().nullable(),
  guardian_name: z.string().nullable(),
});

export type FamilyProfileDto = z.infer<typeof FamilyProfileDtoSchema>;

/**
 * The collection response shape. Backend wraps the list under `data`
 * (REST-ish convention) so future pagination metadata (`next_cursor`,
 * `total`) can land additively without breaking the contract.
 */
export const FamilyProfileListDtoSchema = z.object({
  data: z.array(FamilyProfileDtoSchema),
});

export type FamilyProfileListDto = z.infer<typeof FamilyProfileListDtoSchema>;
