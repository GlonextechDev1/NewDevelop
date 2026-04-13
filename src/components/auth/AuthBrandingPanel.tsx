"use client";

import { Activity, Heart, Shield, Users } from "lucide-react";

import { cn } from "@/lib/utils";

export interface AuthBrandingPanelProps {
  className?: string;
}

/**
 * PD-283 — Optional auth-side branding: product identity, family continuity,
 * privacy/trust, and a subtle clinical visual cue. Uses design tokens only.
 */
export function AuthBrandingPanel({ className }: AuthBrandingPanelProps) {
  return (
    <aside
      className={cn(
        "relative overflow-hidden rounded-3xl border border-border/50",
        "bg-gradient-to-br from-teal-pale/90 via-card/70 to-background",
        "shadow-sm backdrop-blur-sm",
        "p-5 sm:p-6 lg:p-7",
        className,
      )}
      aria-label="Why P-P NEXUS"
    >
      {/* Subtle clinical motif — waveform / vitality (decorative) */}
      <div
        className="pointer-events-none absolute -right-6 top-8 h-24 w-24 opacity-[0.14] motion-safe:animate-pulse"
        aria-hidden
      >
        <Activity className="size-full text-primary" strokeWidth={1.25} />
      </div>

      <div className="relative space-y-4 sm:space-y-5">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Product identity
          </p>
          <h2 className="mt-2 text-xl font-bold leading-tight tracking-tight text-secondary sm:text-2xl">
            P-P NEXUS
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
            A venture-grade health intelligence layer—built for clarity, not
            clutter.
          </p>
        </div>

        <div className="h-px bg-border/60" />

        <div className="flex gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Users className="size-5" aria-hidden />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Family continuity
            </p>
            <p className="mt-1 text-sm leading-snug text-foreground-secondary">
              One sanctuary for your household—records that stay with the
              people you trust, across every chapter of care.
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Shield className="size-5" aria-hidden />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Privacy &amp; trust
            </p>
            <p className="mt-1 text-sm leading-snug text-foreground-secondary">
              Patient-owned by design. Encryption, audit trails, and consent
              paths that match how clinicians actually work.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-2xl border border-border/40 bg-background/80 px-3 py-2.5 text-xs text-muted-foreground">
          <Heart className="size-4 shrink-0 text-primary" aria-hidden />
          <span>Calm, clinical, and human—security you can feel, not fear.</span>
        </div>
      </div>
    </aside>
  );
}
