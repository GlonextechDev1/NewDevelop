/**
 * Profile Detail — Avatar Gradient Derivation
 *
 * Backend owns a stable per-profile `avatar_color_seed`; the frontend
 * picks a CSS gradient from a fixed palette using `hash(seed) % palette`.
 * This keeps the visual palette evolvable (add a colour, swap one) with
 * zero backend coordination — the seed is the contract, the gradient is
 * a render concern.
 *
 * Used by:
 *   - `src/lib/mappers/profile.ts` (every `toDetailProfile` call)
 *   - `src/lib/api/_mocks/profile-fixtures.ts` (some seeded fixtures pin a
 *     specific seed for canonical visual reproducibility)
 */

/**
 * Deterministic gradient palette. Order is part of the contract — adding
 * a colour MUST be append-only or canonical seeded fixtures shift visually.
 */
export const AVATAR_GRADIENTS: readonly string[] = [
  "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
  "linear-gradient(135deg, var(--color-trust), var(--color-primary))",
  "linear-gradient(135deg, var(--color-secondary), var(--color-trust))",
  "linear-gradient(135deg, var(--color-accent), var(--color-secondary))",
  "linear-gradient(135deg, var(--color-trust), var(--color-accent))",
  "linear-gradient(135deg, var(--color-secondary), var(--color-primary))",
  "linear-gradient(135deg, var(--color-primary), var(--color-trust))",
] as const;

/**
 * Stable, dependency-free string hash. djb2-ish; not crypto, just for
 * palette-index distribution. Must stay deterministic across runs and
 * environments (server / client / test) so QA snapshots agree.
 */
function hashSeed(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h * 31 + seed.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

/**
 * Resolves a profile's `avatar_color_seed` (or fallback id) to a CSS
 * gradient string. Always returns a value from `AVATAR_GRADIENTS` —
 * never `undefined`.
 */
export function gradientForSeed(seed: string): string {
  const index = hashSeed(seed) % AVATAR_GRADIENTS.length;
  return AVATAR_GRADIENTS[index] ?? (AVATAR_GRADIENTS[0] as string);
}
