import Image from "next/image";
import type { ReactNode } from "react";

import { ActionLink, Container, ProjectCard, Section, TagList } from "@/components";
import {
  about,
  contact,
  experience,
  experiments,
  getCallToActions,
  getEducation,
  getFeaturedProjects,
  getPublishedProjects,
  getRecruiterLinks,
  getPreferredChannel,
  getVisibleCertifications,
  hasPlaceholderCertifications,
  hasPlaceholderLinks,
  hasPlaceholderProjects,
  isSectionAvailable,
  journey,
  learningFocus,
  profile,
  skillGroups,
} from "@/content";
import {
  CREDENTIAL_TYPE_LABEL,
  EMPLOYMENT_TYPE_LABEL,
  formatCredentialStatus,
  formatDateRange,
  formatMonthYear,
  formatStudyPeriod,
  metaLine,
} from "@/lib/format";

/**
 * The portfolio page.
 *
 * Section order answers a recruiter's questions in the order they ask them: who is this,
 * what have they built, what with, where did they learn it, what can be verified, and how do
 * I reach them. Projects sit directly after the introduction because they are the strongest
 * evidence the page has; skills follow them rather than leading, so capabilities are read
 * against work that demonstrates them.
 *
 * Every section is gated on `isSectionAvailable`, the same source the navigation and the hero
 * actions resolve against, so a section, its anchor, and every link to it agree by
 * construction. An unsupplied value produces no heading, no empty state, and no dead link.
 */

/** Sections are separated by a hairline with equal space either side. */
const SECTION_RULE = "border-t border-line py-section";

/** Supporting detail: dates, organisations, statuses. Recessed by size and colour. */
const META = "text-meta text-ink-subtle";

/** Bulleted supporting points, constrained to the reading measure. */
const BULLETS =
  "flex max-w-measure list-disc flex-col gap-1 pl-5 text-small text-ink-muted marker:text-ink-subtle";

/** A field name above its value. Weight carries it, so it needs no uppercase treatment. */
const FIELD_LABEL = "text-small font-semibold text-ink";

/** Prose column: paragraphs at the reading measure. */
const PROSE = "flex max-w-measure flex-col gap-4";

