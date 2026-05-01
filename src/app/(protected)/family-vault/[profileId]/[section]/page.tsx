import { notFound } from "next/navigation";

import ProfilePageHeader from "@/components/profile-detail/ProfilePageHeader";
import { getProfileSectionById } from "@/components/profile-detail/section-registry";
import { getProfileByIdCached } from "@/lib/api/profile";
import { toDetailProfile } from "@/lib/mappers/profile";
import { isProfileSectionSegment } from "@/lib/profile-detail/profile-routes";

interface ProfileSectionPageProps {
  params: Promise<{ profileId: string; section: string }>;
}

/**
 * Dedicated screen for one registry-backed profile area (no long stack).
 */
export default async function ProfileSectionPage({ params }: ProfileSectionPageProps) {
  const { profileId, section } = await params;

  if (!isProfileSectionSegment(section)) {
    notFound();
  }

  const dto = await getProfileByIdCached(profileId);
  if (!dto) {
    notFound();
  }

  const profile = toDetailProfile(dto);
  const meta = getProfileSectionById(section);
  if (!meta) {
    notFound();
  }

  const { label, description, illustration, Component } = meta;

  return (
    <article className="scroll-mt-2xl">
      <ProfilePageHeader
        title={label}
        description={description}
        illustration={illustration}
      />
      <Component profile={profile} />
    </article>
  );
}
