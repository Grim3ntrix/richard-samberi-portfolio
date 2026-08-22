/**
 * Public content API.
 *
 * The app layer imports from `@/content` only — never from the individual data modules.
 * The selectors here enforce the content rules that must not depend on a component
 * remembering them:
 *
 * - unsupplied links are filtered out, so a null href can never reach the DOM
 * - placeholder links are filtered out of production builds, so no fake address ships
 * - unconfirmed projects are filtered out, so nothing unverified can be rendered
 */

import { certifications } from "./certifications";
import { experience } from "./experience";
import { learningFocus } from "./learning";
import { profile } from "./profile";
import { isPublishedProject, projects } from "./projects";
import { site } from "./site";
import { skillGroups } from "./skills";
import type {
  Certification,
  DraftProject,
  ExperienceEntry,
  LearningFocus,
  Profile,
  Project,
  ProjectLink,
  ProjectLinkKind,
  ProfileImage,
  ProfileLink,
  PublishedProject,
  ResolvedProfileLink,
  SiteMeta,
  SkillGroup,
  SkillGroupId,
} from "./types";

export type {
  Certification,
  DraftProject,
  ExperienceEntry,
  LearningFocus,
  Profile,
  Project,
  ProjectLink,
  ProjectLinkKind,
  ProfileImage,
  ProfileLink,
  PublishedProject,
  ResolvedProfileLink,
  SiteMeta,
  SkillGroup,
  SkillGroupId,
};

export { certifications, experience, learningFocus, profile, site, skillGroups };

/**
 * Placeholder content is visible while developing so sections can be built and designed,
 * and excluded from production builds so nothing fake ever ships.
 */
const includePlaceholders = process.env.NODE_ENV !== "production";

/**
 * Profile links that have a real destination. Never includes nulls. Placeholder links are
 * included in development only.
 */
export function getVisibleLinks(): readonly ResolvedProfileLink[] {
  return profile.links.filter(
    (link): link is ResolvedProfileLink =>
      typeof link.href === "string" &&
      link.href.trim().length > 0 &&
      (includePlaceholders || link.placeholder !== true),
  );
}

/** True when any link on the page is a stand-in rather than a real destination. */
export function hasPlaceholderLinks(): boolean {
  return getVisibleLinks().some((link) => link.placeholder === true);
}

/** Projects with confirmed case-study content. Currently empty by design. */
export function getPublishedProjects(): readonly PublishedProject[] {
  return projects.filter(isPublishedProject);
}

/** Projects still awaiting developer input. Not for display. */
export function getDraftProjects(): readonly DraftProject[] {
  return projects.filter((project): project is DraftProject => project.status === "draft");
}

export function findPublishedProject(slug: string): PublishedProject | undefined {
  return getPublishedProjects().find((project) => project.slug === slug);
}

/**
 * Canonical site origin as a `URL`, or `undefined` while no domain is chosen — so
 * metadata never resolves against a made-up host.
 */
export function getSiteUrl(): URL | undefined {
  return site.url ? new URL(site.url) : undefined;
}
