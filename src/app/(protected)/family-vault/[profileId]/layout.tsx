import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import OverviewSidebar from "@/components/profile-detail/overview/OverviewSidebar";
import ProfileWorkspaceShell from "@/components/profile-detail/ProfileWorkspaceShell";
import { getProfileByIdCached } from "@/lib/api/profile";
import { toDetailProfile } from "@/lib/mappers/profile";

export default async function ProfileWorkspaceLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ profileId: string }>;
}) {
  const { profileId } = await params;
  const dto = await getProfileByIdCached(profileId);
  if (!dto) {
    notFound();
  }
  const profile = toDetailProfile(dto);

  return (
    <ProfileWorkspaceShell profile={profile} rightRail={<OverviewSidebar />}>
      {children}
    </ProfileWorkspaceShell>
  );
}
