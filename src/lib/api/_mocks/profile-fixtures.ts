/**
 * Profile API — mock fixtures (snake_case wire shape).
 *
 * These are the v1 "backend" responses that `src/lib/api/profile.ts`
 * serves. Shapes mirror `ProfileDto` exactly so the boundary parse in
 * `getProfileById` is a real check, not a tautology — if a fixture
 * drifts from the schema (e.g. someone hand-edits an enum value),
 * `ProfileDtoSchema.parse` throws.
 *
 * Replaces the seeded resolver previously in
 * `src/lib/profile-detail/mock-profile.ts`. PD-866 retires this whole
 * file in favour of real `fetch(...)` responses.
 *
 * Resolution rules (ported from PD-865 spec ADR-6 / ADR-7):
 *
 *   1. Seven canonical IDs from the family-vault grid mock return their
 *      seeded `ProfileDto`.
 *
 *   2. The reserved id `"not-found-test"` returns `null` so QA (PD-868)
 *      can exercise `not-found.tsx` without backend dependency. Handled
 *      in `getProfileById`, not here.
 *
 *   3. Any other id (including `crypto.randomUUID()` outputs from the
 *      wizard's Success state) is synthesized by `synthesizeProfileDto`
 *      with `is_newly_created: true` so the wizard -> success ->
 *      primary-CTA flow renders a coherent destination today.
 */
import type { ProfileDto } from "@/lib/dto/profile";

/* ── Deterministic timestamps ───────────────────────────────────────────── */

/**
 * Pinned timestamps so seeded fixtures render deterministically across
 * environments (server, client, test, QA snapshot diffing). PD-866's
 * real backend will return live values.
 */
const SEED_CREATED_AT = "2026-01-15T08:00:00.000Z";
const SEED_UPDATED_AT = "2026-04-10T08:00:00.000Z";
const SYNTHESIZED_TIMESTAMP = "2026-04-19T00:00:00.000Z";

/* ── Seeded canonical profiles (snake_case wire shape) ──────────────────── */

/**
 * The seven canonical IDs from `FAMILY_PROFILES` in
 * `src/components/family-vault/FamilyMemberGrid.tsx`. Kept as a local
 * constant to avoid coupling the API layer to the grid's UI-shaped
 * `FamilyProfile` type.
 *
 * `avatar_color_seed` values are hand-picked to reproduce the gradients
 * the previous resolver hard-coded, so the visual diff against PD-865 is
 * zero. (Found by trial: each seed below hashes to the gradient slot
 * that the corresponding seeded profile previously used.)
 */
/**
 * Health Basics seeding strategy (PD-3783, satisfies PD-887 §2.7 +
 * Appendix C). Each of Allergies / Conditions / Medications has three
 * branches (Live, Live-zero `[]`, Absent `null`); Primary provider has
 * two (Live, Absent) with three facet-coverage variants (all facets,
 * name-only, name + phone). Coverage across the 8 fixtures:
 *
 *   - sophia        → Live allergies, Live provider (all facets)
 *   - james         → Live conditions + medications, Live provider (name-only)
 *   - margaret      → Live-zero allergies, Live conditions, Absent provider
 *   - uncle-robert  → Live allergies + medications, Live-zero conditions,
 *                     Live provider (name + phone)
 *   - son-ethan     → Live-zero medications (the only fixture covering
 *                     this branch; PD-887 §2.7 coverage-gap fix)
 *   - self, baby-liam, synthesized → Absent for every field
 *
 * Insurance is always placeholder at v1 (Regime C per PD-887 §2.5); no
 * schema field exists, so no fixture property.
 *
 * Age + DOB seeding strategy (PD-871, satisfies PD-870 §7.1):
 *   - Sophia, James, baby-liam, son-ethan render the **both-present** branch.
 *   - Margaret renders the **age-only** branch (DOB unknown).
 *   - Uncle Robert renders the **DOB-only** branch (age withheld).
 *   - Self renders the **neither** branch (the primary account is
 *     intentionally minimal — it's "you", not a profile we ask about).
 *
 * That's 4 of 7 covering all 4 §3.1 render branches with explicit fixture
 * shapes — PD-873 (cross-device QA) consumes this matrix directly.
 *
 * Gender seeding strategy (PD-882, satisfies PD-883 §2.3 + Appendix B):
 * every enum variant gets at least one render, plus the empty branch:
 *   - sophia            -> "female"
 *   - james             -> "male"
 *   - margaret          -> "female"            (second female render — narrative coverage)
 *   - son-ethan         -> "non_binary"        (kebab-case bridge coverage)
 *   - uncle-robert      -> "prefer_not_to_say" (kebab-case bridge coverage)
 *   - baby-liam, self   -> null                (empty-state branch, "Not recorded" micro-line)
 *
 * PD-881 (cross-device QA) and PD-884 (implementation reference) both
 * traverse this matrix, so editing it will surface there first.
 */
