import type { ExperienceEntry } from "./types";

/**
 * Roles held.
 *
 * Deliberately empty. Employers, job titles, and dates cannot be placeholder-filled on a
 * portfolio used for job applications — a fake employer or an invented date range is a
 * false employment claim, not a styling stand-in. No employer or date has been provided.
 *
 * The section renders as soon as a real entry is added, and stays absent until then.
 */
export const experience: readonly ExperienceEntry[] = [];
