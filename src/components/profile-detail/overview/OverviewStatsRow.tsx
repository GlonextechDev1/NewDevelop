import type { DetailProfile } from "@/lib/profile-detail/types";

interface OverviewStatsRowProps {
  profile: DetailProfile;
}

const ACTIVE_DOT_COLOR = "#1d9e75";

/**
 * 5-column stat strip — Nexus ID, Documents, Blood type, Active meds,
 * Status. Borders between cells match the design mock.
 */
export default function OverviewStatsRow({ profile }: OverviewStatsRowProps) {
  const medCount = profile.medications?.length ?? 3;
  const firstMed = profile.medications?.[0] ?? "Lisinopril";
  const otherMeds = Math.max(medCount - 1, 0);

  return (
    <div className="grid grid-cols-2 overflow-hidden rounded-[16px] border border-primary/10 bg-card/70 sm:grid-cols-3 lg:grid-cols-5">
      <Stat
        label="Nexus ID"
        valueClassName="font-mono text-[13px] font-bold text-primary"
        value="882-PX-09"
      />
      <Stat label="Documents" value="24" sub="records" />
      <Stat
        label="Blood type"
        value="O-"
        valueClassName="text-[#ba1a1a] font-extrabold"
        sub="O Negative"
      />
      <Stat
        label="Active meds"
        value={String(medCount)}
        sub={otherMeds > 0 ? `${firstMed} +${otherMeds}` : firstMed}
        subBold
      />
      <Stat
        label="Status"
        valueClassName="text-[13px] font-bold text-foreground flex items-center justify-center gap-1.5"
        value={
          <>
            <span
              className="inline-block h-[7px] w-[7px] rounded-full"
              style={{ background: ACTIVE_DOT_COLOR }}
              aria-hidden="true"
            />
            Active
          </>
        }
      />
    </div>
  );
}

interface StatProps {
  label: string;
  value: React.ReactNode;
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
