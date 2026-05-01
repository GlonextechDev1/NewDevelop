"use client";

import { CheckCircle2, UserCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { type KeyboardEvent, useId, useRef } from "react";

import { stockProfileAvatarForId } from "@/components/family-vault/stockProfileAvatar";
import { ROUTES } from "@/config/routes";
import { SEEDED_FAMILY_PROFILES_DTO } from "@/lib/api/_mocks/family-profile-fixtures";
import { toFamilyProfile } from "@/lib/mappers/family-profile";
import { cn } from "@/lib/utils";

import { UPLOADS_COPY } from "../uploads-copy";
import { UploadStepHelpCallout } from "./UploadStepHelpCallout";

const help = UPLOADS_COPY.uploadRecord.help;

export const UPLOAD_PROFILE_OPTIONS = SEEDED_FAMILY_PROFILES_DTO.map(
  toFamilyProfile,
).filter((profile) => !profile.isLocked);

export function UploadProfileStep({
  selectedProfileId,
  onProfileChange,
}: {
  selectedProfileId: string | null;
  onProfileChange: (profileId: string | null) => void;
}) {
  const groupLabelId = useId();
  const groupHintId = useId();
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const selectedProfile =
    UPLOAD_PROFILE_OPTIONS.find(
      (profile) => profile.id === selectedProfileId,
    ) ?? null;
  const selectedIndex = Math.max(
    0,
    UPLOAD_PROFILE_OPTIONS.findIndex(
      (profile) => profile.id === selectedProfileId,
    ),
  );

  function focusOption(index: number) {
    const next = UPLOAD_PROFILE_OPTIONS[index];
    if (!next) return;
    onProfileChange(next.id);
    optionRefs.current[index]?.focus();
  }

  function handleProfileKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const last = UPLOAD_PROFILE_OPTIONS.length - 1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      focusOption(index === last ? 0 : index + 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      focusOption(index === 0 ? last : index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusOption(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusOption(last);
    }
  }

  return (
    <div className="space-y-md">
      <p className="text-foreground-secondary text-xs leading-relaxed sm:text-sm">
        {UPLOADS_COPY.uploadRecord.profileStepIntro}
      </p>
      <UploadStepHelpCallout icon={UserCircle} title={help.profileTitle}>
        <ul className="list-inside list-disc space-y-1">
          {help.profileTips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </UploadStepHelpCallout>
      <div>
        <p
          id={groupLabelId}
          className="text-foreground-secondary text-xs font-bold"
        >
          Choose a Family Vault profile
        </p>
        <p
          id={groupHintId}
          className="text-foreground-secondary mt-1 text-xs leading-relaxed font-medium"
        >
          Use Tab to enter the profile list, then use arrow keys, Home, or End
          to move between profiles.
        </p>
      </div>
      <div
        className="gap-sm grid sm:grid-cols-2 lg:grid-cols-3"
        role="radiogroup"
        aria-labelledby={groupLabelId}
        aria-describedby={groupHintId}
      >
        {UPLOAD_PROFILE_OPTIONS.map((profile, index) => {
          const selected = profile.id === selectedProfileId;
          const optionDescriptionId = `${groupLabelId}-${profile.id}-description`;
          return (
            <button
              key={profile.id}
              ref={(node) => {
                optionRefs.current[index] = node;
              }}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-describedby={optionDescriptionId}
              tabIndex={
                selected || (!selectedProfileId && index === selectedIndex)
                  ? 0
                  : -1
              }
              onClick={() => onProfileChange(profile.id)}
              onKeyDown={(event) => handleProfileKeyDown(event, index)}
              className={cn(
                "group p-sm focus-visible:outline-primary gap-sm flex min-h-[7.5rem] items-start rounded-2xl border text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2",
                selected
                  ? "border-primary/45 bg-primary/[0.07] shadow-sm"
                  : "border-border/70 bg-card/80 hover:border-primary/25 hover:bg-primary/[0.03] hover:-translate-y-0.5",
              )}
            >
              <span className="bg-primary/10 ring-primary/10 relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl ring-1">
                {profile.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profile.avatarUrl}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Image
                    src={stockProfileAvatarForId(profile.id)}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="gap-xs flex items-start justify-between">
                  <span className="text-foreground block truncate text-sm font-bold">
                    {profile.name}
                  </span>
                  {selected && (
                    <CheckCircle2
                      size={18}
                      className="text-primary shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </span>
                <span
                  id={optionDescriptionId}
                  className="text-foreground-secondary mt-1 block text-xs leading-relaxed"
                >
                  {profile.relationship}
                  {profile.guardianName
                    ? ` · Guardian: ${profile.guardianName}`
                    : ""}
                </span>
                <span className="text-muted-foreground mt-xs block text-[11px] font-semibold">
                  {profile.recordCount} records
                </span>
              </span>
            </button>
          );
        })}
      </div>
      <div
        className={cn(
          "p-md rounded-2xl border",
          selectedProfile
            ? "border-primary/30 bg-primary/[0.06]"
            : "border-warning/30 bg-warning/10",
        )}
      >
        {selectedProfile ? (
          <div className="gap-sm flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="gap-sm flex min-w-0 items-center">
              <span className="bg-primary flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white">
                <CheckCircle2 size={18} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-muted-foreground text-[10px] font-bold tracking-[0.14em] uppercase">
                  Assigned destination
                </p>
                <p className="text-foreground truncate text-sm font-bold">
                  {selectedProfile.name}
                  <span className="text-foreground-secondary font-semibold">
                    {" "}
                    · {selectedProfile.relationship}
                  </span>
                </p>
              </div>
            </div>
            <div className="gap-sm flex flex-wrap items-center">
              <Link
                href={ROUTES.familyVaultProfile(selectedProfile.id)}
                className="text-primary text-sm font-semibold underline-offset-2 hover:underline"
              >
                {UPLOADS_COPY.uploadRecord.profileViewProfile}
              </Link>
              <button
                type="button"
                onClick={() => onProfileChange(null)}
                className="text-foreground-secondary hover:text-foreground text-sm font-semibold underline-offset-2 hover:underline"
              >
                Use general intake
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="text-warning text-[10px] font-bold tracking-[0.14em] uppercase">
              No profile assigned yet
            </p>
            <p className="text-foreground-secondary text-sm leading-relaxed">
              {UPLOADS_COPY.uploadRecord.profileGeneralIntake}
            </p>
            <div className="mt-md">
              <Link
                href={ROUTES.familyVault}
                className="text-primary text-sm font-semibold underline-offset-2 hover:underline"
              >
                {UPLOADS_COPY.uploadRecord.profileViewFamilyVault}
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
