/**
 * Family Profile API — mock fixtures (snake_case wire shape).
 *
 * The v1 "backend" responses for `GET /profiles` (list view). Mirrors
 * `FamilyProfileDto` exactly so the boundary parse in
 * `getFamilyProfiles` is a real check, not a tautology — if a fixture
 * drifts (e.g. someone hand-edits an enum value), the schema parse
 * throws.
 *
 * Lifted from the inline `FAMILY_PROFILES` constant previously in
 * `src/components/family-vault/FamilyMemberGrid.tsx`. The grid no
 * longer carries its own data; this file is now the single source of
 * mock truth for the family-vault list view.
 *
 * Visual-parity note:
 *   The previous inline mock hard-coded CSS gradient strings per
 *   profile. The DTO contract intentionally does NOT carry CSS; it
 *   carries `avatar_color_seed` and the mapper derives the gradient
 *   via `gradientForSeed()`. As a result the grid avatars after this
 *   migration use the same hash-based palette the detail page already
 *   uses — fixing a small pre-existing inconsistency where a profile's
 *   gradient on the grid did not match its gradient on the detail
 *   page. Seeds are set to the profile id so the new look is stable
 *   and matches `SEEDED_PROFILES_DTO` for the same id.
 */
import type { FamilyProfileDto } from "@/lib/dto/family-profile";

/**
 * The seven canonical family-vault profiles, ordered exactly as the
 * inline mock used to enumerate them. Order matters for the grid's
 * stagger animation; the API treats this array as the authoritative
 * default sort (backend will honour the same order via a stable sort
 * key — TBD with backend team).
 */
export const SEEDED_FAMILY_PROFILES_DTO: readonly FamilyProfileDto[] = [
  {
    id: "self",
    name: "You",
    relationship: "Primary Account",
    profile_type: "self",
    age: 34,
    dob: null,
    avatar_initials: "ME",
    avatar_color_seed: "self",
    avatar_url: null,
    status: "active",
    independence_status: "full-access",
    last_activity: "Blood work results uploaded",
    last_activity_date: "2 hours ago",
    record_count: 24,
    active_plans: 2,
    group: "household",
    alerts: null,
    shared_with: 2,
    is_locked: false,
    lock_reason: null,
    is_incomplete: false,
    completion_percent: null,
    managed_by: null,
    guardian_name: null,
  },
  {
    id: "sophia",
    name: "Sophia Williams",
    relationship: "Daughter",
    profile_type: "child",
    age: 8,
    dob: "Sep 2017",
    avatar_initials: "SW",
    avatar_color_seed: "sophia",
    avatar_url: null,
    status: "attention",
    independence_status: "full-access",
    last_activity: "Dental check-up due Apr 22",
    last_activity_date: "Upcoming",
    record_count: 12,
    active_plans: 3,
    group: "dependents",
    alerts: 1,
    shared_with: null,
    is_locked: false,
    lock_reason: null,
    is_incomplete: false,
    completion_percent: null,
    managed_by: null,
    guardian_name: "You",
  },
  {
    id: "james",
    name: "James Williams",
    relationship: "Spouse",
    profile_type: "spouse",
    age: 36,
    dob: null,
    avatar_initials: "JW",
    avatar_color_seed: "james",
    avatar_url: null,
    status: "stable",
    independence_status: "shared-access",
    last_activity: "Annual physical completed",
    last_activity_date: "1 week ago",
    record_count: 18,
    active_plans: 1,
    group: "household",
    alerts: null,
    shared_with: 1,
    is_locked: false,
    lock_reason: null,
    is_incomplete: false,
    completion_percent: null,
    managed_by: null,
    guardian_name: null,
  },
  {
    id: "margaret",
    name: "Margaret Davis",
    relationship: "Mother",
    profile_type: "care_managed",
    age: 67,
    dob: "Mar 1959",
    avatar_initials: "MD",
    avatar_color_seed: "margaret",
    avatar_url: null,
    status: "active",
    independence_status: "view-only",
    last_activity: "Cardiology follow-up notes added",
    last_activity_date: "3 days ago",
    record_count: 31,
    active_plans: 4,
    group: "elderly-care",
    alerts: null,
    shared_with: 3,
    is_locked: false,
    lock_reason: null,
    is_incomplete: false,
    completion_percent: null,
    managed_by: "You",
    guardian_name: null,
  },
  {
    id: "baby-liam",
    name: "Liam Williams",
    relationship: "Son",
    profile_type: "child",
    age: 2,
    dob: "Jan 2024",
    avatar_initials: "LW",
    avatar_color_seed: "baby-liam",
    avatar_url: null,
    status: "new",
    independence_status: null,
    last_activity: "",
    last_activity_date: "",
    record_count: 0,
    active_plans: 0,
    group: "dependents",
    alerts: null,
    shared_with: null,
    is_locked: false,
    lock_reason: null,
    is_incomplete: true,
    completion_percent: 40,
    managed_by: null,
    guardian_name: "You",
  },
  {
    id: "uncle-robert",
    name: "Robert Williams",
    relationship: "Uncle",
    profile_type: "dependent",
    age: 58,
    dob: null,
    avatar_initials: "RW",
    avatar_color_seed: "uncle-robert",
    avatar_url: null,
    status: "inactive",
    independence_status: null,
    last_activity: "",
    last_activity_date: "",
    record_count: 0,
    active_plans: 0,
    group: "extended",
    alerts: null,
    shared_with: null,
    is_locked: true,
    lock_reason: "Pending family verification",
    is_incomplete: false,
    completion_percent: null,
    managed_by: null,
    guardian_name: null,
  },
  {
    id: "son-ethan",
    name: "Ethan Williams",
    relationship: "Son",
    profile_type: "child",
    age: 12,
    dob: "Jun 2013",
    avatar_initials: "EW",
    avatar_color_seed: "son-ethan",
    avatar_url: null,
    status: "active",
    independence_status: "full-access",
    last_activity: "Vaccination record added",
    last_activity_date: "5 days ago",
    record_count: 0,
    active_plans: 1,
    group: "dependents",
    alerts: null,
    shared_with: null,
    is_locked: false,
    lock_reason: null,
    is_incomplete: false,
    completion_percent: null,
    managed_by: null,
    guardian_name: "You",
  },
];
