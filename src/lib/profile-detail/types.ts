/**
 * Profile Detail — Domain Types
 *
 * The UI-shaped (`camelCase`) view-model used by the detail page shell,
 * hero, and section components. This is the **destination** of the DTO
 * mapper (`src/lib/mappers/profile.ts`) and the contract every
 * profile-detail UI component depends on.
 *
 * Intentionally narrower than `FamilyProfile` (the family-vault grid's
 * UI-shaped type) — the detail page does not need `lastActivity`,
 * `recordCount`, `activePlans`, etc., for v1's hero render.
 *
 * Spec: docs/architecture/pd-864-profile-detail-page-structure.md
 */
import type { ProfileType } from "@/components/family-vault/FamilyProfileCard";
import type { ReleaseReadinessState } from "@/components/family-vault/release-readiness-copy";

/**
 * Domain-side gender enum. Kebab-case mirrors the `ProfileType`
 * convention (`care-managed`, etc.). Display strings are owned by
 * `PERSONAL_INFO_COPY.gender` in
 * `src/components/profile-detail/personal-info-copy.ts`; never derive
 * the display string from the enum at render time.
 *
 * Added by PD-882 per PD-883 §2.3.
 */
export type Gender = "female" | "male" | "non-binary" | "prefer-not-to-say";

/**
 * Structured primary-provider value consumed by the Health Basics
 * section. `name` is required when the provider object is present;
 * `phone` / `email` are optional facets. Absence of the parent object
 * maps to `profile.primaryProvider === undefined` (Absent branch per
 * PD-887 §3.2); there is no Live-zero branch.
 *
 * Display strings and facet labels (`Phone`, `Email`) are owned by
 * `HEALTH_BASICS_COPY.fields.primaryProvider` in
 * `src/components/profile-detail/health-basics-copy.ts`; never derive
 * display at render time.
 *
 * Added by PD-3783 per PD-887 §2.4 / §2.7.
 */
export interface PrimaryProvider {
  name: string;
  phone?: string;
  email?: string;
}

/**
 * The domain (UI-shaped) profile model. Produced by `toDetailProfile()`
 * from a validated `ProfileDto`. Components import this type, never the
 * DTO directly — the wire shape is an implementation detail of the
 * boundary.
 */
export interface DetailProfile {
  id: string;
  firstName: string;
  lastName?: string;
  nickname?: string;
  /** Human-readable, e.g. `"Daughter"`, `"Spouse"`, `"Self"`. */
  relationship: string;
  profileType: ProfileType;
  /**
   * Backend-authoritative age in whole years. `undefined` when unknown.
   * The hero's age/DOB sub-line treats `undefined`, negative values, and
   * non-integers identically (renders nothing). Added by PD-871; consumed
   * by `formatAge()` in `src/components/profile-detail/format.ts`.
   */
  age?: number;
  /**
   * ISO-8601 date string when known. `undefined` when unknown. The hero
   * formatter handles parse failures, future-dated values, and year-only
   * fallbacks defensively. Added by PD-871; consumed by `formatBornDate()`.
   */
  dob?: string;
  /**
   * Optional gender enum in the kebab-case domain variant. `undefined`
   * when unknown (collapses from `dto.gender === null`). Display strings
   * live in `PERSONAL_INFO_COPY.gender`; never derive them at render
   * time. Consumed by the Personal Information section's gender field
   * (PD-883 §2.3). Added by PD-882.
   */
  gender?: Gender;
  /**
   * Recorded allergies. `undefined` means the backend has not supplied
   * the field (Absent — "Not yet recorded"); `[]` means the backend
   * queried and there are none (Live-zero — "None recorded"). A
   * non-empty array renders as a `<ul>` in the Health Basics section;
   * free-text qualifiers (e.g. `"Peanuts (anaphylaxis)"`) render
   * verbatim. Added by PD-3783 per PD-887 §2.1 / §2.7.
   */
  allergies?: string[];
  /**
   * Recorded medical conditions. Same Live / Live-zero / Absent regime
   * as `allergies`. Added by PD-3783 per PD-887 §2.2 / §2.7.
   */
  conditions?: string[];
  /**
   * Recorded medications. Same Live / Live-zero / Absent regime as
   * `allergies`. Dose / frequency strings render verbatim — v1 does
   * not parse them. Added by PD-3783 per PD-887 §2.3 / §2.7.
   */
  medications?: string[];
  /**
   * Primary provider (doctor / clinician) on record. `undefined` when
   * no provider is on file. When present, `name` is required; `phone`
   * and `email` are optional. Added by PD-3783 per PD-887 §2.4 / §2.7.
   */
  primaryProvider?: PrimaryProvider;
  avatarInitials: string;
  avatarGradient: string;
  releaseReadinessState: ReleaseReadinessState | null;
  /**
   * `true` when the profile was just created via the wizard and has no
   * backend record yet. Lets the hero render a soft "freshly created"
   * note rather than blank fields.
   */
  isNewlyCreated?: boolean;
  /**
   * ISO-8601 timestamp of the last backend write. Surfaced from the DTO's
   * `updated_at`. Consumed by the Profile Context Summary Cards' Recent
   * activity card (PD-876 §3.3) to derive the relative-time string and
   * the absolute "Last updated {date}" micro-line. Required (the DTO
   * always supplies it); kept as `string` rather than `Date` so the same
   * value can flow to a server / client component without serialisation
   * surprises. Added by PD-3267.
   */
  updatedAt: string;
}

/**
 * Reserved id that resolves to `null` so QA can exercise `not-found.tsx`
 * without backend dependency. Documented in §7 of the structural spec.
 */
export const NOT_FOUND_TEST_ID = "not-found-test";
