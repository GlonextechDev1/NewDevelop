/**
 * Profile Detail — Section Stub (PD-865)
 *
 * Render-once placeholder used as the v1 `Component` for every
 * `ProfileSection` registry entry. Replaced per-section by Block B
 * (PD-879) authors with the real implementation.
 *
 * The stub is intentionally a *declarative* note (not a CTA, not a
 * `Coming soon` toast) — same stance as the wizard's PD-806 / PD-829 /
 * PD-835 / PD-841 / PD-846 design records ratify for unimplemented
 * affordances elsewhere in the codebase.
 *
 * Microcopy spec: docs/usability/pd-855-section-registry-copy.md (§3.9 — STUB_NOTE)
 * Structural spec: docs/architecture/pd-864-profile-detail-page-structure.md (§6 — Inline state copy)
 */
import type { ProfileSectionProps } from "@/components/profile-detail/section-registry";
import { Card, CardContent } from "@/components/ui/Card";

const STUB_NOTE = "Section not yet implemented.";

export default function SectionStub(_props: ProfileSectionProps) {
  return (
    <Card className="border border-dashed border-border bg-card/60">
      <CardContent>
        <p className="text-xs leading-relaxed text-foreground-secondary">
          {STUB_NOTE}
        </p>
      </CardContent>
    </Card>
  );
}
