"use client";

import { CheckCircle2, ScanLine } from "lucide-react";
import { useId } from "react";

import { UPLOADS_COPY } from "./uploads-copy";

const copy = UPLOADS_COPY.bestResults;

/**
 * Gentle guidance panel for improving upload quality before users submit
 * documents to the vault.
 */
export default function UploadBestResultsPanel() {
  const titleId = useId();
  const descriptionId = useId();
  const tipsListId = useId();

  return (
    <section
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className="border-primary/10 bg-primary/[0.03] p-sm sm:p-md rounded-2xl border"
    >
      <div className="gap-sm flex items-start">
        <span className="bg-primary/[0.08] text-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-9 sm:w-9">
          <ScanLine size={18} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-muted-foreground text-[10px] font-bold tracking-[0.12em] uppercase">
            {copy.eyebrow}
          </p>
          <h3 id={titleId} className="text-foreground mt-0.5 text-sm font-bold">
            {copy.title}
          </h3>
          <p
            id={descriptionId}
            className="text-foreground-secondary mt-1 text-xs leading-relaxed"
          >
            {copy.description}
          </p>
        </div>
      </div>

      <p id={tipsListId} className="sr-only">
        Tips for preparing high-quality uploads.
      </p>
      <ul
        className="mt-sm grid gap-2 sm:grid-cols-2"
        role="list"
        aria-labelledby={tipsListId}
      >
        {copy.tips.map((tip) => (
          <li
            key={tip.title}
            className="border-primary/[0.08] bg-card/70 p-sm rounded-xl border"
          >
            <div className="gap-xs flex items-start">
              <CheckCircle2
                size={15}
                className="text-primary mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="text-foreground text-xs font-semibold">
                  {tip.title}
                </p>
                <p className="text-muted-foreground mt-0.5 text-[11px] leading-relaxed">
                  {tip.body}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-sm border-primary/[0.08] bg-surface-mint/50 px-sm py-xs text-foreground-secondary rounded-xl border text-[11px] leading-relaxed">
        {copy.footer}
      </p>
    </section>
  );
}
