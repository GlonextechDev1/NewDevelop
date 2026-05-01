/**
 * Profile Mapper — `ProfileDto` (wire) -> `DetailProfile` (domain).
 *
 * The single bridge between the snake_case wire shape and the camelCase
 * UI view-model. Pure function, no side effects, no I/O — safe to call
 * from server components, route handlers, or unit tests.
 *
 * Why a hand-written mapper (rather than an automatic key transform):
 *   - Documents every field the UI actually consumes.
 *   - Forces a thought when wire shape changes (rename, split, drop).
 *   - Lets us derive UI-only values (e.g. `avatarGradient` from
 *     `avatar_color_seed`) without leaking that derivation into every
 *     consumer.
 */
import type { ProfileType } from "@/components/family-vault/FamilyProfileCard";
import type { ReleaseReadinessState } from "@/components/family-vault/release-readiness-copy";
import type {
  GenderDto,
  PrimaryProviderDto,
  ProfileDto,
  ProfileTypeDto,
  ReleaseReadinessStateDto,
} from "@/lib/dto/profile";
import { gradientForSeed } from "@/lib/profile-detail/avatar-gradients";
import type {
  DetailProfile,
  Gender,
  PrimaryProvider,
} from "@/lib/profile-detail/types";

/* ── Enum bridges ───────────────────────────────────────────────────────── */

/**
 * Wire (snake_case) -> domain (kebab-case) for `ProfileType`. Only
 * `care_managed` differs; the rest are identical strings, so we keep the
 * map minimal and fall through for the common case.
 */
const PROFILE_TYPE_MAP: Record<ProfileTypeDto, ProfileType> = {
  self: "self",
  child: "child",
  parent: "parent",
  spouse: "spouse",
  dependent: "dependent",
  care_managed: "care-managed",
};

/**
 * Wire (snake_case) -> domain (camelCase) for `ReleaseReadinessState`.
 * Domain keys come from `RELEASE_READINESS_COPY.states` in
 * `CreateProfileWizard.tsx`.
 */
const READINESS_MAP: Record<ReleaseReadinessStateDto, ReleaseReadinessState> = {
  child_managed: "childManaged",
  future_release_eligible: "futureReleaseEligible",
  adult_transfer_possible: "adultTransferPossible",
  independent_already: "independentAlready",
};

/**
 * Wire (snake_case) -> domain (kebab-case) for `Gender`. Two of the
 * four variants need bridging (`non_binary`, `prefer_not_to_say`); the
 * other two are identical strings, so we keep the map exhaustive rather
 * than relying on a `replace(/_/g, "-")` shortcut — exhaustiveness
 * survives a TypeScript compile if either side gains a new variant.
 *
 * Added by PD-882.
 */
const GENDER_MAP: Record<GenderDto, Gender> = {
  female: "female",
  male: "male",
  non_binary: "non-binary",
  prefer_not_to_say: "prefer-not-to-say",
};

/**
 * Wire (nullable facets) → domain (optional facets) for the Health
 * Basics primary-provider object. Collapses `null` → `undefined` at
 * every level so consumers only pattern-match on presence, not
 * `null` vs. `undefined`.
 *
 * Added by PD-3783 per PD-887 §2.4 / §2.7.
 */
function toPrimaryProvider(
  dto: PrimaryProviderDto | null,
): PrimaryProvider | undefined {
  if (!dto) return undefined;
  return {
    name: dto.name,
    phone: dto.phone ?? undefined,
    email: dto.email ?? undefined,
  };
}

/* ── Mapper ─────────────────────────────────────────────────────────────── */

/**
 * Convert a validated `ProfileDto` into the UI-shaped `DetailProfile`.
 *
 * Notes:
 *   - `lastName` / `nickname` collapse `null` to `undefined` so optional
 *     property access stays idiomatic on the consumer side.
 *   - `avatarGradient` is **derived** from `avatar_color_seed` (or `id`
 *     as fallback). Backend never sends a CSS string.
 *   - `releaseReadinessState` stays explicitly nullable — `null` is a
 *     meaningful value (no readiness signal yet) distinct from "not set".
 */
export function toDetailProfile(dto: ProfileDto): DetailProfile {
  return {
    id: dto.id,
    firstName: dto.first_name,
    lastName: dto.last_name ?? undefined,
    nickname: dto.nickname ?? undefined,
    relationship: dto.relationship,
    profileType: PROFILE_TYPE_MAP[dto.profile_type],
    age: dto.age ?? undefined,
    dob: dto.dob ?? undefined,
    gender: dto.gender ? GENDER_MAP[dto.gender] : undefined,
    // Health Basics (PD-3783 / PD-887 §2.7): null → undefined (Absent);
    // [] is preserved (Live-zero). Entries are not transformed.
    allergies: dto.allergies ?? undefined,
    conditions: dto.conditions ?? undefined,
    medications: dto.medications ?? undefined,
    primaryProvider: toPrimaryProvider(dto.primary_provider),
    avatarInitials: dto.avatar_initials,
    avatarGradient: gradientForSeed(dto.avatar_color_seed ?? dto.id),
    releaseReadinessState: dto.release_readiness_state
      ? READINESS_MAP[dto.release_readiness_state]
      : null,
    isNewlyCreated: dto.is_newly_created,
    updatedAt: dto.updated_at,
  };
}
