"use client";

/**
 * Release Key Detail Drawer (PD-934 / PD-935 / PD-939)
 *
 * The deeper-explanation surface for the Release Key concept. Opens
 * from the `Learn about Release Keys` trigger inside the Release Key
 * Status Card and renders a single declarative read consisting of:
 *
 *   1. Header — "What is a Release Key?" + 1-line subtitle.
 *   2. Intro paragraph — single sentence framing the concept.
 *   3. Five pillars (each: <h3> + body paragraph + 3 bullets), in the
 *      load-bearing order ratified by PD-939 §4.1:
 *        a. `whatReleaseMeans`        — concept definition.
 *        b. `whatChangesWhenReleased` — moment-of-release narrative.
 *        c. `privacy`                 — privacy-after-handover answer.
 *        d. `continuity`              — "nothing is wiped" guarantee.
 *        e. `independence`            — what the recipient gets next.
 *   4. State-aware lens — single <h3> + 1 paragraph keyed by the
 *      profile's `VisibleStatusCardStateId` (PD-939 §4.5 / Appendix B.1).
 *   5. Trust footer — italic reversibility echo.
 *
 * The 5 pillars are profile-agnostic AND state-agnostic; only the lens
 * varies per state. `transferPending` is forward-declared in PD-939
 * §4.6 and excluded from `VisibleStatusCardStateId` by type, so this
 * component cannot render it.
 *
 * Reuses `src/components/ui/Drawer.tsx` (centered-modal portal with
 * focus trap, Escape close, backdrop click, 250ms scale-translate).
 * The drawer's only focusable descendant is the close button injected
 * by the wrapping `Drawer` — the body is declarative-only (PD-939 §1.2
 * / §5 — extends PD-829 ADR-4 / PD-929 ADR-4).
 *
 * Telemetry:
 *   - `release-detail-close` is emitted by the wrapping
 *     `ReleaseKeyDetailDrawerTrigger` via the Drawer's `onClose`
 *     callback (covers ×, Escape, backdrop click). This component
 *     does not emit directly — it is a render-only body.
 *
 * Spec:
 *   - PD-939 — microcopy & explanatory content
 *     (`docs/usability/pd-939-release-key-detail-copy.md`).
 *   - PD-936 — accessibility audit (forthcoming).
 *   - PD-937 — cross-device QA (forthcoming).
 *   - PD-938 — implementation reference doc (forthcoming).
 */
import { Drawer } from "@/components/ui/Drawer";

import { RELEASE_KEY_DETAIL_COPY } from "./release-key-detail-copy";
import type { VisibleStatusCardStateId } from "./release-key-status-card-copy";

interface ReleaseKeyDetailDrawerProps {
  /** Drawer open / closed gate. Owned by the wrapping trigger component. */
  open: boolean;
  /**
   * Drawer close callback. Fires on the close button click, the
   * Escape key, and a backdrop click — all three paths route through
   * the wrapping `Drawer.tsx`'s `onClose` prop.
   */
  onClose: () => void;
  /**
   * Resolved card state for the profile being viewed. Drives which
   * lens variant renders. Computed once at the call site (in
   * `ReleaseKeyDetailDrawerTrigger`) via `resolveStatusCardState()`.
   */
  lensState: VisibleStatusCardStateId;
}

const { header, intro, pillars, lens, trust } = RELEASE_KEY_DETAIL_COPY;

export default function ReleaseKeyDetailDrawer({
  open,
  onClose,
  lensState,
}: ReleaseKeyDetailDrawerProps) {
  const lensVariant = lens.variants[lensState];

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={header.title}
      description={header.description}
      width="md"
    >
      <div className="flex flex-col gap-lg p-lg">
        <p className="text-sm leading-relaxed text-foreground">{intro}</p>

        <hr className="border-border/40" aria-hidden="true" />

        {pillars.map((pillar) => (
          <section
            key={pillar.id}
            aria-labelledby={`release-detail-pillar-${pillar.id}`}
            className="flex flex-col gap-sm"
          >
            <h3
              id={`release-detail-pillar-${pillar.id}`}
              className="text-base font-semibold text-foreground"
            >
              {pillar.headline}
            </h3>
            <p className="text-sm leading-relaxed text-foreground-secondary">
              {pillar.body}
            </p>
            <ul className="ml-md flex list-disc flex-col gap-xs text-sm leading-relaxed text-foreground-secondary marker:text-muted-foreground">
              {pillar.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </section>
        ))}

        <hr className="border-border/40" aria-hidden="true" />

        <section
          aria-labelledby="release-detail-lens"
          className="flex flex-col gap-sm"
        >
          <h3
            id="release-detail-lens"
            className="text-base font-semibold text-foreground"
          >
            {lens.title}
          </h3>
          <p className="text-sm leading-relaxed text-foreground">
            {lensVariant}
          </p>
        </section>

        <hr className="border-border/40" aria-hidden="true" />

        <p className="text-xs italic leading-relaxed text-foreground-secondary">
          {trust}
        </p>
      </div>
    </Drawer>
  );
}
