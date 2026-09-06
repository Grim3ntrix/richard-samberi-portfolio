import type { EducationEntry } from "./types";

/**
 * Education.
 *
 * All values are confirmed facts from the developer's resume, supplied 2026-09-06: Southern
 * Leyte State University, Bachelor of Science in Information Technology, Aug 2020 to
 * May 2024. The section now renders with full metadata in production.
 *
 * The focus line is unchanged; the resume names the same qualification and period.
 */
export const education: readonly EducationEntry[] = [
  {
    id: "bsit",
    credential: "Bachelor of Science in Information Technology",
    institution: "Southern Leyte State University",
    focus: "Major in Programming",
    start: "2020-08",
    end: "2024-05",
  },
];
