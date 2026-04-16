"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { LayoutGrid, List } from "lucide-react";

import FamilyProfileCard, {
  type FamilyProfile,
} from "@/components/family-vault/FamilyProfileCard";
import FamilyProfileListRow from "@/components/family-vault/FamilyProfileListRow";
import FamilyVaultEmptyState from "@/components/family-vault/FamilyVaultEmptyState";
import IncompleteSetupBanner, {
  type IncompleteProfileSummary,
} from "@/components/family-vault/IncompleteSetupBanner";
import { ViewToggle, type ViewOption } from "@/components/ui/ViewToggle";
import { fadeInUp, stagger } from "@/lib/motion";

/* ── View Mode ──────────────────────────────────────────────────────────── */

export type ViewMode = "grid" | "list";

const VIEW_OPTIONS: ViewOption<ViewMode>[] = [
  { value: "grid", icon: LayoutGrid, label: "Grid view" },
  { value: "list", icon: List, label: "List view" },
];

/* ── Mock Data ───────────────────────────────────────────────────────────── */

const FAMILY_PROFILES: FamilyProfile[] = [
  {
    id: "self",
    name: "You",
    relationship: "Primary Account",
    profileType: "self",
    age: 34,
    avatarInitials: "ME",
    avatarGradient:
      "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
    status: "active",
    independenceStatus: "full-access",
    lastActivity: "Blood work results uploaded",
    lastActivityDate: "2 hours ago",
    recordCount: 24,
    activePlans: 2,
    group: "household",
    sharedWith: 2,
  },
  {
    id: "sophia",
    name: "Sophia Williams",
    relationship: "Daughter",
    profileType: "child",
    age: 8,
    dob: "Sep 2017",
    avatarInitials: "SW",
    avatarGradient:
      "linear-gradient(135deg, var(--color-trust), var(--color-primary))",
    status: "attention",
    independenceStatus: "full-access",
    lastActivity: "Dental check-up due Apr 22",
    lastActivityDate: "Upcoming",
    recordCount: 12,
    activePlans: 3,
    group: "dependents",
    alerts: 1,
    guardianName: "You",
  },
  {
    id: "james",
    name: "James Williams",
    relationship: "Spouse",
    profileType: "spouse",
    age: 36,
    avatarInitials: "JW",
    avatarGradient:
      "linear-gradient(135deg, var(--color-secondary), var(--color-trust))",
    status: "stable",
    independenceStatus: "shared-access",
    lastActivity: "Annual physical completed",
    lastActivityDate: "1 week ago",
    recordCount: 18,
    activePlans: 1,
    group: "household",
    sharedWith: 1,
  },
  {
    id: "margaret",
    name: "Margaret Davis",
    relationship: "Mother",
    profileType: "care-managed",
    age: 67,
    dob: "Mar 1959",
    avatarInitials: "MD",
    avatarGradient:
      "linear-gradient(135deg, var(--color-accent), var(--color-secondary))",
    status: "active",
    independenceStatus: "view-only",
    lastActivity: "Cardiology follow-up notes added",
    lastActivityDate: "3 days ago",
    recordCount: 31,
    activePlans: 4,
    group: "elderly-care",
    sharedWith: 3,
    managedBy: "You",
  },
  {
    id: "baby-liam",
    name: "Liam Williams",
    relationship: "Son",
    profileType: "child",
    age: 2,
    dob: "Jan 2024",
    avatarInitials: "LW",
    avatarGradient:
      "linear-gradient(135deg, var(--color-trust), var(--color-accent))",
    status: "new",
    isIncomplete: true,
    completionPercent: 40,
    lastActivity: "",
    lastActivityDate: "",
    recordCount: 0,
    activePlans: 0,
    group: "dependents",
    guardianName: "You",
  },
  {
    id: "uncle-robert",
    name: "Robert Williams",
    relationship: "Uncle",
    profileType: "dependent",
    age: 58,
    avatarInitials: "RW",
    avatarGradient:
      "linear-gradient(135deg, var(--color-secondary), var(--color-primary))",
    status: "inactive",
    isLocked: true,
    lockReason: "Pending family verification",
    lastActivity: "",
    lastActivityDate: "",
    recordCount: 0,
    activePlans: 0,
    group: "extended",
  },
  {
    id: "son-ethan",
    name: "Ethan Williams",
    relationship: "Son",
    profileType: "child",
    age: 12,
    dob: "Jun 2013",
    avatarInitials: "EW",
    avatarGradient:
      "linear-gradient(135deg, var(--color-primary), var(--color-trust))",
    status: "active",
    independenceStatus: "full-access",
    lastActivity: "Vaccination record added",
    lastActivityDate: "5 days ago",
    recordCount: 0,
    activePlans: 1,
    group: "dependents",
    guardianName: "You",
  },
];

/* ── Component ───────────────────────────────────────────────────────────── */

export interface FamilyMemberGridProps {
  profiles?: FamilyProfile[];
  viewMode?: ViewMode;
  onViewModeChange?: (mode: ViewMode) => void;
  onQuickAction?: (action: string, profileId: string) => void;
  onCreateProfile?: () => void;
  onContinueSetup?: (profileId: string) => void;
}

export default function FamilyMemberGrid({
  profiles = FAMILY_PROFILES,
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
        className="mb-md flex items-end justify-between"
      >
        <div>
          <h2 className="text-base font-bold text-foreground">
            Family Profiles
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {isEmpty
              ? "Get started by adding your first family member."
              : "Tap any profile to view their complete health world."}
          </p>
        </div>
        {!isEmpty && onViewModeChange && (
          <ViewToggle
            options={VIEW_OPTIONS}
            value={viewMode}
            onChange={onViewModeChange}
            layoutId="family-profiles-view-toggle"
          />
        )}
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
              className="grid gap-md grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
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
