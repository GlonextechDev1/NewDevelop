"use client";

import type { ReactNode } from "react";

interface UploadsStatsRowProps {
  totalUploads: number;
  pendingReview: number;
  thisWeek: number;
  storageUsedLabel: string;
  isLive: boolean;
}

const ACTIVE_DOT_COLOR = "#1d9e75";

/**
 * 5-stat strip mirroring the overview pattern — Total uploads, Pending
 * review, This week, Storage used, Status.
 */
export default function UploadsStatsRow({
  totalUploads,
  pendingReview,
  thisWeek,
  storageUsedLabel,
  isLive,
}: UploadsStatsRowProps) {
  return (
    <div className="grid grid-cols-2 overflow-hidden rounded-[16px] border border-primary/10 bg-card/70 sm:grid-cols-3 lg:grid-cols-5">
      <Stat label="Total uploads" value={String(totalUploads)} sub="all profiles" />
      <Stat
        label="Pending review"
        value={String(pendingReview)}
        sub={pendingReview > 0 ? "needs attention" : "clear"}
        valueClassName={
          pendingReview > 0
            ? "text-[20px] font-extrabold leading-tight text-[#ba7517]"
            : undefined
        }
        subBold={pendingReview > 0}
      />
      <Stat
        label="This week"
        value={`+${thisWeek}`}
        sub="new records"
        valueClassName="text-[20px] font-extrabold leading-tight text-primary"
      />
      <Stat
        label="Storage used"
        value={storageUsedLabel}
        sub="of plan limit"
      />
      <Stat
        label="Status"
        valueClassName="text-[13px] font-bold text-foreground flex items-center justify-center gap-1.5"
        value={
          <>
            <span
              className="inline-block h-[7px] w-[7px] rounded-full"
              style={{
                background: isLive ? ACTIVE_DOT_COLOR : "#bec9c8",
              }}
              aria-hidden="true"
            />
            {isLive ? "Live" : "Idle"}
          </>
        }
      />
    </div>
  );
}

interface StatProps {
  label: string;
  value: ReactNode;
  sub?: string;
  subBold?: boolean;
  valueClassName?: string;
}

function Stat({ label, value, sub, subBold = false, valueClassName }: StatProps) {
  return (
    <div className="border-b border-r border-primary/10 px-[14px] py-md text-center last:border-r-0 sm:border-b-0">
      <div className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
        {label}
      </div>
      <div
        className={
          valueClassName ??
          "text-[20px] font-extrabold leading-tight text-foreground"
        }
      >
        {value}
      </div>
      {sub && (
        <div
          className={`mt-0.5 text-[11px] ${
            subBold ? "font-semibold text-foreground" : "text-muted-foreground"
          }`}
        >
          {sub}
        </div>
      )}
    </div>
  );
}
