import type { StaticImageData } from "next/image";

import stock1 from "@/assets/image1.jpeg";
import stock2 from "@/assets/images2.jpeg";
import stock3 from "@/assets/images3.jpeg";

const POOL: readonly StaticImageData[] = [stock1, stock2, stock3];

/**
 * Deterministic stock headshot for demo profiles without `avatarUrl`.
 */
export function stockProfileAvatarForId(profileId: string): StaticImageData {
  let h = 0;
  for (let i = 0; i < profileId.length; i++) {
    h = Math.imul(31, h) + profileId.charCodeAt(i);
  }
  return POOL[Math.abs(h) % POOL.length]!;
}
