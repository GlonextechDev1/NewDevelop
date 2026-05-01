"use client";

import { CheckCircle2, Tag } from "lucide-react";
import { type KeyboardEvent, useRef } from "react";

import { cn } from "@/lib/utils";

import {
  CATEGORY_OPTIONS,
  type UploadCategory,
  UPLOADS_COPY,
} from "../uploads-copy";
import { UploadStepHelpCallout } from "./UploadStepHelpCallout";

const help = UPLOADS_COPY.uploadRecord.help;

export function UploadCategorizeStep({
  categoryId,
  categoryHintId,
  category,
  onCategoryChange,
}: {
  categoryId: string;
  categoryHintId: string;
  category: UploadCategory;
  onCategoryChange: (value: UploadCategory) => void;
}) {
  const selectedOption = CATEGORY_OPTIONS.find(
    (item) => item.value === category,
  );
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function focusOption(index: number) {
    const next = CATEGORY_OPTIONS[index];
    if (!next) return;
    onCategoryChange(next.value);
    optionRefs.current[index]?.focus();
  }

  function handleCategoryKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const last = CATEGORY_OPTIONS.length - 1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      focusOption(index === last ? 0 : index + 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      focusOption(index === 0 ? last : index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusOption(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusOption(last);
    }
  }

  return (
    <div className="space-y-md">
      <p className="text-foreground-secondary text-xs leading-relaxed sm:text-sm">
        {UPLOADS_COPY.uploadRecord.categorizeStepHelp}
      </p>
      <UploadStepHelpCallout icon={Tag} title={help.categorizeCalloutTitle}>
        <ul className="list-inside list-disc space-y-1">
          {help.categorizeTips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </UploadStepHelpCallout>
      <div
        className="gap-sm flex flex-col"
        role="radiogroup"
        aria-labelledby={categoryId}
        aria-describedby={categoryHintId}
      >
        <div>
          <p
            id={categoryId}
            className="text-foreground-secondary text-xs font-bold"
          >
            {UPLOADS_COPY.details.categoryLabel}
          </p>
          <p
            id={categoryHintId}
            className="text-foreground-secondary mt-1 text-xs leading-relaxed font-medium"
          >
            {help.categoryHint}
          </p>
        </div>

        <div className="gap-sm grid max-h-[min(28rem,55vh)] overflow-y-auto overscroll-contain pr-1 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORY_OPTIONS.map((option, index) => {
            const Icon = option.icon;
            const selected = option.value === category;
            const optionDescriptionId = `${categoryId}-${option.value}-description`;
            return (
              <button
                key={option.value}
                ref={(node) => {
                  optionRefs.current[index] = node;
                }}
                type="button"
                role="radio"
                aria-checked={selected}
                aria-describedby={optionDescriptionId}
                tabIndex={selected ? 0 : -1}
                onClick={() => onCategoryChange(option.value)}
                onKeyDown={(event) => handleCategoryKeyDown(event, index)}
                className={cn(
                  "group p-sm focus-visible:outline-primary min-h-[8.5rem] rounded-2xl border text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2",
                  selected
                    ? "border-primary/45 bg-primary/[0.07] shadow-sm"
                    : "border-border/70 bg-card/80 hover:border-primary/25 hover:bg-primary/[0.03] hover:-translate-y-0.5",
                )}
              >
                <span className="gap-sm flex items-start justify-between">
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1",
                      option.tone,
                    )}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  {selected && (
                    <span className="bg-primary flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white">
                      <CheckCircle2 size={14} aria-hidden="true" />
                    </span>
                  )}
                </span>

                <span className="mt-sm text-foreground block text-sm leading-snug font-bold">
                  {option.label}
                </span>
                <span
                  id={optionDescriptionId}
                  className="text-foreground-secondary mt-1 block text-xs leading-relaxed"
                >
                  {option.description}
                </span>
              </button>
            );
          })}
        </div>

        {selectedOption && (
          <p className="border-primary/10 bg-primary/[0.03] px-sm py-xs text-foreground-secondary rounded-xl border text-xs">
            Selected:{" "}
            <span className="text-foreground font-semibold">
              {selectedOption.label}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}
