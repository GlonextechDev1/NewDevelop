/**
 * Route segments for the profile workspace (`/family-vault/[profileId]/*`).
 * Mirrors `PROFILE_SECTIONS[].id` in section-registry.
 */
import { getOrderedProfileSections } from "@/components/profile-detail/section-registry";
import { ROUTES } from "@/config/routes";

export function isProfileSectionSegment(
  seg: string,
): boolean {
  return getOrderedProfileSections().some((s) => s.id === seg);
}

export function profileSectionHref(
  profileId: string,
  sectionId: string,
): string {
  return `${ROUTES.familyVaultProfile(profileId)}/${sectionId}`;
}
