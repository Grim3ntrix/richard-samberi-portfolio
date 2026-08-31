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
 * - a call to action resolves only when its destination genuinely exists
 * - a case study renders in one canonical order, whatever order it was authored in
 */

import { about } from "./about";
import { certifications } from "./certifications";
import { contact } from "./contact";
import { education } from "./education";
import { experience } from "./experience";
import { experiments } from "./experiments";
import { journey } from "./journey";
import { learningFocus } from "./learning";
import { profile } from "./profile";
import { isPublishedProject, projects } from "./projects";
import { site } from "./site";
import { skillGroups } from "./skills";
import type {
  About,
  Availability,
  AvailabilityStatus,
  CallToAction,
  CallToActionTarget,
  CaseStudy,
  CaseStudyNarrativeId,
  CaseStudyNarrativeSection,
  Certification,
  Contact,
  CredentialStatus,
  CredentialType,
  DraftProject,
  EducationEntry,
  EmploymentType,
  EngineeringChallenge,
  EngineeringHighlight,
  Experiment,
  ExperimentStatus,
  ExperienceEntry,
  ImageAsset,
  JourneyMilestone,
  LearningFocus,
  LearningTopic,
  LinkId,
  LinkKind,
  Profile,
  Project,
  ProjectLifecycle,
  ProjectLink,
  ProjectLinkKind,
  ProjectMedia,
  ProjectPeriod,
  ProjectShowcase,
  ProjectType,
  ProfileImage,
  ProfileLink,
  PublishedProject,
  ResolvedCallToAction,
  ResolvedProfileLink,
  SectionId,
  SiteMeta,
  SkillGroup,
  SkillGroupId,
  TechnicalDecision,
} from "./types";

export type {
  About,
  Availability,
  AvailabilityStatus,
  CallToAction,
  CallToActionTarget,
  CaseStudy,
  CaseStudyNarrativeId,
  CaseStudyNarrativeSection,
  Certification,
  Contact,
  CredentialStatus,
  CredentialType,
  DraftProject,
  EducationEntry,
  EmploymentType,
  EngineeringChallenge,
  EngineeringHighlight,
  Experiment,
  ExperimentStatus,
  ExperienceEntry,
  ImageAsset,
  JourneyMilestone,
  LearningFocus,
  LearningTopic,
  LinkId,
  LinkKind,
  Profile,
  Project,
  ProjectLifecycle,
  ProjectLink,
  ProjectLinkKind,
  ProjectMedia,
  ProjectPeriod,
  ProjectShowcase,
  ProjectType,
  ProfileImage,
  ProfileLink,
  PublishedProject,
  ResolvedCallToAction,
  ResolvedProfileLink,
  SectionId,
  SiteMeta,
  SkillGroup,
  SkillGroupId,
  TechnicalDecision,
};

export {
  about,
  certifications,
  contact,
  education,
  experience,
  experiments,
  journey,
  learningFocus,
  profile,
  site,
  skillGroups,
};

/**
 * Placeholder content is visible while developing so sections can be built and designed,
 * and excluded from production builds so nothing fake ever ships.
 *
 * The switch is an explicit opt-in rather than a `NODE_ENV !== "production"` test, for two
 * reasons. First, correctness: verified on Next 16.3.2, the module that renders a
 * prerendered route during `next build` sees `process.env.NODE_ENV === "development"`, so a
 * negated production test does not engage and placeholder links reached the built HTML.
 * Second, direction of failure: a misread flag should hide a real section, never publish a
 * fake email address, so the default with no environment at all is "exclude".
 *
 * `.env.development` sets this, and Next loads that file for `next dev` only.
 */
const includePlaceholders = process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === "true";

/* -------------------------------------------------------------------------- */
/* Links                                                                      */
/* -------------------------------------------------------------------------- */

/**
 * Contact channels and profile links that have a real destination. Never includes nulls.
 * Placeholder links are included in development only.
 */
export function getVisibleLinks(): readonly ResolvedProfileLink[] {
  return contact.channels.filter(
    (link): link is ResolvedProfileLink =>
      typeof link.href === "string" &&
      link.href.trim().length > 0 &&
      (includePlaceholders || link.placeholder !== true),
  );
}

/** One link by id, or `undefined` when it has no destination that may be rendered. */
export function getLink(id: LinkId): ResolvedProfileLink | undefined {
  return getVisibleLinks().find((link) => link.id === id);
}

/** The developer's preferred first point of contact, when it resolves to a real one. */
export function getPreferredChannel(): ResolvedProfileLink | undefined {
  return contact.preferredChannel ? getLink(contact.preferredChannel) : undefined;
}

/** Priority a recruiter reads in: the document first, then proof of work, then contact. */
const RECRUITER_LINK_ORDER: readonly LinkId[] = ["resume", "github", "linkedin", "email"];

/**
 * Recruiter-oriented links — resume, code, professional profile, contact — in the order a
 * recruiter is most likely to want them, rather than authoring order.
 */
