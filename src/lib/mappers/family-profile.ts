/**
 * Family Profile Mapper — `FamilyProfileDto` (wire) -> `FamilyProfile`
 * (domain).
 *
 * Pure function, no I/O. Bridges the snake_case wire row from
 * `GET /profiles` to the camelCase view-model the family-vault grid /
 * list components consume.
 *
 * Field-level notes:
 *   - `profileType`: only `care_managed` -> `care-managed` differs from
 *     the wire enum; same minimal map as `toDetailProfile`.
 *   - `avatarGradient`: derived from `avatar_color_seed` via
 *     `gradientForSeed()` so the avatar palette can evolve without a
 *     backend migration. When `avatar_url` is present, the consumer
 *     prefers it over the gradient — but we still emit a gradient as
 *     a safe fallback.
 *   - All `null` wire values collapse to `undefined` so optional-property
 *     access (`profile.dob ?? "—"`) reads idiomatically and JSX stops
 *     rendering empty pills for missing fields.
 *   - `independenceStatus` keeps the wire string verbatim — the domain
 *     enum uses identical kebab-case values.
 *
 * Pairs with:
 *   - `src/lib/dto/family-profile.ts`     — schema + types
 *   - `src/lib/api/family-profile.ts`     — boundary parse
 *   - `src/lib/queries/family-profile.ts` — TanStack `select` consumer
 */
import type {
  FamilyProfile,
  ProfileType,
} from "@/components/family-vault/FamilyProfileCard";
import type {
  FamilyProfileDto,
  FamilyProfileListDto,
} from "@/lib/dto/family-profile";
import type { ProfileTypeDto } from "@/lib/dto/profile";
import { gradientForSeed } from "@/lib/profile-detail/avatar-gradients";

/* ── Enum bridges ───────────────────────────────────────────────────────── */

/**
 * Wire (snake_case) -> domain (kebab-case) for `ProfileType`. Only
 * `care_managed` differs; the rest pass through. Mirrors the map in
 * `src/lib/mappers/profile.ts` so a future rename only happens in one
 * place — kept duplicated rather than imported to avoid a cross-mapper
 * import dependency on a private constant.
 */
const PROFILE_TYPE_MAP: Record<ProfileTypeDto, ProfileType> = {
  self: "self",
  child: "child",
  parent: "parent",
  spouse: "spouse",
  dependent: "dependent",
  care_managed: "care-managed",
};

/* ── Mappers ────────────────────────────────────────────────────────────── */

/**
 * Convert a single validated `FamilyProfileDto` to the UI-shaped
 * `FamilyProfile`.
 */
export function toFamilyProfile(dto: FamilyProfileDto): FamilyProfile {
  return {
    id: dto.id,
    name: dto.name,
    relationship: dto.relationship,
    profileType: PROFILE_TYPE_MAP[dto.profile_type],
    age: dto.age,
    dob: dto.dob ?? undefined,
    avatarInitials: dto.avatar_initials,
    avatarGradient: gradientForSeed(dto.avatar_color_seed ?? dto.id),
    avatarUrl: dto.avatar_url ?? undefined,
    status: dto.status,
    independenceStatus: dto.independence_status ?? undefined,
    lastActivity: dto.last_activity,
    lastActivityDate: dto.last_activity_date,
    recordCount: dto.record_count,
    activePlans: dto.active_plans,
    group: dto.group,
    alerts: dto.alerts ?? undefined,
    sharedWith: dto.shared_with ?? undefined,
    isLocked: dto.is_locked,
    lockReason: dto.lock_reason ?? undefined,
    isIncomplete: dto.is_incomplete,
    completionPercent: dto.completion_percent ?? undefined,
    managedBy: dto.managed_by ?? undefined,
    guardianName: dto.guardian_name ?? undefined,
  };
}

/**
 * Convert the validated list response (`{ data: [...] }`) into a flat
 * array of `FamilyProfile`s. Trivial today; centralised so future
 * pagination metadata (`next_cursor`, `total`) lands here without
 * touching call sites.
 */
export function toFamilyProfileList(
  list: FamilyProfileListDto,
): FamilyProfile[] {
  return list.data.map(toFamilyProfile);
}
