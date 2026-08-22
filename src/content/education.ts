import type { EducationEntry } from "./types";

/**
 * Education.
 *
 * Deliberately empty, for the same reason as `experience.ts` and `certifications.ts`: an
 * invented institution, degree, or date range is a false credential claim on a document
 * used for job applications, not a styling stand-in. No education detail has been provided.
 *
 * The section renders as soon as a real entry is added, and stays absent until then.
 */
export const education: readonly EducationEntry[] = [];