export function getRecruiterLinks(): readonly ResolvedProfileLink[] {
  const visible = getVisibleLinks();
  return RECRUITER_LINK_ORDER.flatMap((id) => visible.filter((link) => link.id === id));
}

/** True when any link on the page is a stand-in rather than a real destination. */
export function hasPlaceholderLinks(): boolean {
  return getVisibleLinks().some((link) => link.placeholder === true);
}

/* -------------------------------------------------------------------------- */
/* Projects                                                                   */
/* -------------------------------------------------------------------------- */

/**
 * Projects that may be rendered.
 *
 * Sample entries render in development and are excluded from production, on the same rule as
 * the contact links and the credentials — so a card whose copy is not yet confirmed cannot
 * reach a recruiter.
 *
 * Placeholder screenshots are stripped separately, because a project can be real while its
 * screenshot is not: the confirmed projects are described from evidence but none has a captured
 * screen yet. Production therefore renders those cards without an image rather than with a
 * stand-in frame, which would read as an unfinished page.
 */
export function getPublishedProjects(): readonly PublishedProject[] {
  const published = projects
    .filter(isPublishedProject)
    .filter((project) => includePlaceholders || project.placeholder !== true);

  return includePlaceholders ? published : published.map(withoutPlaceholderMedia);
}

/** The same project with any stand-in screenshot removed, or unchanged when it has none. */
function withoutPlaceholderMedia(project: PublishedProject): PublishedProject {
  const { media, ...rest } = project;
  if (!media?.some((item) => item.placeholder === true)) return project;

  const real = media.filter((item) => item.placeholder !== true);
  return real.length > 0 ? { ...rest, media: real } : rest;
}

/** True when any rendered project card is a sample, or is showing a stand-in screenshot. */
export function hasPlaceholderProjects(): boolean {
  return getPublishedProjects().some(
    (project) =>
      project.placeholder === true ||
      project.media?.some((item) => item.placeholder === true) === true,
  );
}

/** Published projects the developer wants shown first. */
export function getFeaturedProjects(): readonly PublishedProject[] {
  return getPublishedProjects().filter((project) => project.featured === true);
}

/** Projects still awaiting developer input. Not for display. */
export function getDraftProjects(): readonly DraftProject[] {
  return projects.filter((project): project is DraftProject => project.status === "draft");
}

export function findPublishedProject(slug: string): PublishedProject | undefined {
  return getPublishedProjects().find((project) => project.slug === slug);
}

/* -------------------------------------------------------------------------- */
/* Case studies                                                               */
/* -------------------------------------------------------------------------- */

/**
 * The canonical reading order of a case study, with each section's heading.
 *
 * Defined once here so every case study reads the same way regardless of the order its
 * fields were written in, and so a new section cannot be forgotten by a renderer.
 */
const CASE_STUDY_NARRATIVE: readonly {
  readonly id: CaseStudyNarrativeId;
  readonly heading: string;
  readonly select: (caseStudy: CaseStudy) => readonly string[] | undefined;
}[] = [
  { id: "context", heading: "Context", select: (c) => c.context },
  { id: "problem", heading: "Problem", select: (c) => c.problem },
  { id: "approach", heading: "Approach", select: (c) => c.approach },
  { id: "architecture", heading: "Architecture", select: (c) => c.architecture },
  { id: "implementation", heading: "Implementation", select: (c) => c.implementation },
  { id: "testing", heading: "Testing", select: (c) => c.testing },
  { id: "outcome", heading: "Outcome", select: (c) => c.outcome },
  { id: "lessons", heading: "Lessons learned", select: (c) => c.lessons },
];

/** The prose sections a case study actually has, in canonical order. */
export function getCaseStudyNarrative(
  caseStudy: CaseStudy,
): readonly CaseStudyNarrativeSection[] {
  return CASE_STUDY_NARRATIVE.flatMap(({ id, heading, select }) => {
    const paragraphs = select(caseStudy);
    return paragraphs && paragraphs.length > 0 ? [{ id, heading, paragraphs }] : [];
  });
}

/**
 * True when a project carries any case-study content worth its own page.
 *
 * A type guard, so the caller that branches on it — the case-study route — holds a narrowed
 * project whose `caseStudy` is defined, without re-deriving the check.
 */
export function hasCaseStudy(
  project: PublishedProject,
): project is PublishedProject & { readonly caseStudy: CaseStudy } {
  const caseStudy = project.caseStudy;
  if (!caseStudy) return false;
  return (
    getCaseStudyNarrative(caseStudy).length > 0 ||
    (caseStudy.challenges?.length ?? 0) > 0 ||
    (caseStudy.decisions?.length ?? 0) > 0
  );
}

/**
 * True when a project has anything worth its own page: a recruiter-first showcase, a deep
 * case study, or both.
 *
 * The one selector both the route and the project card read, so a card can never advertise
 * a page that does not exist — whatever shape the detail content takes, one place decides.
 */
