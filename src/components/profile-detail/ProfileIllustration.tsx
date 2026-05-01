import Image from "next/image";

import { cn } from "@/lib/utils";

export type ProfileIllustrationKey =
  | "vault"
  | "activity"
  | "personal-information"
  | "health-basics"
  | "medical-records"
  | "health-timeline"
  | "profile-notes"
  | "shared-access";

const ILLUSTRATION_SRC: Record<ProfileIllustrationKey, string> = {
  vault: "/images/profile/hero-vault.svg",
  activity: "/images/profile/activity-empty.svg",
  "personal-information": "/images/profile/section-personal.svg",
  "health-basics": "/images/profile/section-health.svg",
  "medical-records": "/images/profile/section-records.svg",
  "health-timeline": "/images/profile/section-timeline.svg",
  "profile-notes": "/images/profile/section-notes.svg",
  "shared-access": "/images/profile/section-shared.svg",
};

interface ProfileIllustrationProps {
  name: ProfileIllustrationKey;
  width?: number;
  height?: number;
  className?: string;
}

/**
 * Decorative SVG slot for profile surfaces. Uses next/image for static
 * SVGs under `public/images/profile/`. Always `aria-hidden`.
 */
export default function ProfileIllustration({
  name,
  width = 120,
  height = 96,
  className,
}: ProfileIllustrationProps) {
  const src = ILLUSTRATION_SRC[name];
  return (
    <Image
      src={src}
      alt=""
      width={width}
      height={height}
      aria-hidden="true"
      className={cn("select-none", className)}
      priority={false}
    />
  );
}
