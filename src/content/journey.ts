import type { JourneyMilestone } from "./types";

/**
 * The engineering journey.
 *
 * The narrative layer over experience and education — how the developer got here and how
 * they have grown, rather than a second list of employers. It is the section that shows
 * continuous learning, so it is worth writing properly once the facts exist.
 *
 * Deliberately empty: a journey is made of dated milestones, and no real dates, employers,
 * or study periods have been provided. Ordered oldest-first once populated.
 *
 * The section renders as soon as a real entry is added, and stays absent until then.
 */
export const journey: readonly JourneyMilestone[] = [];
