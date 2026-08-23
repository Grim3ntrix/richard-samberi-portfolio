import type { EducationEntry } from "./types";

/**
 * Education.
 *
 * The qualification, its specialisation, and the year it was awarded are confirmed facts
 * supplied by the developer, so the section renders in production.
 *
 * Two fields are deliberately `null`. The institution name has not been supplied, and it
 * must not be inferred from anything else in this repository — an organisation appearing in
 * `experience.ts` is not evidence of where a degree was taken, and naming the wrong school
 * on a document used for job applications is a false credential claim. The enrolment year is
 * absent for the same reason: "graduated 2024" says nothing about when study began, and a
 * four-year assumption is a guess dressed as a fact.
 *
 * `getEducation()` substitutes an obvious stand-in for a null institution in development
 * only, so the layout can be evaluated without the placeholder ever reaching production.
 * Supply the real values and the stand-in disappears on its own.
 */
export const education: readonly EducationEntry[] = [
  {
    id: "bsit",
    credential: "Bachelor of Science in Information Technology",
    institution: null,
    focus: "Major in Programming",
    start: null,
    end: "2024",
  },
];
