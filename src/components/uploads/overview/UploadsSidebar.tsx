"use client";

import type { ReactNode } from "react";

import {
  CATEGORY_OPTIONS,
  formatUploadCategory,
  type UploadCategory,
} from "../uploads-copy";

export interface UploadsSidebarProps {
  storageUsedLabel: string;
  storageTotalLabel: string;
  categoryCounts: Record<UploadCategory, number>;
  onSuggestedAction: (id: string) => void;
}

/**
 * Right rail for Uploads — Storage tier badge + Recent activity +
 * Categories + Suggested next steps. Mirrors the overview sidebar.
 */
export default function UploadsSidebar({
  storageUsedLabel,
  storageTotalLabel,
  categoryCounts,
  onSuggestedAction,
}: UploadsSidebarProps) {
  return (
    <>
      <StorageTierBadge used={storageUsedLabel} total={storageTotalLabel} />
      <RecentActivityCard />
      <CategoryBreakdownCard counts={categoryCounts} />
      <SuggestedStepsCard onAction={onSuggestedAction} />
    </>
  );
}

/* ── Storage tier badge ─────────────────────────────────────────────── */

function StorageTierBadge({ used, total }: { used: string; total: string }) {
  return (
    <div
      className="px-tight py-tight rounded-[12px]"
      style={{ background: "linear-gradient(135deg, #006565, #009898)" }}
    >
      <div className="text-[9px] font-bold tracking-[0.1em] text-[#a3f0ef]/80 uppercase">
        Storage tier
      </div>
      <div className="mt-0.5 text-[15px] font-extrabold text-[#a3f0ef]">
        Pro Vault
      </div>
      <div className="mt-0.5 text-[10px] text-[#a3f0ef]/70">
        {used} / {total} · AES-256 Encrypted
      </div>
    </div>
  );
}

/* ── Recent activity ────────────────────────────────────────────────── */

interface ActivityItem {
  title: string;
  time: string;
  tone: "ok" | "amber" | "blue";
}

const ACTIVITY: ActivityItem[] = [
  {
    title: "Lab results uploaded",
    time: "Today, 9:14 AM · Sophia",
    tone: "ok",
  },
  {
    title: "MRI imaging in review",
    time: "Today · Lumbar spine",
    tone: "amber",
  },
  {
    title: "Insurance card archived",
    time: "Apr 24 · Daniel",
    tone: "blue",
  },
  {
    title: "Discharge summary failed",
    time: "Apr 21 · Retry available",
    tone: "amber",
  },
];

const ACTIVITY_DOT_COLOR: Record<ActivityItem["tone"], string> = {
  ok: "#1d9e75",
  amber: "#ba7517",
  blue: "#185fa5",
};

function RecentActivityCard() {
  return (
    <SidePanel title="Recent activity" headerLink={<>Show more ›</>}>
      {ACTIVITY.map((item, idx) => (
        <div
          key={item.title}
          className={`flex gap-2.5 py-2.5 ${
            idx < ACTIVITY.length - 1 ? "border-primary/[0.07] border-b" : ""
          }`}
        >
          <span
            className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full"
            style={{ background: ACTIVITY_DOT_COLOR[item.tone] }}
            aria-hidden="true"
          />
          <div>
            <div className="text-foreground text-xs font-semibold">
              {item.title}
            </div>
            <div className="text-muted-foreground mt-0.5 text-[10px]">
              {item.time}
            </div>
          </div>
        </div>
      ))}
    </SidePanel>
  );
}

/* ── Category breakdown ─────────────────────────────────────────────── */

const CATEGORY_ORDER: UploadCategory[] = CATEGORY_OPTIONS.map(
  (option) => option.value,
);

function CategoryBreakdownCard({
  counts,
}: {
  counts: Record<UploadCategory, number>;
}) {
  return (
    <SidePanel title="By category">
      {CATEGORY_ORDER.slice(0, 6).map((category, idx) => (
        <div
          key={category}
          className={`flex items-center justify-between py-2 ${
            idx < Math.min(CATEGORY_ORDER.length, 6) - 1
              ? "border-primary/[0.07] border-b"
              : ""
          }`}
        >
          <span className="text-muted-foreground text-[11px]">
            {formatUploadCategory(category)}
          </span>
          <span className="text-foreground text-[11px] font-semibold">
            {counts[category] ?? 0}
          </span>
        </div>
      ))}
    </SidePanel>
  );
}

/* ── Suggested next steps ───────────────────────────────────────────── */

interface SuggestedStep {
  id: string;
  title: string;
  meta: string;
}

const SUGGESTED: SuggestedStep[] = [
  {
    id: "immunization",
    title: "Upload immunization record",
    meta: "Keep your vault current",
  },
  {
    id: "ehr",
    title: "Connect provider EHR",
    meta: "One-time intake setup · 5 min",
  },
  {
    id: "biometric",
    title: "Verify biometric scan",
    meta: "Required · Integrity score",
  },
];

function SuggestedStepsCard({ onAction }: { onAction: (id: string) => void }) {
  return (
    <SidePanel title="Suggested next steps">
      <div className="flex flex-col gap-2">
        {SUGGESTED.map((step) => (
          <button
            key={step.id}
            type="button"
            onClick={() => onAction(step.id)}
            className="border-primary/[0.12] bg-primary/[0.04] px-tight hover:bg-primary/[0.07] rounded-[10px] border py-2.5 text-left transition-colors"
          >
            <div className="text-foreground text-[11px] font-semibold">
              {step.title}
            </div>
            <div className="text-muted-foreground mt-0.5 text-[10px]">
              {step.meta}
            </div>
          </button>
        ))}
      </div>
    </SidePanel>
  );
}

/* ── Side panel shell ───────────────────────────────────────────────── */

interface SidePanelProps {
  title: string;
  headerLink?: ReactNode;
  children: ReactNode;
}

function SidePanel({ title, headerLink, children }: SidePanelProps) {
  return (
    <section className="border-primary/10 bg-card/70 px-md rounded-[20px] border py-2">
      <header className="mb-2 flex items-center justify-between pt-2">
        <h2 className="text-foreground text-sm font-bold">{title}</h2>
        {headerLink && (
          <button
            type="button"
            className="text-primary text-[11px] font-semibold transition-opacity hover:opacity-80"
          >
            {headerLink}
          </button>
        )}
      </header>
      <div className="pb-2">{children}</div>
    </section>
  );
}