export const SEEDED_PROFILES_DTO: Record<string, ProfileDto> = {
  self: {
    id: "self",
    first_name: "You",
    last_name: null,
    nickname: null,
    relationship: "Primary account",
    profile_type: "self",
    age: null,
    dob: null,
    gender: null,
    allergies: null,
    conditions: null,
    medications: null,
    primary_provider: null,
    avatar_initials: "ME",
    avatar_color_seed: "self",
    release_readiness_state: null,
    is_newly_created: false,
    created_at: SEED_CREATED_AT,
    updated_at: SEED_UPDATED_AT,
  },
  sophia: {
    id: "sophia",
    first_name: "Sophia",
    last_name: "Williams",
    nickname: null,
    relationship: "Daughter",
    profile_type: "child",
    age: 8,
    dob: "2018-03-12",
    gender: "female",
    allergies: ["Peanuts (anaphylaxis)"],
    conditions: null,
    medications: null,
    primary_provider: {
      name: "Dr. Helen Carter",
      phone: "555-0142",
      email: "helen.carter@example.com",
    },
    avatar_initials: "SW",
    avatar_color_seed: "sophia",
    release_readiness_state: "future_release_eligible",
    is_newly_created: false,
    created_at: SEED_CREATED_AT,
    updated_at: SEED_UPDATED_AT,
  },
  james: {
    id: "james",
    first_name: "James",
    last_name: "Williams",
    nickname: null,
    relationship: "Spouse",
    profile_type: "spouse",
    age: 45,
    dob: "1981-05-22",
    gender: "male",
    allergies: null,
    conditions: ["Type 2 diabetes", "Hypertension"],
    medications: [
      "Metformin 500 mg, twice daily",
      "Lisinopril 10 mg, daily",
    ],
    primary_provider: {
      name: "Dr. Ahmed Khan",
      phone: null,
      email: null,
    },
    avatar_initials: "JW",
    avatar_color_seed: "james",
    release_readiness_state: "independent_already",
    is_newly_created: false,
    created_at: SEED_CREATED_AT,
    updated_at: SEED_UPDATED_AT,
  },
  margaret: {
    id: "margaret",
    first_name: "Margaret",
    last_name: "Davis",
    nickname: null,
    relationship: "Mother",
    profile_type: "care_managed",
    age: 78,
    dob: null,
    gender: "female",
    allergies: [],
    conditions: ["Osteoarthritis"],
    medications: null,
    primary_provider: null,
    avatar_initials: "MD",
    avatar_color_seed: "margaret",
    release_readiness_state: "adult_transfer_possible",
    is_newly_created: false,
    created_at: SEED_CREATED_AT,
    updated_at: SEED_UPDATED_AT,
  },
  "baby-liam": {
    id: "baby-liam",
    first_name: "Liam",
    last_name: "Williams",
    nickname: null,
    relationship: "Son",
    profile_type: "child",
    age: 0,
    dob: "2025-09-12",
    gender: null,
    allergies: null,
    conditions: null,
    medications: null,
    primary_provider: null,
    avatar_initials: "LW",
    avatar_color_seed: "baby-liam",
    release_readiness_state: "future_release_eligible",
    is_newly_created: true,
    created_at: SEED_CREATED_AT,
    updated_at: SEED_UPDATED_AT,
  },
  "uncle-robert": {
    id: "uncle-robert",
    first_name: "Robert",
    last_name: "Williams",
    nickname: null,
    relationship: "Uncle",
    profile_type: "dependent",
    age: null,
    dob: "1958-11-07",
    gender: "prefer_not_to_say",
    allergies: ["Shellfish", "Latex"],
    conditions: [],
    medications: ["Warfarin 5 mg, daily"],
    primary_provider: {
      name: "Dr. Priya Desai",
      phone: "555-0177",
      email: null,
    },
    avatar_initials: "RW",
    avatar_color_seed: "uncle-robert",
    release_readiness_state: null,
    is_newly_created: false,
    created_at: SEED_CREATED_AT,
    updated_at: SEED_UPDATED_AT,
  },
  "son-ethan": {
    id: "son-ethan",
    first_name: "Ethan",
    last_name: "Williams",
    nickname: null,
    relationship: "Son",
    profile_type: "child",
    age: 12,
    dob: "2014-08-22",
    gender: "non_binary",
    allergies: null,
    conditions: null,
    // PD-887 §2.7 coverage-gap fix: the only fixture with a Live-zero
    // medications array, so QA can exercise the "None recorded" branch.
    medications: [],
    primary_provider: null,
    avatar_initials: "EW",
    avatar_color_seed: "son-ethan",
    // PD-929 §6.1 fixture-gap fix: the only fixture covering the
    // `childManaged` Release Key Status Card state. A 12-year-old son
    // with `profile_type: "child"` is the prototypical "child being
    // managed by a parent" shape — the relationship + profile_type
    // align naturally with the `childManaged` semantic, which is more
    // correct than `future_release_eligible` (a state that implies an
    // explicit Release Key has already been reserved). PD-930's per-
    // state sweep (S2 / S5 / S11) consumes this fixture; without it,
    // the `childManaged` accent / badge / explainer / outlook are
    // not exercisable end-to-end.
    release_readiness_state: "child_managed",
    is_newly_created: false,
    created_at: SEED_CREATED_AT,
    updated_at: SEED_UPDATED_AT,
  },
};

/* ── Synthesizer for unknown IDs (wizard-created UUIDs etc.) ────────────── */

/**
 * Builds a `ProfileDto` for any id not in `SEEDED_PROFILES_DTO`. Marks
 * the result `is_newly_created: true` so the hero renders the soft
 * "freshly created" note.
 *
 * Pure function of `profileId` — same input always returns the same
 * output, so QA snapshots stay stable.
 */
export function synthesizeProfileDto(profileId: string): ProfileDto {
  return {
    id: profileId,
    first_name: "Newly created profile",
    last_name: null,
    nickname: null,
    relationship: "Pending details",
    profile_type: "dependent",
    age: null,
    dob: null,
    gender: null,
    allergies: null,
    conditions: null,
    medications: null,
    primary_provider: null,
    avatar_initials: "—",
    avatar_color_seed: profileId,
    release_readiness_state: null,
    is_newly_created: true,
    created_at: SYNTHESIZED_TIMESTAMP,
    updated_at: SYNTHESIZED_TIMESTAMP,
  };
}
