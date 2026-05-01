/**
 * Profile Summary — Relative-Time Formatters (PD-3267)
 *
 * Pure formatters consumed by the Recent activity card in
 * `ProfileSummaryCards.tsx`. Two functions:
 *
 *   - `formatRelativeTime(updatedAt, isNewlyCreated)` — the card's value
 *     string (e.g. `2 days ago`, `Over a year ago`, or the `Just created`
 *     fallback when the profile has no real activity yet).
 *
 *   - `formatLastUpdatedDate(updatedAt)` — the card's micro-line value
 *     (the absolute date, e.g. `April 17, 2026`). Substituted into
 *     `PROFILE_SUMMARY_COPY.cards.recentActivity.microLineLive`.
 *
 * Spec: docs/usability/pd-876-profile-context-summary-copy.md §3.3
 *       (boundaries) and Appendix B B.6 (sentence-case rule).
 *
 * Defensive guards (kept here, not in the mapper or component):
 *   - Invalid / unparseable `updatedAt` strings render as `Today` for
 *     `formatRelativeTime` and as the empty string for
 *     `formatLastUpdatedDate`. Both fail-soft — the Recent activity card
 *     never renders an error state at v1.
 *   - Future-dated `updatedAt` (clock drift / data corruption) renders
 *     as `Today` per §3.3's edge-case ruling.
 *
 * No React, no DOM, no I/O — safe from anywhere (server components,
 * route handlers, tests).
 */
import { interpolate, PROFILE_SUMMARY_COPY } from "./profile-summary-copy";

const MS_PER_DAY = 24 * 60 * 60 * 1000;

const LAST_UPDATED_FORMATTER = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

/**
 * Render the Recent activity card's primary value.
 *
 * Boundaries (from PD-876 §3.3):
 *   < 1 day                → "Today"
 *   1–6 days               → "{n} days ago"
 *   7–13 days              → "1 week ago"
 *   14–27 days             → "{n} weeks ago"   (rounded down)
 *   28 days–11 months      → "{n} months ago"  (every 30 days)
 *   ≥ 12 months            → "Over a year ago"
 *
 * `isNewlyCreated === true` short-circuits to `Just created` so the card
 * matches the existing "Just created" pill on the hero.
 *
 * `now` is injected for testability; defaults to the current moment.
 */
export function formatRelativeTime(
  updatedAt: string,
  isNewlyCreated: boolean,
  now: number = Date.now(),
): string {
  if (isNewlyCreated) {
    return PROFILE_SUMMARY_COPY.cards.recentActivity.valueZero;
  }

  const parsed = new Date(updatedAt);
  if (Number.isNaN(parsed.getTime())) {
    return PROFILE_SUMMARY_COPY.recentActivity.today;
  }

  const diffMs = now - parsed.getTime();
  if (diffMs < MS_PER_DAY) {
    return PROFILE_SUMMARY_COPY.recentActivity.today;
  }

  const days = Math.floor(diffMs / MS_PER_DAY);

  if (days < 7) {
    return interpolate(PROFILE_SUMMARY_COPY.recentActivity.daysAgo, {
      n: String(days),
    });
  }

  if (days < 14) {
    return PROFILE_SUMMARY_COPY.recentActivity.oneWeekAgo;
  }

  if (days < 28) {
    return interpolate(PROFILE_SUMMARY_COPY.recentActivity.weeksAgo, {
      n: String(Math.floor(days / 7)),
    });
  }

  const months = Math.floor(days / 30);
  if (months < 12) {
    return interpolate(PROFILE_SUMMARY_COPY.recentActivity.monthsAgo, {
      n: String(months),
    });
  }

  return PROFILE_SUMMARY_COPY.recentActivity.overAYearAgo;
}

/**
 * Render the Recent activity card's micro-line value (the absolute
 * "Last updated {date}" date — e.g. `April 17, 2026`).
 *
 * Locale is hardcoded to `en-US` for v1 parity with `format.ts`'s
 * `formatBornDate`. Locale-aware formatting is a v2 concern documented
 * in PD-867's known-limitations.
 *
 * Returns the empty string on parse failure so the caller can render
 * nothing without a sentinel-value branch.
 */
export function formatLastUpdatedDate(updatedAt: string): string {
  const parsed = new Date(updatedAt);
  if (Number.isNaN(parsed.getTime())) return "";
  return LAST_UPDATED_FORMATTER.format(parsed);
}
