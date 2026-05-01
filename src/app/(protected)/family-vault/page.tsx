"use client";

import { useState } from "react";

import {
  FamilyMemberGrid,
  FamilyMemberGridError,
  FamilyMemberGridSkeleton,
  FamilyVaultHeader,
  FamilyVaultQuickActions,
  FamilyVaultSummary,
  FamilyVaultTrust,
} from "@/components/family-vault";
import CreateProfileWizard from "@/components/family-vault/CreateProfileWizard";
import type { ViewMode } from "@/components/family-vault/FamilyMemberGrid";
import { useCreateProfileFlow } from "@/hooks/use-create-profile-flow";
import { useFamilyProfiles } from "@/lib/queries/family-profile";

export default function FamilyVaultPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  const { openCreateProfileFlow, isOpen, closeFlow } = useCreateProfileFlow({
    // Future: forward to analytics.track("profile_creation_started", event)
  });

  const profilesQuery = useFamilyProfiles();

  return (
    <div className="w-full">
      <FamilyVaultHeader
        onCtaClick={() => openCreateProfileFlow("vault-header")}
      />
      <FamilyVaultSummary />
      <FamilyVaultQuickActions
        onAddMember={() => openCreateProfileFlow("vault-quick-action")}
      />

      {/*
        Grid render states are mutually exclusive and gated on the
        TanStack Query lifecycle. `useFamilyProfiles` provides:
          - `isPending`  — first load, no data yet -> skeleton
          - `isError`    — fetch / parse failed     -> inline retry card
          - `data`       — UI-shaped FamilyProfile[] (mapper-applied via `select`)
      */}
      {profilesQuery.isPending ? (
        <FamilyMemberGridSkeleton />
      ) : profilesQuery.isError ? (
        <FamilyMemberGridError onRetry={() => profilesQuery.refetch()} />
      ) : (
        <FamilyMemberGrid
          profiles={profilesQuery.data}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          onCreateProfile={() => openCreateProfileFlow("empty-state")}
          // Future: route to /family-vault/[profileId]/setup once it exists.
          onContinueSetup={() => {}}
        />
      )}

      <FamilyVaultTrust />

      <CreateProfileWizard
        open={isOpen}
        onClose={closeFlow}
        // Future: persist via createFamilyProfile mutation.
        onComplete={() => {}}
      />
    </div>
  );
}
