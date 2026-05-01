/**
 * Profile Detail — Display Formatters (PD-871)
 *
 * Pure formatting helpers consumed by the Profile Hero's age / DOB
 * sub-line. Each function returns a renderable string or `null`; `null`
 * means "do not render this atom" so the caller can compose the final
 * sub-line without worrying about empty strings or trailing separators.
 *
 * Spec: docs/usability/pd-870-profile-hero-copy.md §3 (display contract)
 *       and §3.3 (edge cases).
 *
 * Defensive guards (kept here, not in the mapper):
 *   - Negative age values silently render as `null` (upstream data
 *     corruption — better to surface nothing than `-2 years`).
 *   - Non-integer ages render as `null` (we render whole years only).
 *   - Future-dated DOBs render as `null` (DOB cannot be in the future
 *     for any living profile).
 *   - Year-only DOB strings (e.g. `"1984"`) fall back to `Born 1984`
 *     rather than misleading `Born January 1, 1984` from JS's default
 *     parse behaviour. See Appendix B note B.4.
 *
 * The component (`ProfileHero.tsx`) composes these via array-filter +
 * `join(separator)` so omitting either atom never leaves a stray dot.
 */
import { PROFILE_HERO_COPY } from "./profile-hero-copy";

const BORN_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

/**
 * Render the age atom of the hero sub-line.
 *
 *   formatAge(undefined) -> null               (not rendered)
 *   formatAge(null)      -> null               (not rendered)
 *   formatAge(-2)        -> null               (defensive — see §3.3)
 *   formatAge(0)         -> "Less than 1 year" (under-1-year guard)
 *   formatAge(1)         -> "1 years"          (unit-label, not count noun)
 *   formatAge(42)        -> "42 years"
 */
export function formatAge(age: number | null | undefined): string | null {
  if (age === undefined || age === null) return null;
  if (!Number.isInteger(age)) return null;
  if (age < 0) return null;
  if (age === 0) return PROFILE_HERO_COPY.ageDob.underOneYear;
  return `${age} ${PROFILE_HERO_COPY.ageDob.yearsUnit}`;
}

/**
 * Render the DOB atom of the hero sub-line. Always prefixed with `Born`.
 *
 *   formatBornDate(undefined)     -> null
 *   formatBornDate(null)          -> null
 *   formatBornDate("")            -> null
 *   formatBornDate("not-a-date")  -> null               (parse failure)
 *   formatBornDate("2099-01-01")  -> null               (future date — see §3.3)
 *   formatBornDate("1984")        -> "Born 1984"        (year-only fallback — B.4)
 *   formatBornDate("1984-03-14")  -> "Born March 14, 1984"
 *
 * Locale is hardcoded to `en-US` for v1 parity with the rest of the
 * product (matches PD-833 / PD-849 microcopy stance). Locale-aware
 * formatting is a v2 concern documented in PD-867's known-limitations.
 */
export function formatBornDate(dob: string | null | undefined): string | null {
  if (!dob) return null;

  const parsed = new Date(dob);
  if (Number.isNaN(parsed.getTime())) return null;
  if (parsed.getTime() > Date.now()) return null;

  if (
    dob.length === 4 &&
    parsed.getUTCMonth() === 0 &&
    parsed.getUTCDate() === 1
  ) {
    return `${PROFILE_HERO_COPY.ageDob.bornPrefix} ${parsed.getUTCFullYear()}`;
  }

  return `${PROFILE_HERO_COPY.ageDob.bornPrefix} ${BORN_DATE_FORMATTER.format(parsed)}`;
}

/**
 * Render a DOB as an absolute date **without** the "Born " prefix.
 * Sibling to `formatBornDate`, used by the Personal Information
 * section's Date of Birth row (PD-883 §2.2) where the field's own
 * label ("Date of birth") already supplies the noun and a "Born "
 * prefix would read as a duplicate.
 *
 *   formatDobAbsolute(undefined)     -> null
 *   formatDobAbsolute(null)          -> null
 *   formatDobAbsolute("")            -> null
 *   formatDobAbsolute("not-a-date")  -> null               (parse failure)
 *   formatDobAbsolute("2099-01-01")  -> null               (future date — defensive)
 *   formatDobAbsolute("1984")        -> "1984"             (year-only fallback)
 *   formatDobAbsolute("1984-03-14")  -> "March 14, 1984"
 *
 * Defensive guards mirror `formatBornDate` exactly so the two
 * functions always agree on what counts as a renderable DOB. Locale
 * (`en-US`) and timezone (`UTC`) are also identical for v1 parity.
 *
 * Added by PD-882 per PD-883 §2.2.
 */
export function formatDobAbsolute(
  dob: string | null | undefined,
): string | null {
  if (!dob) return null;

  const parsed = new Date(dob);
  if (Number.isNaN(parsed.getTime())) return null;
  if (parsed.getTime() > Date.now()) return null;

  if (
    dob.length === 4 &&
    parsed.getUTCMonth() === 0 &&
    parsed.getUTCDate() === 1
  ) {
    return String(parsed.getUTCFullYear());
  }

  return BORN_DATE_FORMATTER.format(parsed);
}
