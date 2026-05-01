/**
 * Profile DTO — wire contract for `GET /profiles/:id` responses.
 *
 * Conventions (project-wide DTO layer):
 *   - All wire fields are `snake_case`. Conversion to `camelCase` happens
 *     in `src/lib/mappers/profile.ts`, never implicitly.
 *   - Every response is validated via `ProfileDtoSchema.parse(...)` at the
 *     API boundary so backend drift fails loud at the seam, not three
 *     components deep.
 *   - This file is pure data: no React, no fetch, no UI imports. It is
 *     safe to consume from server components, route handlers, edge
 *     functions, and test fixtures.
 *
 * Pairs with:
 *   - `src/lib/api/profile.ts` (boundary parse)
 *   - `src/lib/mappers/profile.ts` (DTO -> domain `DetailProfile`)
 */
import { z } from "zod";

/* ── Enum DTOs ──────────────────────────────────────────────────────────── */

/**
 * Wire-side profile-type enum. The domain equivalent (`ProfileType` in
 * `@/components/family-vault/FamilyProfileCard`) uses kebab-case
 * (`care-managed`); the wire keeps idiomatic snake_case (`care_managed`)
 * and the mapper bridges them.
 */
export const ProfileTypeDtoSchema = z.enum([
  "self",
  "child",
  "parent",
  "spouse",
  "dependent",
  "care_managed",
]);
export type ProfileTypeDto = z.infer<typeof ProfileTypeDtoSchema>;

/**
 * Wire-side release-readiness enum. Matches the four states declared in
 * `RELEASE_READINESS_COPY.states` (`childManaged`, `futureReleaseEligible`,
 * `adultTransferPossible`, `independentAlready`) but in snake_case.
 */
export const ReleaseReadinessStateDtoSchema = z.enum([
  "child_managed",
  "future_release_eligible",
  "adult_transfer_possible",
  "independent_already",
]);
export type ReleaseReadinessStateDto = z.infer<
  typeof ReleaseReadinessStateDtoSchema
>;

/**
 * Wire-side gender enum. Snake_case for the wire; the mapper bridges to
 * kebab-case (`non_binary` -> `non-binary`, `prefer_not_to_say` ->
 * `prefer-not-to-say`) — same convention `ProfileType` already follows
 * for `care_managed` -> `care-managed`. Display strings are owned by
 * `PERSONAL_INFO_COPY.gender` (PD-883 Appendix A); never derive the
 * display string from the enum at render time.
 *
 * Added by PD-882 per PD-883 §2.3.
 */
export const GenderDtoSchema = z.enum([
  "female",
  "male",
  "non_binary",
  "prefer_not_to_say",
]);
export type GenderDto = z.infer<typeof GenderDtoSchema>;

/**
 * Wire-side primary-provider shape. Nullable at the parent level when
 * no provider is on file; when present, `phone` and `email` are
 * individually nullable so a backend record with only the name parses
 * cleanly. The mapper collapses null → undefined at all three levels
 * so consumer code only sees `PrimaryProvider | undefined`.
 *
 * Added by PD-3783 per PD-887 §2.7.
 */
export const PrimaryProviderDtoSchema = z.object({
  name: z.string().min(1),
  phone: z.string().nullable(),
  email: z.string().nullable(),
});
export type PrimaryProviderDto = z.infer<typeof PrimaryProviderDtoSchema>;

/* ── Profile DTO ────────────────────────────────────────────────────────── */

/**
 * The wire shape of a profile resource. Notable design choices:
 *
 *   - `avatar_color_seed` (not `avatar_gradient`): backend owns a stable
 *     seed; frontend derives the CSS gradient from the seed via
 *     `gradientForSeed()` so the visual palette can evolve without a
 *     backend migration.
 *
 *   - `created_at` / `updated_at` are ISO-8601 strings (zod's `.datetime()`
 *     enforces the format). Domain layer can convert to `Date` if a
 *     consumer needs it; v1 consumers do not.
 *
 *   - `is_newly_created` defaults to `false` so older mock fixtures /
 *     legacy backend responses without the field stay valid.
 */
export const ProfileDtoSchema = z.object({
  id: z.string().min(1),
  first_name: z.string().min(1),
  last_name: z.string().nullable(),
  nickname: z.string().nullable(),
  relationship: z.string().min(1),
  profile_type: ProfileTypeDtoSchema,
  /**
   * Backend-authoritative age in whole years. Nullable so an unknown DOB
   * (or a profile created without one) can still parse cleanly. Negative
   * values are *not* schema-rejected (defensive — see §3.3 of
   * `docs/usability/pd-870-profile-hero-copy.md`); the domain formatter
   * silently drops them. Added by PD-871.
   */
  age: z.number().int().nullable(),
  /**
   * ISO-8601 date string (`YYYY-MM-DD` or full datetime) when known.
   * Nullable. The formatter (`formatBornDate`) handles parse failures,
   * future-dated values, and year-only fallbacks. Added by PD-871.
   */
  dob: z.string().nullable(),
  /**
   * Optional gender enum. Nullable so a profile created without one
   * still parses cleanly. Display strings live in
   * `PERSONAL_INFO_COPY.gender` and the mapper bridges snake_case to
   * the domain's kebab-case variant. Added by PD-882 per PD-883 §2.3.
   */
  gender: GenderDtoSchema.nullable(),
  /**
   * Health Basics section (PD-3783 per PD-887 §2.1 / §2.7).
   * Nullable arrays preserve the "unknown" vs. "asked, nothing to list"
   * distinction: `null` collapses to `undefined` (Absent — micro-line
   * "Not yet recorded"); `[]` is preserved verbatim (Live-zero —
   * micro-line "None recorded"). Entries render verbatim; free-text
   * qualifiers like "Peanuts (anaphylaxis)" are not parsed.
   */
  allergies: z.array(z.string()).nullable(),
  /**
   * Health Basics section (PD-3783 per PD-887 §2.2 / §2.7). Same Live /
   * Live-zero / Absent regime as `allergies`.
   */
  conditions: z.array(z.string()).nullable(),
  /**
   * Health Basics section (PD-3783 per PD-887 §2.3 / §2.7). Same Live /
   * Live-zero / Absent regime as `allergies`. v1 treats medication
   * strings as opaque — no dose / frequency parsing.
   */
  medications: z.array(z.string()).nullable(),
  /**
   * Health Basics section (PD-3783 per PD-887 §2.4 / §2.7). Nullable at
   * the parent level (absent) and again at the facet level (phone or
   * email unknown). No Live-zero branch — a provider is either present
   * or absent.
   */
  primary_provider: PrimaryProviderDtoSchema.nullable(),
  avatar_initials: z.string().min(1).max(3),
  avatar_color_seed: z.string().nullable(),
  release_readiness_state: ReleaseReadinessStateDtoSchema.nullable(),
  is_newly_created: z.boolean().default(false),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
});

export type ProfileDto = z.infer<typeof ProfileDtoSchema>;
