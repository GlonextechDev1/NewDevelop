import { Award, Lock, ShieldCheck } from "lucide-react";

const BADGES = [
  { icon: ShieldCheck, label: "HIPAA Compliant" },
  { icon: Lock, label: "SOC-2 Type II" },
  { icon: Award, label: "ISO 27001" },
];

export default function TrustSection() {
  return (
    <section className="border-border bg-background border-t px-6 py-14">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-7">
        <p className="text-muted-foreground text-[11px] font-semibold tracking-[0.12em] uppercase">
          Trusted by clinical institutions nationwide
        </p>
        <div className="flex flex-wrap items-center justify-center gap-10 max-sm:gap-6">
          {BADGES.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="text-foreground-secondary hover:text-secondary flex items-center gap-2 text-[13px] font-semibold tracking-wider transition-colors"
            >
              <Icon size={16} className="text-secondary shrink-0" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
