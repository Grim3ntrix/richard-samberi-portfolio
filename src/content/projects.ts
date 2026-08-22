import type { Project, PublishedProject } from "./types";

/**
 * What every project needs before it can move from draft to published.
 * Mirrors the per-project gap recorded in `.claude/project-context.md`.
 */
const CASE_STUDY_REQUIREMENTS = [
  "summary",
  "role and scope",
  "technology stack",
  "timeline (real start and end dates)",
  "verifiable outcomes",
  "repository or demo link",
] as const;

/**
 * Project entries.
 *
 * All four are candidate case-study subjects named by the developer. None has confirmed
 * case-study content yet, so all four are drafts and none is rendered — see
 * `getPublishedProjects`. Populating one means replacing its entry with a
 * `PublishedProject`, which the type system will not accept until every required field
 * is present.
 *
 * A published entry needs only `summary`, `role`, and `stack`. Everything beyond that is
 * optional depth — type, lifecycle, period, highlights, media, links, and an optional
 * `caseStudy` carrying the full technical narrative (context, problem, approach,
 * architecture, implementation, challenges, decisions, testing, outcome, lessons). Any
 * subset of those sections is valid, so a thinly evidenced project stays short instead of
 * being padded out. See `CaseStudy` in `types.ts`.
 *
 * Nothing here may be invented: no summaries, stacks, metrics, user counts, or outcomes.
 */
export const projects: readonly Project[] = [
  {
    slug: "itrack-repair",
    name: "ItrackRepair",
    status: "draft",
    missing: [...CASE_STUDY_REQUIREMENTS],
  },
  {
    slug: "rfid-school-attendance",
    name: "RFID School Attendance",
    status: "draft",
    missing: [...CASE_STUDY_REQUIREMENTS],
  },
  {
    slug: "pos",
    name: "POS-related work",
    status: "draft",
    missing: ["confirmed project name", ...CASE_STUDY_REQUIREMENTS],
  },
  {
    slug: "memorial-management",
    name: "Memorial Management / inventory-related work",
    status: "draft",
    missing: ["confirmed project name", ...CASE_STUDY_REQUIREMENTS],
  },
];

export function isPublishedProject(project: Project): project is PublishedProject {
  return project.status === "published";
}
