import Link from "next/link";
import type { ReactNode } from "react";

import { ROUTES } from "@/config/routes";
import type { DetailProfile } from "@/lib/profile-detail/types";

import ProfileScreenTabNav from "./ProfileScreenTabNav";

function formatProfileBreadcrumbName(profile: DetailProfile): string {
  if (profile.lastName) {
    return `${profile.firstName} ${profile.lastName}`;
  }
  return profile.firstName;
}

interface ProfileWorkspaceShellProps {
  profile: DetailProfile;
  children: ReactNode;
  /** Right column (Recent activity, access ledger). Shown on xl+ when provided. */
  rightRail?: ReactNode;
}

/**
 * Stitch-aligned profile workspace: kicker, breadcrumb, tab nav to
 * dedicated segment screens, optional right rail.
 */
export default function ProfileWorkspaceShell({
  profile,
  children,
  rightRail,
}: ProfileWorkspaceShellProps) {
  const name = formatProfileBreadcrumbName(profile);

  return (
    <div className="w-full">
      <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
        Health vault
      </p>

      <nav
        aria-label="Breadcrumb"
        className="mb-tight flex flex-wrap items-center gap-sm text-sm font-medium text-foreground-secondary"
      >
        <span className="flex items-center gap-sm">
          <Link
            href={ROUTES.familyVault}
            className="transition-colors hover:text-secondary"
          >
            Family vault
          </Link>
          <span aria-hidden="true" className="text-muted-foreground">
            &rsaquo;
          </span>
          <span aria-current="page" className="font-semibold text-foreground">
            {name}
          </span>
        </span>
      </nav>

      <ProfileScreenTabNav profileId={profile.id} />

      <div
        className={
          rightRail
            ? "grid gap-xl xl:grid-cols-[minmax(0,1fr)_300px]"
            : "flex flex-col"
        }
      >
        <div className="min-w-0">{children}</div>
        {rightRail && (
          <aside
            aria-label="Profile activity and access"
            className="flex min-w-0 flex-col gap-lg xl:sticky xl:top-[calc(var(--protected-topnav-height,4rem)+1rem)] xl:self-start"
          >
            {rightRail}
          </aside>
        )}
      </div>
    </div>
  );
}
