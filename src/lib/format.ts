import type {
  CredentialStatus,
  CredentialType,
  EducationEntry,
  EmploymentType,
  ProjectLifecycle,
  ProjectPeriod,
} from "@/content";

/**
 * Display formatting for content-layer values.
 *
 * Lives here rather than in a component because the page and the project card both need it,
 * and because it keeps one rule in one place: the content layer stores dates and enum members
 * machine-readable — sortable, comparable, safe to reason about — and every conversion to
 * English happens through this module.
 *
 * The label maps are `Record`s over their unions on purpose. Adding an employment type or a
 * credential status is then a compile error here, rather than a raw hyphenated identifier
 * quietly appearing in a metadata line.
 */

/** Joins metadata fragments with a middot, dropping anything unset. */
export function metaLine(...parts: readonly (string | null | undefined)[]): string {
  return parts.filter(Boolean).join(" · ");
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

/** `YYYY-MM` as prose; a bare year, or anything unrecognised, is returned unchanged. */
export function formatMonthYear(value: string): string {
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) return value;

  const month = MONTHS[Number(match[2]) - 1];
  return month ? `${month} ${match[1]}` : value;
}

/** A date range, with a null end meaning current. */
export function formatDateRange(start: string, end: string | null): string {
  return `${formatMonthYear(start)} – ${end ? formatMonthYear(end) : "Present"}`;
}

export function formatPeriod(period: ProjectPeriod): string {
  return formatDateRange(period.start, period.end);
}

/**
 * A study period from whatever dates are actually on record.
 *
 * Reads "Graduated 2024" when only the award year is known, rather than rendering a range
 * against a missing start date — a range would require inventing an enrolment year.
 */
export function formatStudyPeriod(entry: EducationEntry): string | null {
  if (entry.start && entry.end) return `${formatMonthYear(entry.start)} – ${formatMonthYear(entry.end)}`;
  if (entry.start) return `${formatMonthYear(entry.start)} – Present`;
  if (entry.end) return `Graduated ${formatMonthYear(entry.end)}`;
  return null;
}

export const EMPLOYMENT_TYPE_LABEL: Record<EmploymentType, string> = {
  "full-time": "Full-time",
  "part-time": "Part-time",
  contract: "Contract",
  internship: "Internship",
  freelance: "Freelance",
};

export const PROJECT_LIFECYCLE_LABEL: Record<ProjectLifecycle, string> = {
  "in-development": "In development",
  maintained: "Maintained",
  completed: "Completed",
  archived: "Archived",
};

export const CREDENTIAL_TYPE_LABEL: Record<CredentialType, string> = {
  certification: "Certification",
  "internship-certificate": "Internship certificate",
  "professional-credential": "Professional credential",
};

/**
 * Credential status as a display label.
 *
 * `earned` returns `null` deliberately. Labelling what is held is noise — it is the default
 * reading of a credential on a portfolio — whereas `upcoming` and `in-progress` must always
 * be stated, because a planned certification shown without its status reads as an earned one.
 */
export function formatCredentialStatus(status: CredentialStatus): string | null {
  switch (status) {
    case "earned":
      return null;
    case "in-progress":
      return "In progress";
    case "upcoming":
      return "Upcoming";
  }
}
