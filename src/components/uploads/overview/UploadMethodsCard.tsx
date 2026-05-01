"use client";

import { ChevronRight } from "lucide-react";
import type { DragEvent } from "react";

import { type UploadMethod, UPLOADS_COPY } from "../uploads-copy";

interface UploadMethodsCardProps {
  methods: UploadMethod[];
  profileName: string | null;
  onSelect: (method: UploadMethod) => void;
  onDeviceDrop: (event: DragEvent<HTMLButtonElement>) => void;
}

/**
 * "Pick the best intake path" — methods grid styled like the overview's
 * Demographic data card: rounded panel, header with action link, content
 * grid below.
 */
export default function UploadMethodsCard({
  methods,
  profileName,
  onSelect,
  onDeviceDrop,
}: UploadMethodsCardProps) {
  return (
    <section className="rounded-[20px] border border-primary/10 bg-card/70 px-lg py-md">
      <header className="mb-md flex flex-wrap items-end justify-between gap-sm">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
            {UPLOADS_COPY.cta.methodsLabel}
          </p>
          <h2 className="mt-1 text-sm font-bold text-foreground">
            Pick the best intake path
          </h2>
        </div>
        <span className="rounded-full border border-primary/15 bg-primary/[0.04] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.07em] text-primary">
          {methods.length} methods
        </span>
      </header>

      <div className="grid gap-2.5 md:grid-cols-2 xl:grid-cols-5" role="list">
        {methods.map((method) => {
          const Icon = method.icon;
          const isPlaceholder = method.action === "placeholder";
          const isDevice = method.id === "device";
          const description =
            method.id === "family-member" && profileName
              ? `${method.description} Current context: ${profileName}.`
              : method.description;

          return (
            <div key={method.id} role="listitem" className="min-w-0">
              <button
                type="button"
                onClick={() => onSelect(method)}
                onDragOver={
                  isDevice ? (event) => event.preventDefault() : undefined
                }
                onDrop={isDevice ? onDeviceDrop : undefined}
                aria-disabled={isPlaceholder}
                aria-label={`${method.title}. ${method.statusLabel}. ${method.ctaLabel}.`}
                className={`group flex h-full w-full flex-col gap-2 rounded-[14px] border bg-primary/[0.03] px-md py-tight text-left transition-all hover:border-primary/30 hover:bg-primary/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  method.featured
                    ? "border-primary/25"
                    : "border-primary/10"
                } ${isPlaceholder ? "cursor-not-allowed opacity-75" : ""}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/[0.08] text-primary">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <span
                    className={
                      isPlaceholder
                        ? "rounded-md border border-[#854f0b]/20 bg-[#faeeda] px-1.5 py-[2px] text-[9px] font-bold uppercase tracking-[0.07em] text-[#854f0b]"
                        : "rounded-md border border-[#0f6e56]/20 bg-[#e1f5ee] px-1.5 py-[2px] text-[9px] font-bold uppercase tracking-[0.07em] text-[#0f6e56]"
                    }
                  >
                    {isPlaceholder
                      ? UPLOADS_COPY.cta.placeholderBadge
                      : UPLOADS_COPY.cta.activeBadge}
                  </span>
                </div>

                <div className="flex flex-col gap-0.5">
                  <p className="text-[9px] font-bold uppercase tracking-[0.07em] text-muted-foreground">
                    {method.eyebrow}
                  </p>
                  <p className="text-xs font-semibold leading-snug text-foreground">
                    {method.title}
                  </p>
                  <p className="line-clamp-2 text-[11px] leading-snug text-muted-foreground">
                    {description}
                  </p>
                </div>

                <div className="mt-auto flex items-center justify-between gap-1 border-t border-primary/[0.07] pt-1.5 text-[11px] font-semibold text-primary">
                  <span className="truncate">{method.ctaLabel}</span>
                  <ChevronRight
                    size={13}
                    className="shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
