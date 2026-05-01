import { X } from "lucide-react";
import { useRef, useState } from "react";

/**
 * `TagInput` — structured tag entry primitive.
 *
 * Origin: first landed in `CreateProfileWizard.tsx` for allergies (PD-706),
 * polished under PD-712, then promoted here as part of PD-711 when it gained
 * two more consumers (conditions, medications) and became a general-purpose
 * multi-value primitive.
 *
 * UX contract
 *   • Enter or comma commits the current draft as a tag.
 *   • Backspace on an empty draft removes the most recent tag.
 *   • Duplicates are silently de-duplicated (case-insensitive compare).
 *   • Each tag has an ✕ button for mouse / touch removal.
 *   • Clicking anywhere inside the wrapper focuses the input.
 *   • Blur commits any pending draft (no "lost my text" surprises).
 *   • Nothing is ever required — empty state shows a reassuring hint.
 *
 * Accessibility
 *   • `<label htmlFor={id}>` wires the input.
 *   • `helperText` (when provided) renders above the chip strip and is
 *     associated via `aria-describedby`.
 *   • Each ✕ button has a descriptive `aria-label` built from `removeAriaLabel`
 *     plus the tag value (e.g. "Remove allergy: peanut").
 *   • No `prefers-reduced-motion` hazards — colour-only transitions.
 *
 * Deliberately out of scope (v1)
 *   • Chip-level click-to-edit.
 *   • Per-chip tab stop (only the ✕ button is focusable).
 *   • Max-count / validation / async suggestions.
 */
export interface TagInputProps {
  id: string;
  label: string;
  optional?: boolean;
  helperText?: string;
  placeholder?: string;
  /** Base for the ✕ button's `aria-label`, e.g. "Remove allergy". */
  removeAriaLabel: string;
  /** Reassurance shown below the field when `value.length === 0`. */
  emptyHint?: string;
  value: string[];
  onChange: (next: string[]) => void;
}

export function TagInput({
  id,
  label,
  optional,
  helperText,
  placeholder,
  removeAriaLabel,
  emptyHint,
  value,
  onChange,
}: TagInputProps) {
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const helperId = helperText ? `${id}-helper` : undefined;

  const commit = (raw: string) => {
    const next = raw.trim().replace(/,+$/g, "").trim();
    if (!next) return;
    const exists = value.some((t) => t.toLowerCase() === next.toLowerCase());
    if (exists) {
      setDraft("");
      return;
    }
    onChange([...value, next]);
    setDraft("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      commit(draft);
    } else if (e.key === "Backspace" && draft === "" && value.length > 0) {
      e.preventDefault();
      onChange(value.slice(0, -1));
    }
  };

  const removeAt = (idx: number) => {
    onChange(value.filter((_, i) => i !== idx));
    inputRef.current?.focus();
  };

  /**
   * Clicking the chip strip (but not a chip's own ✕ button) focuses the input,
   * so users don't have to aim at the thin text cursor area.
   */
  const handleWrapperMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      e.preventDefault();
      inputRef.current?.focus();
    }
  };

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1 block text-xs font-bold text-foreground-secondary"
      >
        {label}{" "}
        {optional && (
          <span className="font-normal text-muted-foreground">(optional)</span>
        )}
      </label>
      {helperText && (
        <p
          id={helperId}
          className="mb-1 text-[11px] leading-relaxed text-muted-foreground"
        >
          {helperText}
        </p>
      )}
      <div
        onMouseDown={handleWrapperMouseDown}
        className="flex min-h-[42px] cursor-text flex-wrap items-center gap-xs rounded-xl border border-border/60 bg-card px-sm py-xs transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20"
      >
        {value.map((tag, idx) => (
          <span
            key={`${tag}-${idx}`}
            className="group inline-flex items-center gap-xs rounded-full bg-primary/10 px-sm py-xs text-[11px] font-medium text-primary transition-colors hover:bg-primary/15"
          >
            <span>{tag}</span>
            <button
              type="button"
              onClick={() => removeAt(idx)}
              aria-label={`${removeAriaLabel}: ${tag}`}
              className="-mr-0.5 flex h-[18px] w-[18px] items-center justify-center rounded-full text-primary/60 transition-colors hover:bg-primary/25 hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 group-hover:text-primary/90"
            >
              <X size={12} aria-hidden="true" strokeWidth={2.5} />
            </button>
          </span>
        ))}
        <input
          ref={inputRef}
          id={id}
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => {
            if (draft.trim()) commit(draft);
          }}
          placeholder={value.length === 0 ? placeholder : ""}
          aria-describedby={helperId}
          className="min-w-[8ch] flex-1 bg-transparent px-1 py-1 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
        />
      </div>
      {value.length === 0 && emptyHint && (
        <p className="mt-1 text-[11px] text-muted-foreground">{emptyHint}</p>
      )}
    </div>
  );
}
