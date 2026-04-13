"use client";

import { Lock, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import logo from "@/assets/logo.svg";
import { AuthBrandingPanel } from "@/components/auth/AuthBrandingPanel";
import { cn } from "@/lib/utils";

export interface AuthPageWrapperProps {
  children: ReactNode;
  heading: string;
  subtitle?: string;
  navLinks?: { label: string; href: string }[];
  /** PD-283 — Optional left / stacked branding story (product, family, trust). Default true. */
  brandingPanel?: boolean;
  /** Bottom-left “Human-Centric Encryption” card (desktop). Default true. */
  trustCard?: boolean;
  /** Bottom-right version string. Omit to hide. */
  versionLabel?: string;
  className?: string;
}

function TrustMiniCard() {
  return (
    <div className="hidden max-w-sm rounded-2xl border border-border/40 bg-card/70 p-5 shadow-sm backdrop-blur-sm lg:block">
      <div className="flex items-center gap-2 text-primary">
        <ShieldCheck className="size-5 shrink-0" />
        <span className="text-xs font-bold uppercase tracking-wider">
          Human-Centric Encryption
        </span>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
        Your data is stored in a decentralized clinical vault, accessible only
        through your unique biological signature.
      </p>
    </div>
  );
}

function AuthGraphic() {
  return (
    <div className="hidden items-center justify-center lg:flex">
      <svg
        viewBox="0 0 320 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
        className="h-auto w-full max-w-[380px] opacity-60"
      >
        <circle
          cx="160"
          cy="160"
          r="150"
          stroke="var(--color-accent)"
          strokeWidth="1"
          strokeOpacity="0.2"
        />
        <circle
          cx="160"
          cy="160"
          r="120"
          stroke="var(--color-accent)"
          strokeWidth="0.8"
          strokeOpacity="0.15"
          strokeDasharray="6 4"
        />
        <circle
          cx="160"
          cy="160"
          r="90"
          stroke="var(--color-primary)"
          strokeWidth="1.5"
          strokeOpacity="0.25"
        />
        <circle
          cx="160"
          cy="160"
          r="60"
          fill="var(--color-teal-pale)"
          fillOpacity="0.5"
        />
        <circle
          cx="160"
          cy="160"
          r="35"
          fill="var(--color-accent)"
          fillOpacity="0.12"
        />
        {[0, 60, 120, 180, 240, 300].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <circle
              key={deg}
              cx={160 + 120 * Math.cos(rad)}
              cy={160 + 120 * Math.sin(rad)}
              r="4"
              fill="var(--color-accent)"
              fillOpacity="0.35"
            />
          );
        })}
        {(
          [
            [0, 120],
            [60, 180],
            [120, 240],
          ] as const
        ).map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={160 + 120 * Math.cos((a * Math.PI) / 180)}
            y1={160 + 120 * Math.sin((a * Math.PI) / 180)}
            x2={160 + 120 * Math.cos((b * Math.PI) / 180)}
            y2={160 + 120 * Math.sin((b * Math.PI) / 180)}
            stroke="var(--color-accent)"
            strokeWidth="0.6"
            strokeOpacity="0.15"
          />
        ))}
        <g transform="translate(148, 148)">
          <rect
            width="24"
            height="24"
            rx="6"
            fill="var(--color-primary)"
            fillOpacity="0.15"
          />
        </g>
      </svg>
    </div>
  );
}

export default function AuthPageWrapper({
  children,
  heading,
  subtitle,
  navLinks,
  brandingPanel = true,
  trustCard = true,
  versionLabel = "P-P NEXUS Ecosystem v4.0.2",
  className,
}: AuthPageWrapperProps) {
  return (
    <div
      className={cn(
        "relative flex min-h-screen flex-col bg-background",
        className,
      )}
    >
      {/* Background — dual radial accent orbs (PD-279) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--color-accent) 14%, transparent) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-32 -left-32 h-[450px] w-[450px] rounded-full opacity-60"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--color-accent) 14%, transparent) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Branding zone */}
      <header className="relative z-10 flex items-center justify-between px-6 py-5 lg:px-10 lg:py-6">
        <Link href="/" className="flex items-center gap-2.5">
          <Image src={logo} alt="P-P NEXUS" width={32} height={32} />
          <span className="text-base font-extrabold tracking-wider text-secondary lg:text-lg">
            P-P NEXUS
          </span>
        </Link>
        {navLinks && navLinks.length > 0 && (
          <nav className="flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground-secondary transition-colors hover:text-secondary lg:text-base"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      {/* Main — optional branding panel (PD-283); card; graphic on lg+ */}
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
        <div
          className={cn(
            "mx-auto flex w-full flex-col items-center gap-10 lg:flex-row lg:items-stretch lg:justify-center lg:gap-10 xl:gap-14",
            brandingPanel ? "max-w-7xl" : "max-w-6xl",
          )}
        >
          {brandingPanel ? (
            <div className="w-full max-w-[520px] shrink-0 lg:max-w-[300px] xl:max-w-[320px]">
              <AuthBrandingPanel />
            </div>
          ) : null}

          <div className="w-full max-w-[520px] shrink-0">
            <div className="rounded-2xl border border-border/40 bg-card/80 p-6 shadow-lg backdrop-blur-md sm:p-8 lg:rounded-3xl lg:p-10">
              <div className="mb-8 text-center lg:mb-10">
                <h1 className="text-3xl font-bold tracking-tight text-secondary sm:text-4xl lg:text-[2.25rem]">
                  {heading}
                </h1>
                {subtitle && (
                  <p className="mx-auto mt-3 max-w-sm text-base leading-relaxed text-muted-foreground lg:mt-4 lg:text-lg">
                    {subtitle}
                  </p>
                )}
              </div>

              {/* Form area (PD-278) */}
              {children}

              {/* Trust messaging zone — in-card trust line (PD-281) */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-border/30 pt-6 text-[11px] uppercase tracking-wider text-muted-foreground lg:mt-10 lg:pt-8">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="size-3.5 text-primary" />
                  Verified by Aura AI
                </span>
                <span className="flex items-center gap-1.5">
                  <Lock className="size-3.5 text-primary" />
                  256-bit encryption active
                </span>
              </div>
            </div>
          </div>

          <AuthGraphic />
        </div>
      </main>

      {/* Footer — trust mini-card + version (PD-281) */}
      <footer className="relative z-10 flex items-end justify-between gap-4 px-6 pb-5 lg:px-10 lg:pb-6">
        {trustCard ? <TrustMiniCard /> : <div />}
        {versionLabel ? (
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground/60">
            {versionLabel}
          </span>
        ) : null}
      </footer>
    </div>
  );
}
