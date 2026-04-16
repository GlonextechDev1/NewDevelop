"use client";

import { useState } from "react";

import {
  FamilyMemberGrid,
  FamilyVaultHeader,
  FamilyVaultQuickActions,
  FamilyVaultSummary,
  FamilyVaultTrust,
} from "@/components/family-vault";
import CreateProfileWizard from "@/components/family-vault/CreateProfileWizard";
import type { ViewMode } from "@/components/family-vault/FamilyMemberGrid";
import { useCreateProfileFlow } from "@/hooks/use-create-profile-flow";

export default function FamilyVaultPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  const { openCreateProfileFlow, isOpen, closeFlow } = useCreateProfileFlow({
    onTrigger: (event) => {
      // Future: analytics.track("profile_creation_started", event)
      console.log("[CreateProfile] triggered from:", event.source);
    },
  });

  return (
    <div className="mx-auto w-full max-w-7xl">
      <FamilyVaultHeader
        onCtaClick={() => openCreateProfileFlow("vault-header")}
      />
      <FamilyVaultSummary />
      <FamilyVaultQuickActions
        onAddMember={() => openCreateProfileFlow("vault-quick-action")}
      />
      <FamilyMemberGrid
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onCreateProfile={() => openCreateProfileFlow("empty-state")}
        onContinueSetup={(profileId) => {
          console.log("[ContinueSetup] profile:", profileId);
        }}
      />
      <FamilyVaultTrust />

      <CreateProfileWizard
        open={isOpen}
        onClose={closeFlow}
        onComplete={(data) => {
          console.log("[CreateProfile] completed:", data);
        }}
      />
    </div>
  );
}
