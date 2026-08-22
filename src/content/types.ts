/**
 * Content model for the portfolio.
 *
 * Rules encoded by these types:
 *
 * - Personal information that has not been supplied is `null` (when the field is
 *   structurally required) or absent (when it is optional). It is never a fake value.
 * - A project can only be rendered once it carries real, developer-confirmed content;
 *   the `Project` union makes that a compile-time requirement rather than a convention.
 * - These types describe data only. Presentation lives in the app layer.
 */

/** A link the site may render, once a real destination exists. */
export type LinkId = "email" | "github" | "linkedin" | "resume";

export interface ProfileLink {
  readonly id: LinkId;
  /** Accessible label. Safe to display even while `href` is null. */
  readonly label: string;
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

export interface ProfileImage {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface Profile {
  readonly name: string;
  /** Job-title positioning. Kept honest; never inflated. */
  readonly role: string;
  readonly summary: string;
  /** Long-form "about me", one string per paragraph. */
  readonly about: readonly string[];
  /** `null` until supplied. */
  readonly location: string | null;
  /** `null` until a real image is supplied. */
  readonly image: ProfileImage | null;
  readonly links: readonly ProfileLink[];
}

export interface SiteMeta {
  readonly title: string;
  readonly description: string;
  /** Canonical origin, e.g. `https://example.com`. `null` until a domain is chosen. */
  readonly url: string | null;
  readonly locale: string;
}

export type SkillGroupId = "backend" | "frontend" | "database" | "engineering";

export interface SkillGroup {
  readonly id: SkillGroupId;
  readonly label: string;
  /** Technology names only. No self-assessed proficiency levels. */
  readonly skills: readonly string[];
}

export type ProjectLinkKind = "repository" | "demo" | "case-study";

export interface ProjectLink {
  readonly kind: ProjectLinkKind;
  readonly label: string;
  readonly href: string;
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

/** A project with enough confirmed content to be shown publicly. */
export interface PublishedProject extends ProjectIdentity {
  readonly status: "published";
  readonly summary: string;
  /** The developer's own contribution — not the whole team's. */
  readonly role: string;
  readonly stack: readonly string[];
  /** Optional: omit rather than guess. */
  readonly timeline?: string;
  readonly highlights?: readonly string[];
  readonly links?: readonly ProjectLink[];
}

export type Project = DraftProject | PublishedProject;

/** Something the developer is actively learning. Not a claimed capability. */
export interface LearningTopic {
  readonly id: string;
  readonly label: string;
}

export interface LearningFocus {
  readonly heading: string;
  readonly topics: readonly LearningTopic[];
}

/**
 * A credential the developer actually holds.
 *
 * Never populated speculatively. A fabricated certification on a portfolio used for job
 * applications is a false credential claim, so every entry needs a real issuer, and
 * `credentialUrl` must point at a genuine verification page or be omitted.
 */
export interface Certification {
  readonly id: string;
  readonly name: string;
  readonly issuer: string;
  /** Year or ISO date. Omit rather than estimate. */
  readonly issuedOn?: string;
  /** Verification URL. Omit unless a real one exists. */
  readonly credentialUrl?: string;
}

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
  readonly summary?: string;
  readonly highlights?: readonly string[];
  readonly stack?: readonly string[];
}
