import { Edit3 } from "lucide-react";
import type { ReactNode } from "react";

import type { DetailProfile } from "@/lib/profile-detail/types";

interface DemographicDataCardProps {
  profile: DetailProfile;
}

const ACTIVE_DOT_COLOR = "#1d9e75";

/**
 * Demographic data card — 2-column info grid mirroring the mock.
 */
export default function DemographicDataCard({ profile }: DemographicDataCardProps) {
  const fullName = profile.lastName
    ? `${profile.firstName} ${profile.lastName}`
    : profile.firstName;
  const preferredName = profile.nickname ?? profile.firstName;

  const genderDisplay = formatGender(profile.gender);

  return (
    <section className="rounded-[20px] border border-primary/10 bg-card/70 px-lg py-md">
      <header className="mb-md flex items-center justify-between">
        <h2 className="text-sm font-bold text-foreground">Demographic data</h2>
        <button
          type="button"
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary transition-opacity hover:opacity-80"
        >
          <Edit3 size={12} aria-hidden="true" />
          Edit details
        </button>
      </header>

      <div className="grid gap-x-tight gap-y-0 sm:grid-cols-2">
        <Row label="Legal name" value={fullName} />
        <Row label="Preferred name" value={preferredName} />
        <Row label="Primary language" value="English (US)" />
        <Row label="Marital status" value="Married" />
        <Row
          label="Nexus ID"
          value="882-PX-09"
          valueClassName="font-mono text-xs text-primary"
        />
        <Row label="Occupation" value="Senior Data Architect" />
        <Row label="Gender identity" value={genderDisplay} />
        <Row
          label="Status"
          value={
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-block h-[7px] w-[7px] rounded-full"
                style={{ background: ACTIVE_DOT_COLOR }}
                aria-hidden="true"
              />
              Active
            </span>
          }
        />
      </div>
    </section>
  );
}

interface RowProps {
  label: string;
  value: ReactNode;
  valueClassName?: string;
}

function Row({ label, value, valueClassName }: RowProps) {
  return (
    <div className="border-b border-primary/[0.07] py-2.5 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0">
      <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
        {label}
      </div>
      <div
        className={
          valueClassName ?? "text-[13px] font-semibold text-foreground"
        }
      >
        {value}
      </div>
    </div>
  );
}

function formatGender(gender: DetailProfile["gender"]): string {
  switch (gender) {
    case "female":
      return "Female";
    case "male":
      return "Male";
    case "non-binary":
      return "Non-binary";
    case "prefer-not-to-say":
      return "Prefer not to say";
    default:
      return "Female";
  }
}