export default function HomePage() {
  const actions = getCallToActions();
  const projects = orderProjects();
  const certifications = getVisibleCertifications();
  const recruiterLinks = getRecruiterLinks();
  const preferredChannel = getPreferredChannel();

  return (
    <Container className="flex flex-col">
      {/*
        The hero. A `<header>` rather than a `Section`, because it holds the page's only `h1`
        and is not an anchored destination — the name is the heading, not a section title.
      */}
      <header className="flex flex-col gap-rhythm py-section">
        {profile.image ? (
          <Image
            src={profile.image.src}
            alt={profile.image.alt}
            width={profile.image.width}
            height={profile.image.height}
            className="size-20 rounded-full border border-line object-cover"
            priority
          />
        ) : null}

        <div className="flex flex-col gap-2">
          <p className="text-small font-medium text-ink-muted">{profile.role}</p>
          <h1 className="text-display">{profile.name}</h1>
          {profile.location || profile.availability ? (
            <p className={META}>
              {metaLine(
                profile.location,
                profile.availability
                  ? metaLine(profile.availability.label, profile.availability.detail)
                  : null,
              )}
            </p>
          ) : null}
        </div>

        <p className="max-w-measure text-lede text-ink-muted">{profile.tagline}</p>

        {profile.intro.length > 0 ? (
          <div className={PROSE}>
            {profile.intro.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        ) : null}

        {actions.length > 0 ? (
          <ul className="flex flex-wrap gap-3">
            {actions.map((action) => (
              <li key={action.label}>
                <ActionLink href={action.href} emphasis={action.emphasis}>
                  {action.label}
                </ActionLink>
              </li>
            ))}
          </ul>
        ) : null}
      </header>

      {isSectionAvailable("about") ? (
        <Section id="about" title="About" className={SECTION_RULE}>
          <div className={PROSE}>
            {about.intro.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {about.interests.length > 0 || about.focus.length > 0 ? (
            <div className="grid gap-rhythm sm:grid-cols-2">
              {about.interests.length > 0 ? (
                <div className="flex flex-col gap-2">
                  <h3 className={FIELD_LABEL}>Interests</h3>
                  <ul className={BULLETS}>
                    {about.interests.map((interest) => (
                      <li key={interest}>{interest}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {about.focus.length > 0 ? (
                <div className="flex flex-col gap-2">
                  <h3 className={FIELD_LABEL}>Current focus</h3>
                  <ul className={BULLETS}>
                    {about.focus.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          ) : null}

          {about.direction ? <p className="max-w-measure">{about.direction}</p> : null}

          {about.personalContext && about.personalContext.length > 0 ? (
            <div className={`${PROSE} text-ink-muted`}>
              {about.personalContext.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          ) : null}
        </Section>
      ) : null}

      {isSectionAvailable("projects") ? (
        <Section id="projects" title="Selected projects" className={SECTION_RULE}>
          {hasPlaceholderProjects() ? (
            <DevelopmentNotice>
              Development only: entries marked as samples, and every placeholder screenshot,
              are excluded from production builds.
            </DevelopmentNotice>
          ) : null}

          {/*
            Two columns from the small breakpoint up. The cards carry their own internal
            rhythm, so the grid only has to space them.
          */}
          <ul className="grid gap-rhythm sm:grid-cols-2">
            {projects.map((project) => (
              <li key={project.slug} className="flex">
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {isSectionAvailable("skills") ? (
        <Section id="skills" title="Technologies" className={SECTION_RULE}>
          <p className="max-w-measure text-ink-muted">
            The stack behind the projects above. Listed without proficiency ratings - the
            work is the evidence.
          </p>
          <dl className="grid gap-rhythm sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.id} className="flex flex-col gap-2">
                <dt className={FIELD_LABEL}>{group.label}</dt>
                <dd>
                  <TagList items={group.skills} label={`${group.label} technologies`} />
                </dd>
              </div>
            ))}
          </dl>
        </Section>
      ) : null}

      {isSectionAvailable("experience") ? (
        <Section id="experience" title="Experience" className={SECTION_RULE}>
          <ul className="flex flex-col gap-rhythm">
            {experience.map((entry) => (
              <li key={entry.id} className="flex flex-col gap-2">
                <h3 className="text-heading">{entry.role}</h3>
                <p className={META}>
                  {metaLine(
                    entry.organization,
                    formatDateRange(entry.start, entry.end),
                    entry.location,
                    entry.employmentType
                      ? EMPLOYMENT_TYPE_LABEL[entry.employmentType]
                      : null,
                  )}
                </p>
                {entry.summary ? <p className="max-w-measure">{entry.summary}</p> : null}
                {entry.highlights && entry.highlights.length > 0 ? (
                  <ul className={BULLETS}>
                    {entry.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                ) : null}
                {entry.stack ? (
                  <TagList items={entry.stack} label={`${entry.role} technologies`} />
                ) : null}
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {isSectionAvailable("education") ? (
        <Section id="education" title="Education" className={SECTION_RULE}>
          <ul className="flex flex-col gap-rhythm">
            {getEducation().map((entry) => (
              <li key={entry.id} className="flex flex-col gap-2">
                <h3 className="text-heading">{entry.credential}</h3>
                <p className={META}>
                  {metaLine(entry.institution, formatStudyPeriod(entry), entry.focus)}
                </p>
                {entry.highlights && entry.highlights.length > 0 ? (
                  <ul className={BULLETS}>
                    {entry.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {isSectionAvailable("certifications") ? (
        <Section id="certifications" title="Credentials" className={SECTION_RULE}>
          {hasPlaceholderCertifications() ? (
            <DevelopmentNotice>
              Development only: these entries are awaiting their real issuer and dates, and
              are excluded from production builds. The certificate images are placeholders.
            </DevelopmentNotice>
          ) : null}

          {/*
            A plain list, not cards. Credentials support the projects rather than competing
            with them, and giving them the same surface treatment would invert that.
          */}
          <ul className="flex flex-col gap-rhythm">
            {certifications.map((certification) => {
              const status = formatCredentialStatus(certification.status);

              return (
                <li key={certification.id} className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-subheading">{certification.name}</h3>
                    {/*
                      An unearned credential always carries its status, so a planned
                      certification can never be read as one already held.
                    */}
                    {status ? (
                      <span className="rounded-control bg-surface px-2 py-0.5 text-meta text-ink-muted">
                        {status}
                      </span>
                    ) : null}
                  </div>

                  <p className={META}>
                    {metaLine(
                      CREDENTIAL_TYPE_LABEL[certification.type],
                      certification.issuer,
                      certification.issuedOn
                        ? formatMonthYear(certification.issuedOn)
                        : null,
                      certification.expiresOn
                        ? `Expires ${certification.expiresOn}`
                        : null,
                      certification.credentialId
                        ? `ID ${certification.credentialId}`
                        : null,
                    )}
                  </p>

                  {certification.description ? (
                    <p className="max-w-measure text-small text-ink-muted">
                      {certification.description}
                    </p>
                  ) : null}

                  {certification.image ? (
                    /*
                     * The thumbnail links to the full-resolution scan (same src — Next
                     * optimizes the rendered size down, the browser opens the original),
                     * which opens in a new tab. A lightbox would need a client component
                     * and focus management to do what a plain link does for free.
                     */
                    <a href={certification.image.src} target="_blank" rel="noopener">
                      <Image
                        src={certification.image.src}
                        alt={certification.image.alt}
                        width={certification.image.width}
                        height={certification.image.height}
                        sizes="16rem"
                        unoptimized={certification.image.src.endsWith(".svg")}
                        className="h-auto w-full max-w-64 rounded-panel border border-line transition-colors duration-(--motion-fast) ease-standard hover:border-line-strong"
                      />
                    </a>
                  ) : null}

                  {certification.credentialUrl ? (
                    <a className="link w-fit text-small" href={certification.credentialUrl}>
                      Verify credential
                    </a>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </Section>
      ) : null}

      {isSectionAvailable("learning") ? (
        <Section id="learning" title={learningFocus.heading} className={SECTION_RULE}>
          <TagList
            items={learningFocus.topics.map((topic) => topic.label)}
            label="Topics currently being learned"
          />
        </Section>
      ) : null}

      {isSectionAvailable("journey") ? (
        <Section id="journey" title="Engineering journey" className={SECTION_RULE}>
          <ol className="flex flex-col gap-rhythm border-l border-line pl-5">
            {journey.map((milestone) => (
              <li key={milestone.id} className="flex flex-col gap-1">
                <p className={META}>{milestone.period}</p>
                <h3 className="text-heading">{milestone.title}</h3>
                <p className="max-w-measure text-ink-muted">{milestone.description}</p>
              </li>
            ))}
          </ol>
        </Section>
      ) : null}

      {isSectionAvailable("experiments") ? (
        <Section id="experiments" title="Experiments" className={SECTION_RULE}>
          <ul className="flex flex-col gap-rhythm">
            {experiments.map((experiment) => (
              <li key={experiment.id} className="flex flex-col gap-2">
                <h3 className="text-heading">{experiment.name}</h3>
                <p className={META}>{experiment.status}</p>
                <p className="max-w-measure">{experiment.summary}</p>
                {experiment.stack ? (
                  <TagList
                    items={experiment.stack}
                    label={`${experiment.name} technologies`}
                  />
                ) : null}
                {experiment.learnings && experiment.learnings.length > 0 ? (
                  <ul className={BULLETS}>
                    {experiment.learnings.map((learning) => (
                      <li key={learning}>{learning}</li>
                    ))}
                  </ul>
                ) : null}
                {experiment.links && experiment.links.length > 0 ? (
                  <ul className="flex flex-wrap gap-x-5 gap-y-2 text-small">
                    {experiment.links.map((link) => (
                      <li key={`${link.kind}-${link.href}`}>
                        <a className="link" href={link.href}>
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {isSectionAvailable("resume") ? (
        <Section id="resume" title="For recruiters" className={SECTION_RULE}>
          <p className="max-w-measure text-ink-muted">
            The document, the code, and the professional history, in one place.
          </p>

          {/*
            Buttons rather than inline links: these are the actions a recruiter came for, and
            each already meets the 44px target size through `ActionLink`.
          */}
          <ul className="flex flex-wrap gap-3">
            {recruiterLinks.map((link, index) => (
              <li key={link.id}>
                <ActionLink href={link.href} emphasis={index === 0 ? "primary" : "secondary"}>
                  {link.label}
                </ActionLink>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {isSectionAvailable("contact") ? (
        <Section id="contact" title="Contact" className={SECTION_RULE}>
          {hasPlaceholderLinks() ? (
            <DevelopmentNotice>
              Development only: these links are placeholders and are excluded from production
              builds.
            </DevelopmentNotice>
          ) : null}

          <div className={PROSE}>
            {contact.blurb.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/*
            The conversation channel only. Profile and document links each have one
            content home — the recruiter-resources section above — and repeating them here
            displayed the same destinations twice in a row. Cut on 2026-09-06.
            A description list: each channel is a labelled value, which is what a contact
            method is.
          */}
          <dl className="flex flex-col gap-3">
            {preferredChannel ? (
              <div className="flex flex-col gap-0.5">
                <dt className={FIELD_LABEL}>{preferredChannel.label}</dt>
                <dd className="text-small">
                  <a className="link" href={preferredChannel.href}>
                    {preferredChannel.href.replace(/^mailto:/, "")}
                  </a>
                  {preferredChannel.description ? (
                    <span className="text-ink-subtle">
                      {" "}
                      - {preferredChannel.description}
                    </span>
                  ) : null}
                </dd>
              </div>
            ) : null}
          </dl>
        </Section>
      ) : null}
    </Container>
  );
}

/**
 * Featured projects first, then the rest in authoring order.
 *
 * Ordering here rather than in the content layer keeps `projects.ts` a description of what
 * exists, leaving presentation to decide what leads.
 */
function orderProjects() {
  const featured = getFeaturedProjects();
  const featuredSlugs = new Set(featured.map((project) => project.slug));

  return [
    ...featured,
    ...getPublishedProjects().filter((project) => !featuredSlugs.has(project.slug)),
  ];
}

/**
 * A development-only note marking nearby content as sample data.
 *
 * Present so sample entries are never visually indistinguishable from confirmed information
 * — the condition under which placeholder content gets published by accident. Each call site
 * is guarded by its own `hasPlaceholder…` selector, so these disappear with the data they
 * describe.
 */
function DevelopmentNotice({ children }: { readonly children: ReactNode }) {
  return <p className={`panel max-w-measure p-4 ${META}`}>{children}</p>;
}
