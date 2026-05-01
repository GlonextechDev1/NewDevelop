import { notFound } from "next/navigation";

import ContactAndAddressCards from "@/components/profile-detail/overview/ContactAndAddressCards";
import DemographicDataCard from "@/components/profile-detail/overview/DemographicDataCard";
import IdentityHeroCard from "@/components/profile-detail/overview/IdentityHeroCard";
import OverviewQuickActions from "@/components/profile-detail/overview/OverviewQuickActions";
import OverviewStatsRow from "@/components/profile-detail/overview/OverviewStatsRow";
import { getProfileByIdCached } from "@/lib/api/profile";
import { toDetailProfile } from "@/lib/mappers/profile";

interface ProfilePageProps {
  params: Promise<{ profileId: string }>;
}

/**
 * Profile **Overview** — recreates the design mock 1:1: identity hero
 * with system-integrity ring, 5-stat strip, quick actions, demographic
 * data, and contact + registered-address cards. The right rail (guardian
 * tier, recent activity, access, suggested steps) lives in the layout.
 */
export default async function FamilyVaultProfileOverviewPage({
  params,
}: ProfilePageProps) {
  const { profileId } = await params;
  const dto = await getProfileByIdCached(profileId);
  if (!dto) {
    notFound();
  }
  const profile = toDetailProfile(dto);

  return (
    <div className="flex flex-col gap-md">
      <IdentityHeroCard profile={profile} />
      <OverviewStatsRow profile={profile} />
      <OverviewQuickActions />
      <DemographicDataCard profile={profile} />
      <ContactAndAddressCards />
    </div>
  );
}
