import type { ReactNode } from "react";

/**
 * Right rail for the profile workspace, recreating the mock's
 * Guardian Elite badge + Recent activity + Access + Suggested next
 * steps panels.
 */
export default function OverviewSidebar() {
  return (
    <>
      <GuardianBadge />
      <RecentActivityCard />
      <AccessCard />
      <SuggestedStepsCard />
    </>
  );
}

/* ── Guardian Elite badge ───────────────────────────────────────────── */

function GuardianBadge() {
  return (
    <div
      className="rounded-[12px] px-tight py-tight"
      style={{ background: "linear-gradient(135deg, #006565, #009898)" }}
    >
      <div className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#a3f0ef]/80">
        Access tier
      </div>
      <div className="mt-0.5 text-[15px] font-extrabold text-[#a3f0ef]">
        Guardian Elite
      </div>
      <div className="mt-0.5 text-[10px] text-[#a3f0ef]/70">
        Full vault access · Verified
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

const ACTIVITIES: ActivityItem[] = [
  {
    title: "Lab results uploaded",
    time: "Today, 9:14 AM · Blood panel",
    tone: "ok",
  },
  {
    title: "Provider request pending",
    time: "Yesterday · Dr. Chen, Cardiology",
    tone: "amber",
  },
  { title: "Profile shared", time: "Apr 28 · Nexus Clinic SF", tone: "blue" },
  {
    title: "Prescription renewed",
    time: "Apr 26 · Lisinopril 10mg",
    tone: "ok",
  },
];

const ACTIVITY_DOT_COLOR: Record<ActivityItem["tone"], string> = {
  ok: "#1d9e75",
  amber: "#ba7517",
  blue: "#185fa5",
};

function RecentActivityCard() {
  return (
    <SidePanel
      title="Recent activity"
      headerLink={<>Show more ›</>}
    >
      {ACTIVITIES.map((item, idx) => (
        <div
          key={item.title}
          className={`flex gap-2.5 py-2.5 ${
            idx < ACTIVITIES.length - 1
              ? "border-b border-primary/[0.07]"
              : ""
          }`}
        >
          <span
            className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full"
            style={{ background: ACTIVITY_DOT_COLOR[item.tone] }}
            aria-hidden="true"
          />
          <div>
            <div className="text-xs font-semibold text-foreground">
              {item.title}
            </div>
            <div className="mt-0.5 text-[10px] text-muted-foreground">
              {item.time}
            </div>
          </div>
        </div>
      ))}
    </SidePanel>
  );
}

/* ── Access ─────────────────────────────────────────────────────────── */

interface AccessRow {
  key: string;
  value: string;
  tone?: "teal" | "amber";
}

const ACCESS_ROWS: AccessRow[] = [
  { key: "Session", value: "Signed in", tone: "teal" },
  { key: "Device", value: "This browser" },
  { key: "Linked providers", value: "4 active" },
  { key: "Pending requests", value: "1 pending", tone: "amber" },
];

function AccessCard() {
  return (
    <SidePanel title="Access">
      {ACCESS_ROWS.map((row, idx) => (
        <div
          key={row.key}
          className={`flex items-center justify-between py-2 ${
            idx < ACCESS_ROWS.length - 1
              ? "border-b border-primary/[0.07]"
              : ""
          }`}
        >
          <span className="text-[11px] text-muted-foreground">{row.key}</span>
          <span
            className={
              row.tone === "teal"
                ? "text-[11px] font-semibold text-primary"
                : row.tone === "amber"
                  ? "text-[11px] font-semibold text-[#854f0b]"
                  : "text-[11px] font-semibold text-foreground"
            }
          >
            {row.value}
          </span>
        </div>
      ))}
    </SidePanel>
  );
}

/* ── Suggested next steps ───────────────────────────────────────────── */

interface SuggestedStep {
  title: string;
  meta: string;
}

const SUGGESTED: SuggestedStep[] = [
  { title: "Upload immunization record", meta: "Keep your vault current" },
  { title: "Add allergy information", meta: "Health basics · 2 min" },
  { title: "Update biometric scan", meta: "Required · Integrity score" },
];

function SuggestedStepsCard() {
  return (
    <SidePanel title="Suggested next steps">
      <div className="flex flex-col gap-2">
        {SUGGESTED.map((step) => (
          <button
            key={step.title}
            type="button"
            className="rounded-[10px] border border-primary/[0.12] bg-primary/[0.04] px-tight py-2.5 text-left transition-colors hover:bg-primary/[0.07]"
          >
            <div className="text-[11px] font-semibold text-foreground">
              {step.title}
            </div>
            <div className="mt-0.5 text-[10px] text-muted-foreground">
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
    <section className="rounded-[20px] border border-primary/10 bg-card/70 px-md py-2">
      <header className="mb-2 flex items-center justify-between pt-2">
        <h2 className="text-sm font-bold text-foreground">{title}</h2>
        {headerLink && (
          <button
            type="button"
            className="text-[11px] font-semibold text-primary transition-opacity hover:opacity-80"
          >
            {headerLink}
          </button>
        )}
      </header>
      <div className="pb-2">{children}</div>
    </section>
  );
}
