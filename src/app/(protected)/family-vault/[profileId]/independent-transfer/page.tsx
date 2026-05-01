import { notFound } from "next/navigation";

import {
  getIndependentTransferPlaceholderBody,
  getIndependentTransferVariant,
  INDEPENDENT_TRANSFER_COPY,
} from "@/components/profile-detail/independent-transfer-copy";
import IndependentTransferPageContent from "@/components/profile-detail/IndependentTransferPageContent";
import PageShell, { type BreadcrumbItem } from "@/components/ui/PageShell";
import { ROUTES } from "@/config/routes";
import { getProfileByIdCached } from "@/lib/api/profile";
import { toDetailProfile } from "@/lib/mappers/profile";
import type { DetailProfile } from "@/lib/profile-detail/types";

function formatProfileBreadcrumbName(profile: DetailProfile): string {
  if (profile.lastName) {
    return `${profile.firstName} ${profile.lastName}`;
  }
  return profile.firstName;
}

interface PageProps {
  params: Promise<{ profileId: string }>;
}

/**
 * Placeholder for a future "transfer to independent profile" flow (PD-940 / PD-942).
 * Uses PageShell (PD-163) inside the existing profile workspace layout.
 */
export default async function IndependentTransferPage({ params }: PageProps) {
  const { profileId } = await params;
  const dto = await getProfileByIdCached(profileId);
  if (!dto) {
    notFound();
  }
  const profile = toDetailProfile(dto);
  const variant = getIndependentTransferVariant(profile);
  const name = formatProfileBreadcrumbName(profile);
  const overviewHref = ROUTES.familyVaultProfile(profileId);

  const description =
    variant === "notApplicable"
      ? INDEPENDENT_TRANSFER_COPY.description.notApplicable
      : INDEPENDENT_TRANSFER_COPY.description.placeholder;

  const breadcrumbs: BreadcrumbItem[] = [
    { label: "Family vault", href: ROUTES.familyVault },
    { label: name, href: overviewHref },
    { label: "Independent transfer" },
  ];

  const placeholderBody =
    variant === "placeholder"
      ? getIndependentTransferPlaceholderBody(profile)
      : "";

  return (
    <article className="scroll-mt-2xl">
      <PageShell
        kicker={INDEPENDENT_TRANSFER_COPY.kicker}
        title={INDEPENDENT_TRANSFER_COPY.pageTitle}
        description={description}
        breadcrumbs={breadcrumbs}
        maxWidth="2xl"
      >
        <IndependentTransferPageContent
          variant={variant}
          placeholderBody={placeholderBody}
          backHref={overviewHref}
        />
      </PageShell>
    </article>
  );
}
