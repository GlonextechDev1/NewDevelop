"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

import type { ProfileType } from "@/components/family-vault/FamilyProfileCard";
import { ROUTES } from "@/config/routes";
import { trackHeroAction } from "@/lib/profile-detail/hero-telemetry";
import { cn } from "@/lib/utils";

import { INDEPENDENT_TRANSFER_COPY } from "./independent-transfer-copy";
import type { VisibleStatusCardStateId } from "./release-key-status-card-copy";

interface IndependentTransferEntryLinkProps {
  profileId: string;
  profileType: ProfileType;
  statusCardState: VisibleStatusCardStateId;
  className?: string;
}

/**
 * Secondary entry to the independent-transfer placeholder route from the
 * Release Key Status Card (PD-940 / PD-942). Emits `independent-transfer-entry-navigate`.
 */
export default function IndependentTransferEntryLink({
  profileId,
  profileType,
  statusCardState,
  className,
}: IndependentTransferEntryLinkProps) {
  const href = ROUTES.familyVaultProfileIndependentTransfer(profileId);

  return (
    <p className={cn("mt-tight", className)}>
      <Link
        href={href}
        onClick={() =>
          trackHeroAction("independent-transfer-entry-navigate", {
            profileId,
            profileType,
            fromState: statusCardState,
          })
        }
        className="inline-flex min-h-11 min-w-11 items-center gap-1.5 text-sm font-semibold text-secondary underline-offset-4 hover:underline"
      >
        {INDEPENDENT_TRANSFER_COPY.entryLinkLabel}
        <ArrowRight size={16} aria-hidden="true" className="shrink-0" />
      </Link>
    </p>
  );
}
