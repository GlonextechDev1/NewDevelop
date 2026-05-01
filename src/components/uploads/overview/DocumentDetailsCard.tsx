"use client";

import { Edit3 } from "lucide-react";

import {
  CATEGORY_OPTIONS,
  type UploadCategory,
  UPLOADS_COPY,
} from "../uploads-copy";

interface DocumentDetailsCardProps {
  category: UploadCategory;
  provider: string;
  serviceDate: string;
  notes: string;
  onCategoryChange: (value: UploadCategory) => void;
  onProviderChange: (value: string) => void;
  onServiceDateChange: (value: string) => void;
  onNotesChange: (value: string) => void;
}

/**
 * Document details form card — matches the overview's Demographic data
 * layout: rounded panel, header with edit link, two-column field grid.
 */
export default function DocumentDetailsCard({
  category,
  provider,
  serviceDate,
  notes,
  onCategoryChange,
  onProviderChange,
  onServiceDateChange,
  onNotesChange,
}: DocumentDetailsCardProps) {
  return (
    <section className="rounded-[20px] border border-primary/10 bg-card/70 px-lg py-md">
      <header className="mb-md flex items-center justify-between gap-md">
        <div>
          <h2 className="text-sm font-bold text-foreground">
            {UPLOADS_COPY.details.title}
          </h2>
          <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
            {UPLOADS_COPY.details.description}
          </p>
        </div>
        <span className="hidden items-center gap-1 text-[11px] font-semibold text-primary sm:inline-flex">
          <Edit3 size={12} aria-hidden="true" />
          Editable
        </span>
      </header>

      <div className="grid gap-x-md gap-y-tight sm:grid-cols-2">
        <Field label={UPLOADS_COPY.details.categoryLabel}>
          <select
            value={category}
            onChange={(event) =>
              onCategoryChange(event.target.value as UploadCategory)
            }
            className="min-h-10 w-full rounded-lg border border-primary/15 bg-card px-2.5 text-xs font-medium text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            {CATEGORY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>

        <Field label={UPLOADS_COPY.details.providerLabel}>
          <input
            value={provider}
            onChange={(event) => onProviderChange(event.target.value)}
            placeholder="Dr. Smith or General Hospital"
            className="min-h-10 w-full rounded-lg border border-primary/15 bg-card px-2.5 text-xs text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </Field>

        <Field label={UPLOADS_COPY.details.dateLabel}>
          <input
            type="date"
            value={serviceDate}
            onChange={(event) => onServiceDateChange(event.target.value)}
            className="min-h-10 w-full rounded-lg border border-primary/15 bg-card px-2.5 text-xs text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </Field>

        <Field label={UPLOADS_COPY.details.notesLabel} fullWidth>
          <textarea
            value={notes}
            onChange={(event) => onNotesChange(event.target.value)}
            placeholder="Pre-op, follow-up, new medication list…"
            rows={3}
            className="w-full resize-none rounded-lg border border-primary/15 bg-card px-2.5 py-2 text-xs text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </Field>
      </div>
    </section>
  );
}

function Field({
  label,
  children,
  fullWidth = false,
}: {
  label: string;
  children: React.ReactNode;
  fullWidth?: boolean;
}) {
  return (
    <label
      className={`flex flex-col gap-1 border-b border-primary/[0.07] py-2.5 last:border-b-0 ${
        fullWidth ? "sm:col-span-2 sm:[&]:border-b-0" : ""
      }`}
    >
      <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}
