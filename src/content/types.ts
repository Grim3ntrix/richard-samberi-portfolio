/**
 * Content model for the portfolio.
 *
 * Rules encoded by these types:
 *
 * - Personal information that has not been supplied is `null` (when the field is
 *   structurally required) or absent (when it is optional). It is never a fake value.
 * - A project can only be rendered once it carries real, developer-confirmed content;
 *   the `Project` union makes that a compile-time requirement rather than a convention.
 * - Deep case-study content is optional and partial by design: a project states only the
 *   sections it can actually evidence, and stays concise otherwise.
 * - These types describe data only. Presentation lives in the app layer.
 */

/* -------------------------------------------------------------------------- */
/* Shared                                                                     */
/* -------------------------------------------------------------------------- */

/** An image with the intrinsic dimensions `next/image` needs and required alt text. */
export interface ImageAsset {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

/** The profile photo. Same shape as any other image asset. */
export type ProfileImage = ImageAsset;

/**
 * Every section the portfolio can render.
 *
 * Doubles as the in-page anchor id, so a call to action, a future nav, and the page itself
 * all agree on what exists — see `isSectionAvailable`.
 */
export type SectionId =
  | "about"
  | "skills"
  | "experience"
  | "education"
  | "journey"
  | "projects"
  | "experiments"
  | "certifications"
  | "learning"
  | "resume"
  | "contact";

/* -------------------------------------------------------------------------- */
/* Site                                                                       */
/* -------------------------------------------------------------------------- */

export interface SiteMeta {
  readonly title: string;
  readonly description: string;
  /** Canonical origin, e.g. `https://example.com`. `null` until a domain is chosen. */
  readonly url: string | null;
  readonly locale: string;
}

/* -------------------------------------------------------------------------- */
/* Links                                                                      */
/* -------------------------------------------------------------------------- */

/**
 * A link the site may render, once a real destination exists.
 *
 * There is deliberately no `phone`. A portfolio does not need a public phone number: email
 * carries any genuine approach, and a number in the page source is harvested for cold calls
 * and SMS spam. Removed here rather than left unused so nothing can add the channel back
 * without the decision being made again.
 */
export type LinkId = "email" | "github" | "linkedin" | "resume";

/**
 * What a link is for. Lets the app tell a way of getting in touch apart from a profile to
 * browse or a document to download, without keeping a second list of the same URLs.
 */
export type LinkKind = "contact" | "profile" | "document";

export interface ProfileLink {
  readonly id: LinkId;
  /** Accessible label. Safe to display even while `href` is null. */
  readonly label: string;
  readonly kind: LinkKind;
  /** One line of recruiter-facing context: what this link leads to. */
  readonly description?: string;
  /**
   * Absolute URL (or `mailto:`), or `null` while the value is unknown.
   * Never a placeholder — a null href must not be rendered as a link.
   */
  readonly href: string | null;
  /**
   * Marks `href` as a stand-in rather than a real destination.
   *
   * Placeholders render during local development so the contact section can be built and
   * designed, and are excluded from production builds, so a recruiter can never reach a
   * dead URL or email an address that does not exist. Delete this flag when the real
   * value lands.
   */
  readonly placeholder?: true;
}

/** A `ProfileLink` narrowed to one that has a real destination. */
export type ResolvedProfileLink = ProfileLink & { readonly href: string };

/* -------------------------------------------------------------------------- */
/* Professional identity                                                      */
/* -------------------------------------------------------------------------- */

/**
 * Job-seeking status. A claim about the developer's situation, so it stays `null` until
 * they state it — an incorrect "open to work" badge is a real-world problem, not a
 * styling gap.
 */
export type AvailabilityStatus = "open-to-opportunities" | "employed" | "unavailable";

export interface Availability {
  readonly status: AvailabilityStatus;
  /** Short badge text, e.g. "Open to opportunities". */
  readonly label: string;
  /** Optional qualifier, e.g. a preferred arrangement. Omit rather than invent. */
  readonly detail?: string;
}

/**
 * Where a call to action leads.
 *
 * A `link` target routes through the same link rules as the contact section, so a call to
 * action can never point at a placeholder in production. A `section` target resolves to an
 * in-page anchor only when that section actually has content.
 */
export type CallToActionTarget =
  | { readonly kind: "link"; readonly id: LinkId }
  | { readonly kind: "section"; readonly id: SectionId };

export interface CallToAction {
  readonly label: string;
  readonly target: CallToActionTarget;
  readonly emphasis: "primary" | "secondary";
}

/** A `CallToAction` whose target exists and is safe to render. */
export interface ResolvedCallToAction {
  readonly label: string;
  readonly href: string;
  readonly emphasis: "primary" | "secondary";
}

export interface Profile {
  readonly name: string;
  /** Job-title positioning. Kept honest; never inflated. */
  readonly role: string;
  /** One-sentence positioning statement. The headline claim of the portfolio. */
  readonly tagline: string;
  /** Longer introduction for the hero, one string per paragraph. May be empty. */
  readonly intro: readonly string[];
  /** `null` until supplied. */
  readonly location: string | null;
  /** `null` until the developer states their status. */
  readonly availability: Availability | null;
  /** `null` until a real image is supplied. */
  readonly image: ProfileImage | null;
  /** Primary and secondary actions. Unresolvable targets are dropped, not faked. */
  readonly actions: readonly CallToAction[];
}

/* -------------------------------------------------------------------------- */
/* About                                                                      */
/* -------------------------------------------------------------------------- */

/**
 * The about section.
 *
 * Deliberately more than a prose blob and deliberately not the resume summary: the resume
 * lists history, this explains how the developer works and where they are heading. Every
 * entry must trace to something the developer has actually said or built.
 */
export interface About {
  /** Professional introduction, one string per paragraph. */
  readonly intro: readonly string[];
  /** What the developer likes working on. */
  readonly interests: readonly string[];
  /** What they are actively building with now. */
  readonly focus: readonly string[];
  /** Where they are heading next. `null` until stated. */
  readonly direction: string | null;
  /** Brief personal/professional context. Omit rather than pad. */
  readonly personalContext?: readonly string[];
}

/* -------------------------------------------------------------------------- */
/* Skills                                                                     */
/* -------------------------------------------------------------------------- */

export type SkillGroupId = "backend" | "frontend" | "database" | "engineering";

export interface SkillGroup {
  readonly id: SkillGroupId;
  readonly label: string;
  /** Technology names only. No self-assessed proficiency levels. */
  readonly skills: readonly string[];
}

/* -------------------------------------------------------------------------- */
/* Projects                                                                   */
/* -------------------------------------------------------------------------- */

/** What kind of thing the project is. */
export type ProjectType =
  | "web-application"
  | "internal-tool"
  | "integration"
  | "experiment"
  | "library";

/**
 * The project's real-world state.
 *
 * Distinct from `status`, which is this content layer's publication state: a project can
 * be `maintained` in the real world and still `draft` here because its case study has not
 * been confirmed.
 */
export type ProjectLifecycle = "in-development" | "maintained" | "completed" | "archived";

/** When the work happened. `end: null` means ongoing. Omit the field rather than guess. */
export interface ProjectPeriod {
  /** Year or `YYYY-MM`. */
  readonly start: string;
  /** Year or `YYYY-MM`; `null` means ongoing. */
  readonly end: string | null;
}

export type ProjectLinkKind = "repository" | "demo" | "case-study";

export interface ProjectLink {
  readonly kind: ProjectLinkKind;
  readonly label: string;
  readonly href: string;
}

/**
 * A screenshot or other visual.
 *
 * Real captured media, or a clearly-marked development placeholder flagged as such — never
 * a mock-up presented as a capture. A generated image of an interface that never existed is
 * a fabricated claim about the software, so `placeholder` exists to keep that distinction
 * explicit in the data rather than resting on whoever wrote the `alt` text.
 */
export interface ProjectMedia extends ImageAsset {
  readonly caption?: string;
  /** Marks the image as a stand-in awaiting a real capture. */
  readonly placeholder?: true;
}

/**
 * One engineering highlight: the strongest version of a technical story, told at two depths.
 *
 * `title` and `summary` are the scannable layer — a recruiter should absorb them in a few
 * seconds. `detail` is optional depth for the reader who keeps going, so the choice of how
 * much to read belongs to the reader, not to the page.
 */
export interface EngineeringHighlight {
  readonly id: string;
  /** The claim in one scannable line. */
  readonly title: string;
  /** One or two sentences: what the work is and why it matters. */
  readonly summary: string;
  /** Deeper detail for a technical reader. Omit rather than pad. */
  readonly detail?: string;
}

/**
 * The recruiter-first presentation of a project.
 *
 * Answers, in order, what a reader scans for: the problem, what was built, the strongest
 * engineering underneath, and what is actually true today. Every claim is subject to the
 * same rule as the rest of the content layer: real values only, no invented metrics, users,
 * or deployment claims. The deep case-study narrative, where one exists, renders after this
 * as "Technical detail" — the showcase is the first impression, not the whole story.
 */
export interface ProjectShowcase {
  /** The real problem the work addresses. One or two paragraphs, no more. */
  readonly problem: readonly string[];
  /** The strongest engineering stories, roughly three to five. */
  readonly highlights: readonly EngineeringHighlight[];
  /**
   * What is true today. Honest status, not business results: an outcome may claim
   * engineering facts (centralized calculations, test coverage) but never users, revenue,
   * or deployment that do not exist.
   */
  readonly outcome: readonly string[];
}

/** A concrete problem hit while building, and what was done about it. */
export interface EngineeringChallenge {
  readonly id: string;
  readonly challenge: string;
  readonly resolution: string;
  /** What measurably changed, only when it can be evidenced. */
  readonly outcome?: string;
}

/**
 * A decision and its reasoning.
 *
 * Demonstrating engineering judgement is a primary goal of this portfolio, so a decision
 * always carries its rationale; alternatives and trade-offs are optional depth.
 */
export interface TechnicalDecision {
  readonly id: string;
  readonly decision: string;
  readonly rationale: string;
  readonly alternatives?: readonly string[];
  readonly tradeoffs?: readonly string[];
}

/** The prose case-study sections, in presentation order. */
export type CaseStudyNarrativeId =
  | "context"
  | "problem"
  | "approach"
  | "architecture"
  | "implementation"
  | "testing"
  | "outcome"
  | "lessons";

/**
 * A deep technical narrative attached to a project.
 *
 * Every member is optional: the model supports a full case study without demanding one, so
 * a project with only a problem and an approach is valid and renders exactly those two.
 * Prose members hold one string per paragraph; challenges and decisions are structured
 * because their shape is genuinely richer than prose.
 *
 * Rendered in a fixed order — see `getCaseStudyNarrative` — so authoring order cannot
 * change how a case study reads.
 */
export interface CaseStudy {
  /** The situation the work sat in: who it was for, what already existed. */
  readonly context?: readonly string[];
  readonly problem?: readonly string[];
  /** How the problem was approached before any code. */
  readonly approach?: readonly string[];
  /** How the solution is put together. */
  readonly architecture?: readonly string[];
  /** How it was actually built. */
  readonly implementation?: readonly string[];
  readonly challenges?: readonly EngineeringChallenge[];
  readonly decisions?: readonly TechnicalDecision[];
  /** Testing and reliability work. */
  readonly testing?: readonly string[];
  /** What shipped and what it changed. No invented metrics. */
  readonly outcome?: readonly string[];
  readonly lessons?: readonly string[];
}

/** One prose case-study section, resolved for rendering. */
export interface CaseStudyNarrativeSection {
  readonly id: CaseStudyNarrativeId;
  readonly heading: string;
  readonly paragraphs: readonly string[];
}

interface ProjectIdentity {
  /** URL-safe identifier. Stable once published. */
  readonly slug: string;
  readonly name: string;
}

/**
 * A project that exists but whose case-study content has not been confirmed yet.
 *
 * Draft entries are deliberately unrenderable: they carry no prose, no stack, and no
 * outcomes, so there is nothing to accidentally publish. `missing` records exactly what
 * the developer still needs to provide.
 */
export interface DraftProject extends ProjectIdentity {
  readonly status: "draft";
  readonly missing: readonly string[];
}

/**
 * A project with enough confirmed content to be shown publicly.
 *
 * `summary`, `role`, and `stack` are required: those three are the minimum that makes a
 * project entry worth a recruiter's attention. Everything else is optional depth — omit
 * rather than guess.
 */
export interface PublishedProject extends ProjectIdentity {
  readonly status: "published";
  readonly summary: string;
  /** The developer's own contribution — not the whole team's. */
  readonly role: string;
  readonly stack: readonly string[];
  readonly type?: ProjectType;
  readonly lifecycle?: ProjectLifecycle;
  readonly period?: ProjectPeriod;
  /** Notable features and capabilities, for the project card. */
  readonly highlights?: readonly string[];
  /** Surfaces the project above the rest — see `getFeaturedProjects`. */
  readonly featured?: true;
  readonly media?: readonly ProjectMedia[];
  readonly links?: readonly ProjectLink[];
  /**
   * The recruiter-first presentation: problem, strongest engineering highlights, and honest
   * outcome, readable in under a minute. See `ProjectShowcase`.
   */
  readonly showcase?: ProjectShowcase;
  readonly caseStudy?: CaseStudy;
  /**
   * Marks the entry as a sample used to evaluate layout rather than a described project.
   *
   * Renders in development and is excluded from production by `getPublishedProjects()`. For
   * a project whose scope is real but whose details are unconfirmed, this is the honest
   * middle ground between a `draft` that shows nothing and a published card that overstates
   * what is known. Delete the flag once the copy is confirmed.
   */
  readonly placeholder?: true;
}

export type Project = DraftProject | PublishedProject;

/* -------------------------------------------------------------------------- */
/* Experiments                                                                */
/* -------------------------------------------------------------------------- */

export type ExperimentStatus = "exploring" | "prototype" | "shipped" | "paused";

/**
 * A small self-directed experiment, including AI experiments.
 *
 * Separate from `Project` on purpose: an experiment is honest about being an experiment,
 * which is what makes it safe to show. This is also the only place AI work belongs — no
 * client or work project is described as AI-powered unless it genuinely is.
 */
export interface Experiment {
  readonly id: string;
  readonly name: string;
  readonly summary: string;
  readonly status: ExperimentStatus;
  readonly stack?: readonly string[];
  /** What the experiment actually taught the developer. */
  readonly learnings?: readonly string[];
  readonly links?: readonly ProjectLink[];
}

/* -------------------------------------------------------------------------- */
/* Learning                                                                   */
/* -------------------------------------------------------------------------- */

/** Something the developer is actively learning. Not a claimed capability. */
export interface LearningTopic {
  readonly id: string;
  readonly label: string;
}

export interface LearningFocus {
  readonly heading: string;
  readonly topics: readonly LearningTopic[];
}

/* -------------------------------------------------------------------------- */
/* Credentials and history                                                    */
/* -------------------------------------------------------------------------- */

/**
 * What kind of credential an entry is.
 *
 * An OJT certificate and a proctored certification are both worth showing but are not the
 * same claim, and collapsing them would overstate the weaker one. The type is required so
 * that distinction is always made explicitly.
 */
export type CredentialType =
  | "certification"
  | "internship-certificate"
  | "professional-credential";

/**
 * Whether the credential is held yet.
 *
 * `upcoming` and `in-progress` exist so a planned certification can be shown honestly
 * instead of being either hidden or misrepresented as earned. Presentation must make the
 * distinction visible — see the credential section in `page.tsx`.
 */
export type CredentialStatus = "earned" | "in-progress" | "upcoming";

/**
 * A credential the developer holds, is working toward, or plans to take.
 *
 * A fabricated certification on a portfolio used for job applications is a false credential
 * claim, so nothing here is populated speculatively: `issuer` is `null` until supplied,
 * every optional field is omitted rather than estimated, and `credentialUrl` must point at a
 * genuine verification page or be absent.
 *
 * Entries whose metadata is still sample data carry `placeholder: true` and are excluded
 * from production builds by `getVisibleCertifications()`, the same mechanism the contact
 * links use. That is what makes it safe to model a credential's layout before its real
 * issuer and date exist.
 */
export interface Certification {
  readonly id: string;
  readonly name: string;
  readonly type: CredentialType;
  readonly status: CredentialStatus;
  /** `null` until the developer supplies the issuing organisation. Never guessed. */
  readonly issuer: string | null;
  /** Year or ISO date. Omit rather than estimate. */
  readonly issuedOn?: string;
  /** Only where the credential genuinely expires. */
  readonly expiresOn?: string;
  /** As printed on the credential. Omit unless known. */
  readonly credentialId?: string;
  /** Verification URL. Omit unless a real one exists. */
  readonly credentialUrl?: string;
  /** One line of context: what the credential covers or how it was earned. */
  readonly description?: string;
  /**
   * The certificate itself. Real scans only — never generated artwork, which could be
   * mistaken for a genuine document.
   */
  readonly image?: ImageAsset;
  /**
   * Marks the entry's metadata as sample data rather than confirmed fact.
   *
   * Renders in development so the credential layout can be evaluated, and is dropped from
   * production builds. Delete the flag once every field is real.
   */
  readonly placeholder?: true;
}

export type EmploymentType =
  | "full-time"
  | "part-time"
  | "contract"
  | "internship"
  | "freelance";

/**
 * A role held. Requires real employer, title, and dates — omit optional fields rather
 * than approximating them.
 */
export interface ExperienceEntry {
  readonly id: string;
  readonly role: string;
  readonly organization: string;
  /** Year or `YYYY-MM`. */
  readonly start: string;
  /** `null` means current. */
  readonly end: string | null;
  readonly employmentType?: EmploymentType;
  readonly location?: string;
  readonly summary?: string;
  readonly highlights?: readonly string[];
  readonly stack?: readonly string[];
}

/**
 * A completed or in-progress qualification.
 *
 * `credential` is the one required fact, because a qualification with no name says nothing.
 * `institution` and `start` are nullable for a specific reason: the developer may know they
 * hold a degree and the year it was awarded without those two values being on record here,
 * and an invented school or enrolment year is a false credential claim rather than a styling
 * stand-in. A null renders as omitted detail, never as a guess.
 */
export interface EducationEntry {
  readonly id: string;
  /** The qualification as awarded, e.g. "BS Information Technology". */
  readonly credential: string;
  /** `null` until the institution name is supplied. Never inferred from anything else. */
  readonly institution: string | null;
  /** Year or `YYYY-MM`; `null` when the start date is not on record. */
  readonly start: string | null;
  /** Year or `YYYY-MM`; `null` means in progress. */
  readonly end: string | null;
  /** Field or specialisation, when it adds something the credential does not. */
  readonly focus?: string;
  readonly highlights?: readonly string[];
}

/**
 * A step in the developer's engineering journey.
 *
 * The journey is the narrative layer over experience and education: how the developer got
 * here and how they have grown, rather than a list of employers. Entries are ordered
 * oldest-first in the data and reversed for display where a recent-first reading is wanted.
 */
export interface JourneyMilestone {
  readonly id: string;
  /** A real year or range, e.g. "2024" or "2023–2024". Never approximated. */
  readonly period: string;
  readonly title: string;
  readonly description: string;
  readonly kind?: "education" | "work" | "learning" | "project";
}

/* -------------------------------------------------------------------------- */
/* Contact                                                                    */
/* -------------------------------------------------------------------------- */

/**
 * How to reach the developer.
 *
 * Owns the link registry, so every URL in the portfolio — contact section, calls to
 * action, recruiter resources — has exactly one definition and one set of rules.
 */
export interface Contact {
  /** An invitation to get in touch. No promises about response times. */
  readonly blurb: readonly string[];
  /** Best first point of contact. `null` until a real channel exists. */
  readonly preferredChannel: LinkId | null;
  readonly channels: readonly ProfileLink[];
}
