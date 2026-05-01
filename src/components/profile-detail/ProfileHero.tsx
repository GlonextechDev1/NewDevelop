/**
 * Profile Detail — Hero (PD-865 + PD-871)
 *
 * Identity surface that fills the shell's `hero` slot. Renders the
 * profile's avatar + display name (`<h1>`) + relationship + age/DOB
 * sub-line + status pills, plus the Quick Actions cluster directly
 * below it. Soft-notes when the profile is `isNewlyCreated` so wizard
 * → Success → primary-CTA arrivals don't land on blank fields.
 *
 * Composition (PD-870 §2.1 — Option C surface shape):
 *   <ProfileHero>
 *     <Card>identity stack</Card>
 *     <ProfileHeroQuickActions />   {client component}
 *   </ProfileHero>
 *
 * Both cards live inside the shell's `aria-labelledby="profile-hero-heading"`
 * section, so the landmark contract from PD-864 ADR-6 stays intact.
 *
 * Spec: docs/architecture/pd-864-profile-detail-page-structure.md
 *       (ADR-2 — `hero` slot; ADR-6 — h1 lives here)
 *       docs/usability/pd-870-profile-hero-copy.md (PD-869 microcopy)
 */
import { RELEASE_READINESS_COPY } from "@/components/family-vault/release-readiness-copy";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import type { DetailProfile } from "@/lib/profile-detail/types";

import { formatAge, formatBornDate } from "./format";
import { PROFILE_HERO_COPY } from "./profile-hero-copy";
import ProfileHeroQuickActions from "./ProfileHeroQuickActions";

interface ProfileHeroProps {
  profile: DetailProfile;
}

const NEWLY_CREATED_NOTE =
  "This profile is new. Add health and contact information when you are ready.";

export default function ProfileHero({ profile }: ProfileHeroProps) {
  const displayName = formatDisplayName(profile);
  const releaseCopy = profile.releaseReadinessState
    ? RELEASE_READINESS_COPY.states[profile.releaseReadinessState]
    : null;

  const ageDobAtoms = [formatAge(profile.age), formatBornDate(profile.dob)]
    .filter((part): part is string => part !== null);
  const ageDobLine = ageDobAtoms.length
    ? ageDobAtoms.join(PROFILE_HERO_COPY.ageDob.separator)
    : null;

  return (
    <div className="flex flex-col gap-md">
      <Card className="overflow-hidden">
        <CardContent className="flex flex-col gap-md p-md sm:flex-row sm:items-center sm:gap-md sm:p-lg">
          <div
            aria-hidden="true"
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-base font-semibold text-white shadow-md ring-2 ring-white/30 sm:h-20 sm:w-20 sm:text-lg"
            style={{ background: profile.avatarGradient }}
          >
            {profile.avatarInitials}
          </div>

          <div className="min-w-0 flex-1">
            <h1
              id="profile-hero-heading"
              className="text-lg font-semibold tracking-tight text-foreground sm:text-xl"
            >
              {displayName}
            </h1>
            <p className="mt-2 text-sm leading-normal text-foreground-secondary sm:leading-relaxed">
              {profile.relationship}
              {ageDobLine && (
                <span className="text-muted-foreground">
                  {" · "}
                  {ageDobLine}
                </span>
              )}
              {profile.nickname && (
                <span className="text-muted-foreground">
                  {" · "}
                  &ldquo;{profile.nickname}&rdquo;
                </span>
              )}
            </p>

            <div className="mt-tight flex flex-wrap items-center gap-xs">
              <Badge variant="trust" dot>
                Protected
              </Badge>
              {releaseCopy && (
                <Badge variant="info" dot>
                  {releaseCopy.summary}
                </Badge>
              )}
              {profile.isNewlyCreated && (
                <Badge variant="outline" dot>
                  Just created
                </Badge>
              )}
            </div>

            {profile.isNewlyCreated && (
              <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
                {NEWLY_CREATED_NOTE}
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      <ProfileHeroQuickActions profile={profile} />
    </div>
  );
}

function formatDisplayName(profile: DetailProfile): string {
  if (profile.lastName) {
    return `${profile.firstName} ${profile.lastName}`;
  }
  return profile.firstName;
}
