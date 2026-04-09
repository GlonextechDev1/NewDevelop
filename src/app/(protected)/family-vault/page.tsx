"use client";

import { Users } from "lucide-react";

import EmptyState from "@/components/ui/EmptyState";
import PageShell from "@/components/ui/PageShell";

function FamilyIllustration() {
  return (
    <svg
      width="120"
      height="80"
      viewBox="0 0 120 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="36" cy="28" r="14" className="fill-teal-pale" />
      <circle cx="36" cy="28" r="8" className="fill-teal-light/40" />
      <circle cx="60" cy="22" r="16" className="fill-teal-pale" />
      <circle cx="60" cy="22" r="10" className="fill-teal-light/40" />
      <circle cx="84" cy="28" r="14" className="fill-teal-pale" />
      <circle cx="84" cy="28" r="8" className="fill-teal-light/40" />
      <rect x="20" y="48" width="80" height="8" rx="4" className="fill-teal-pale" />
      <rect x="35" y="62" width="50" height="6" rx="3" className="fill-teal-pale/60" />
    </svg>
  );
}

export default function FamilyVaultPage() {
  return (
    <PageShell
      title="Family Vault"
      description="Manage health profiles for your family members."
    >
      <EmptyState
        icon={Users}
        illustration={<FamilyIllustration />}
        title="No family members yet"
        message="Add your family members to manage their health records in one secure vault. Each member gets their own profile and document storage."
        ctaLabel="Add Member"
        ctaAction={() => {}}
      />
    </PageShell>
  );
}
