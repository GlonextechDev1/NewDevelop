"use client";

import { ChevronRight, CloudUpload } from "lucide-react";

interface UploadsHeroCardProps {
  profileName: string | null;
  storageUsedPct: number;
  storageUsedLabel: string;
  storageTotalLabel: string;
  needsReviewCount: number;
  todayCount: number;
}

/**
 * Identity-style hero for the Uploads workspace. 3-column composition
 * mirroring the profile overview hero: cloud avatar + identity column +
 * vault-capacity ring panel.
 */
export default function UploadsHeroCard({
  profileName,
  storageUsedPct,
  storageUsedLabel,
  storageTotalLabel,
  needsReviewCount,
  todayCount,
}: UploadsHeroCardProps) {
  const contextLabel = profileName
    ? `Focused on ${profileName}'s records`
    : "General intake queue";

  return (
    <div
      className="grid items-start gap-md rounded-[24px] border border-primary/15 p-lg lg:grid-cols-[auto_minmax(0,1fr)_auto]"
      style={{
        background:
          "linear-gradient(135deg, rgba(0,101,101,0.04) 0%, rgba(255,255,255,0.9) 60%)",
      }}
    >
      <div
        aria-hidden="true"
        className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full text-white shadow-md"
        style={{
          background: "linear-gradient(135deg, #006565, #009898)",
        }}
      >
        <CloudUpload size={32} />
      </div>

      <div className="flex min-w-0 flex-col gap-xs">
        <h1 className="text-[26px] font-extrabold leading-tight tracking-[-0.02em] text-foreground">
          Uploads
        </h1>

        <p className="flex flex-wrap items-center gap-xs text-xs text-muted-foreground">
          <span>Records vault</span>
          <span className="inline-block h-[3px] w-[3px] rounded-full bg-border" aria-hidden="true" />
          <span>{contextLabel}</span>
          <span className="inline-block h-[3px] w-[3px] rounded-full bg-border" aria-hidden="true" />
          <span>{todayCount} added today</span>
        </p>

        <div className="mt-1 flex flex-wrap gap-1.5">
          <span className="rounded-md border border-[#0f6e56]/20 bg-[#e1f5ee] px-[9px] py-[3px] text-[10px] font-bold uppercase tracking-[0.07em] text-[#0f6e56]">
            ✓ AES-256 Encrypted
          </span>
          <span className="rounded-md border border-[#185fa5]/20 bg-[#e6f1fb] px-[9px] py-[3px] text-[10px] font-bold uppercase tracking-[0.07em] text-[#185fa5]">
            ▮ HIPAA-Grade Intake
          </span>
          <span className="rounded-md border border-[#854f0b]/20 bg-[#faeeda] px-[9px] py-[3px] text-[10px] font-bold uppercase tracking-[0.07em] text-[#854f0b]">
            ● {needsReviewCount} need review
          </span>
        </div>

        <p className="mt-1 max-w-[440px] text-xs leading-[1.5] text-muted-foreground">
          Securely transfer medical records, imaging, prescriptions, and lab
          results into your private health vault. All files are scanned, tagged,
          and routed to the right archive.
        </p>
      </div>

      <CapacityPanel
        usedPct={storageUsedPct}
        usedLabel={storageUsedLabel}
        totalLabel={storageTotalLabel}
        needsReviewCount={needsReviewCount}
      />
    </div>
  );
}

/* ── Storage-capacity ring panel ────────────────────────────────────── */

interface CapacityPanelProps {
  usedPct: number;
  usedLabel: string;
  totalLabel: string;
  needsReviewCount: number;
}

function CapacityPanel({
  usedPct,
  usedLabel,
  totalLabel,
  needsReviewCount,
}: CapacityPanelProps) {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const dashLength = (usedPct / 100) * circumference;
  const reviewLabel =
    needsReviewCount > 0
      ? `Review ${needsReviewCount} file${needsReviewCount === 1 ? "" : "s"}`
      : "All caught up";

  return (
    <div
      className="flex w-full min-w-[180px] flex-col gap-[14px] rounded-[20px] p-md text-[#a3f0ef] lg:w-auto"
      style={{
        background: "linear-gradient(160deg, #004b4b 0%, #006565 100%)",
      }}
    >
      <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#a3f0ef]/80">
        Vault capacity
      </p>

      <div className="flex items-center justify-center">
        <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true">
          <circle
            cx="48"
            cy="48"
            r={radius}
            fill="none"
            stroke="rgba(163,240,239,0.15)"
            strokeWidth="8"
          />
          <circle
            cx="48"
            cy="48"
            r={radius}
            fill="none"
            stroke="#00B4D8"
            strokeWidth="8"
            strokeDasharray={`${dashLength} ${circumference}`}
            strokeDashoffset="60"
            strokeLinecap="round"
          />
          <text
            x="48"
            y="44"
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="20"
            fontWeight="800"
            fill="#a3f0ef"
          >
            {usedPct}%
          </text>
          <text
            x="48"
            y="62"
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="9"
            fontWeight="600"
            fill="rgba(163,240,239,0.6)"
          >
            USED
          </text>
        </svg>
      </div>

      <div className="text-center text-[11px] font-semibold text-[#a3f0ef]/85">
        {usedLabel}{" "}
        <span className="text-[#a3f0ef]/55">/ {totalLabel}</span>
      </div>

      <button
        type="button"
        className="flex items-center justify-between gap-sm rounded-[10px] bg-white/10 px-2.5 py-2 text-left transition-colors hover:bg-white/15"
      >
        <span>
          <span className="block text-[10px] font-bold uppercase tracking-[0.06em] text-[#a3f0ef]/70">
            Required action
          </span>
          <span className="mt-0.5 block text-[11px] font-semibold text-[#a3f0ef]">
            {reviewLabel}
          </span>
        </span>
        <ChevronRight size={14} className="text-[#a3f0ef]/60" aria-hidden="true" />
      </button>
    </div>
  );
}
