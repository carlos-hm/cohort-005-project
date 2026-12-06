import { heroActionsFor } from "./lib/hero-actions";
import { statsFor, type LandingCounts } from "./lib/stats";

export type { HeroAction, HeroActions } from "./lib/hero-actions";
export type { LandingCounts, LandingStat, LandingStatKey } from "./lib/stats";

/** The landing hero's two buttons: where someone goes next from the landing page. */
export function landingHeroActions(signedIn: boolean) {
  return heroActionsFor(signedIn);
}

/** The figures the landing hero shows beside its headline. */
export function landingStats(counts: LandingCounts) {
  return statsFor(counts);
}