export function hasProjectDetail(project: PublishedProject): boolean {
  const showcase = project.showcase;
  if (showcase) {
    return (
      showcase.problem.length > 0 ||
      showcase.highlights.length > 0 ||
      showcase.outcome.length > 0 ||
      hasCaseStudy(project)
    );
  }
  return hasCaseStudy(project);
}

/* -------------------------------------------------------------------------- */
/* Credentials                                                                */
/* -------------------------------------------------------------------------- */

/**
 * Credentials that may be shown.
 *
 * Sample entries render in development and are excluded from production, on the same rule as
 * the contact links: a credential whose issuer and verification URL are unconfirmed must not
 * reach a recruiter, because an unverifiable credential claim is worse than no claim.
 */
export function getVisibleCertifications(): readonly Certification[] {
  return certifications.filter(
    (certification) => includePlaceholders || certification.placeholder !== true,
  );
}

/** True when any rendered credential is sample data rather than confirmed metadata. */
export function hasPlaceholderCertifications(): boolean {
  return getVisibleCertifications().some(
    (certification) => certification.placeholder === true,
  );
}

/* -------------------------------------------------------------------------- */
/* Education                                                                  */
/* -------------------------------------------------------------------------- */

/**
 * Text marking a value the developer has not supplied yet.
 *
 * Bracketed and lowercase so it cannot be misread as a real organisation name if it is ever
 * seen outside development. It is only ever substituted when `includePlaceholders` is on.
 */
const PENDING = "[pending confirmation]";

/**
 * Education entries, with unsupplied detail marked in development.
 *
 * The entries themselves are real. Only the institution name is missing, and substituting a
 * visible stand-in here — rather than storing one in `education.ts` — means the data module
 * keeps saying exactly what is true (`null`), while the layout can still be evaluated with
 * the field populated. Production renders the entry without the institution line.
 */
export function getEducation(): readonly EducationEntry[] {
  if (!includePlaceholders) return education;

  return education.map((entry) =>
    entry.institution === null ? { ...entry, institution: `Institution ${PENDING}` } : entry,
  );
}

/* -------------------------------------------------------------------------- */
/* Sections                                                                   */
/* -------------------------------------------------------------------------- */

/**
 * Whether each section has real content.
 *
 * One source of truth for "does this section exist?", so the page, the hero actions, and the
 * navigation cannot disagree — which is what would otherwise produce a nav item or a call to
 * action pointing at an anchor that was never rendered. Typed as a `Record` over `SectionId`
 * so adding a section is a compile error until it is answered here.
 *
 * Declaration order is page order: `getAvailableSections()` returns these keys in sequence,
 * so the page and the navigation read the same running order from one list.
 */
const SECTION_HAS_CONTENT: Record<SectionId, () => boolean> = {
  about: () =>
    about.intro.length > 0 ||
    about.interests.length > 0 ||
    about.focus.length > 0 ||
    about.direction !== null,
  projects: () => getPublishedProjects().length > 0,
  skills: () => skillGroups.length > 0,
  experience: () => experience.length > 0,
  education: () => education.length > 0,
  certifications: () => getVisibleCertifications().length > 0,
  learning: () => learningFocus.topics.length > 0,
  journey: () => journey.length > 0,
  experiments: () => experiments.length > 0,
  /*
   * The recruiter-resource section. Distinct from `contact`: this one is the document and
   * profile links a recruiter goes looking for, while `contact` is how to start a
   * conversation. It needs at least one of those resources to be worth rendering — a
   * heading over a single email link would be a section for its own sake.
   */
  resume: () => getRecruiterLinks().length > 0,
  contact: () => getVisibleLinks().length > 0,
};

export function isSectionAvailable(id: SectionId): boolean {
  return SECTION_HAS_CONTENT[id]();
}

/** Every section that has content, in page order. */
export function getAvailableSections(): readonly SectionId[] {
  return (Object.keys(SECTION_HAS_CONTENT) as SectionId[]).filter(isSectionAvailable);
}

/* -------------------------------------------------------------------------- */
/* Calls to action                                                            */
/* -------------------------------------------------------------------------- */

function resolveCallToActionTarget(target: CallToActionTarget): string | null {
  if (target.kind === "section") {
    return isSectionAvailable(target.id) ? `#${target.id}` : null;
  }
  return getLink(target.id)?.href ?? null;
}

/**
 * Hero actions whose destination exists.
 *
 * An action pointing at an empty section or an unsupplied link is dropped rather than
 * rendered as a dead button, so the hero is honest about what the portfolio can show.
 */
export function getCallToActions(): readonly ResolvedCallToAction[] {
  return profile.actions.flatMap((action) => {
    const href = resolveCallToActionTarget(action.target);
    return href ? [{ label: action.label, href, emphasis: action.emphasis }] : [];
  });
}

/* -------------------------------------------------------------------------- */
/* Site                                                                       */
/* -------------------------------------------------------------------------- */

/**
 * Canonical site origin as a `URL`, or `undefined` while no domain is chosen — so
 * metadata never resolves against a made-up host.
 */
export function getSiteUrl(): URL | undefined {
  return site.url ? new URL(site.url) : undefined;
}
