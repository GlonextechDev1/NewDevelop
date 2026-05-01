import { AlertTriangle, type LucideIcon, Mail, MapPin, Phone, Users } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Contact information + Registered address — 2-up grid matching the mock.
 */
export default function ContactAndAddressCards() {
  return (
    <div className="grid gap-tight md:grid-cols-2">
      <ContactInformationCard />
      <RegisteredAddressCard />
    </div>
  );
}

/* ── Contact card ───────────────────────────────────────────────────── */

function ContactInformationCard() {
  return (
    <article className="rounded-[14px] border border-primary/10 bg-primary/[0.03] px-md py-tight">
      <h3 className="mb-2.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-primary">
        <Users size={13} className="text-primary" aria-hidden="true" />
        Contact information
      </h3>
      <ContactRow
        icon={Mail}
        label="Primary email"
        value="s.williams.nexus@secure.net"
      />
      <ContactRow icon={Phone} label="Mobile phone" value="+1 (555) 019-8372" />
      <ContactRow
        icon={AlertTriangle}
        label="Emergency contact"
        value={
          <>
            <span className="block">James Williams (Spouse)</span>
            <span className="mt-0.5 block text-[11px] text-muted-foreground">
              +1 (555) 019-8833
            </span>
          </>
        }
      />
    </article>
  );
}

interface ContactRowProps {
  icon: LucideIcon;
  label: string;
  value: ReactNode;
}

function ContactRow({ icon: Icon, label, value }: ContactRowProps) {
  return (
    <div className="mb-2 flex items-start gap-2.5 last:mb-0">
      <span className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-lg bg-primary/[0.08]">
        <Icon size={13} className="text-primary" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <div className="text-[9px] font-bold uppercase tracking-[0.07em] text-muted-foreground">
          {label}
        </div>
        <div className="mt-0.5 text-xs font-medium text-foreground">{value}</div>
      </div>
    </div>
  );
}

/* ── Address card ───────────────────────────────────────────────────── */

function RegisteredAddressCard() {
  return (
    <article className="relative overflow-hidden rounded-[14px] border border-primary/10 bg-primary/[0.03] px-md py-tight">
      <h3 className="mb-2.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-primary">
        <MapPin size={13} className="text-primary" aria-hidden="true" />
        Registered address
      </h3>

      <div className="text-sm font-semibold leading-[1.6] text-foreground">
        4822 Genesis Boulevard
        <br />
        Suite 400
        <br />
        Seattle, WA 98101
      </div>
      <div className="mt-1 text-[11px] text-muted-foreground">
        United States of America
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2.5 -right-2 select-none text-[60px] font-extrabold leading-none text-primary/[0.04]"
      >
        ⌖
      </span>

      <button
        type="button"
        className="mt-tight block w-full rounded-lg border border-primary/25 bg-transparent px-2 py-2 text-[11px] font-semibold text-primary transition-colors hover:bg-primary/5"
      >
        Update address
      </button>
    </article>
  );
}
