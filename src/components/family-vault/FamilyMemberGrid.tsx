"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { LayoutGrid, List } from "lucide-react";

import FamilyProfileCard, {
  type FamilyProfile,
} from "@/components/family-vault/FamilyProfileCard";
import FamilyProfileListRow from "@/components/family-vault/FamilyProfileListRow";
import FamilyVaultEmptyState from "@/components/family-vault/FamilyVaultEmptyState";
import {
  familyVaultGridClass,
  FamilyVaultSectionHeader,
} from "@/components/family-vault/FamilyVaultLayout";
import IncompleteSetupBanner, {
  type IncompleteProfileSummary,
} from "@/components/family-vault/IncompleteSetupBanner";
import { type ViewOption, ViewToggle } from "@/components/ui/ViewToggle";
import { fadeInUp, stagger } from "@/lib/motion";

/* ── View Mode ──────────────────────────────────────────────────────────── */

export type ViewMode = "grid" | "list";

const VIEW_OPTIONS: ViewOption<ViewMode>[] = [
  { value: "grid", icon: LayoutGrid, label: "Grid view" },
  { value: "list", icon: List, label: "List view" },
];

/* ── Component ───────────────────────────────────────────────────────────── */

/**
 * `profiles` is **required**. Loading and error states are owned by the
 * page (`useFamilyProfiles` from `@/lib/queries/family-profile`) so the
 * grid stays a pure presentational component. The previous inline
 * `FAMILY_PROFILES` constant moved to
 * `src/lib/api/_mocks/family-profile-fixtures.ts` (snake_case DTO
 * shape) and is served via the API boundary like every other read.
 */
export interface FamilyMemberGridProps {
  profiles: FamilyProfile[];
  viewMode?: ViewMode;
  onViewModeChange?: (mode: ViewMode) => void;
  onQuickAction?: (action: string, profileId: string) => void;
  onCreateProfile?: () => void;
  onContinueSetup?: (profileId: string) => void;
}

export default function FamilyMemberGrid({
  profiles,
  viewMode = "grid",
  onViewModeChange,
  onQuickAction,
  onCreateProfile,
  onContinueSetup,
}: FamilyMemberGridProps) {
  const isEmpty = profiles.length === 0;

  const incompleteProfiles: IncompleteProfileSummary[] = profiles
    .filter((p) => p.isIncomplete === true)
    .map((p) => ({
      id: p.id,
      name: p.name,
      avatarInitials: p.avatarInitials,
      avatarGradient: p.avatarGradient,
      completionPercent: p.completionPercent ?? 0,
      missingFields: [],
    }));

  return (
    <motion.section
      aria-label="Family members"
      variants={stagger(80)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className="mb-xl"
    >
      {/* ── Section Header ──────────────────────────────────────────── */}
      <motion.div
        variants={fadeInUp}
      >
        <FamilyVaultSectionHeader
          title="Family Profiles"
          description={
            isEmpty
              ? "Get started by adding your first family member."
              : "Tap any profile to view their complete health world."
          }
          actions={
            !isEmpty && onViewModeChange ? (
              <ViewToggle
                options={VIEW_OPTIONS}
                value={viewMode}
                onChange={onViewModeChange}
                layoutId="family-profiles-view-toggle"
              />
            ) : undefined
          }
        />
      </motion.div>

      {/* ── Incomplete Setup Banner ────────────────────────────────── */}
      {!isEmpty && incompleteProfiles.length > 0 && (
        <IncompleteSetupBanner
          profiles={incompleteProfiles}
          onContinueSetup={onContinueSetup}
        />
      )}

      {/* ── Empty State ─────────────────────────────────────────────── */}
      {isEmpty ? (
        <FamilyVaultEmptyState onCreateProfile={onCreateProfile} />
      ) : (
      /* ── Layout Container ────────────────────────────────────────── */
      <LayoutGroup>
        <AnimatePresence mode="wait" initial={false}>
          {viewMode === "grid" ? (
            <motion.div
              key="grid"
              variants={fadeInUp}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              role="list"
              className={familyVaultGridClass}
            >
              {profiles.map((profile, i) => (
                <div key={profile.id} role="listitem">
                  <FamilyProfileCard
                    profile={profile}
                    onQuickAction={onQuickAction}
                    animationIndex={i}
                  />
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="list"
              variants={fadeInUp}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              role="list"
              className="flex flex-col gap-xs"
            >
              {profiles.map((profile) => (
                <div key={profile.id} role="listitem">
                  <FamilyProfileListRow
                    profile={profile}
                    onQuickAction={onQuickAction}
                  />
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </LayoutGroup>
      )}
    </motion.section>
  );
}
