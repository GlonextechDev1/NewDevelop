"use client";

import { usePathname } from "next/navigation";

import { getOrderedProfileSections } from "@/components/profile-detail/section-registry";
import RoutePillNav from "@/components/ui/RoutePillNav";
import { ROUTES } from "@/config/routes";

interface ProfileScreenTabNavProps {
  profileId: string;
}

/**
 * Route-based profile area navigation (one screen per registry segment).
 * Replaces the single-page hash scroll model for the Stitch workspace.
 */
export default function ProfileScreenTabNav({ profileId }: ProfileScreenTabNavProps) {
  const pathname = usePathname() ?? "";
  const base = ROUTES.familyVaultProfile(profileId);
  const sections = getOrderedProfileSections();

  const isOverview =
    pathname === base ||
    pathname === `${base}/` ||
    pathname.startsWith(`${base}/independent-transfer`);
  const items = [
    {
      href: base,
      label: "Overview",
      active: isOverview,
    },
    ...sections.map((s) => {
      const href = ROUTES.familyVaultProfileSection(profileId, s.id);
      return {
        href,
        label: s.label,
        active: pathname === href || pathname.startsWith(`${href}/`),
      };
    }),
  ];

  return <RoutePillNav items={items} label="Profile areas" />;
}
