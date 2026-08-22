import Image from "next/image";

import { ActionLink, Container, Section, TagList } from "@/components";
import {
  about,
  certifications,
  contact,
  education,
  experience,
  experiments,
  getCallToActions,
  getCaseStudyNarrative,
  getPublishedProjects,
  getRecruiterLinks,
  getPreferredChannel,
  hasPlaceholderLinks,
  isSectionAvailable,
  journey,
  learningFocus,
  profile,
  skillGroups,
  type ProjectPeriod,
} from "@/content";

/**
 * The content layer rendered through the design system.
 *
 * Section visibility comes from `isSectionAvailable`, the same source the hero actions
 * resolve against, so a section, its anchor, and any link to it can never disagree. An
 * unsupplied value therefore produces no heading, no empty state, and no dead link.
 *
 * Page composition — navigation, a hero with real hierarchy, project cards — belongs to
 * the next phase. What is here proves the system: every colour, size, and space comes
 * from a token, and the four primitives carry the repeated markup.
 */

/**
 * Sections are separated by a hairline with equal space either side, rather than by a
 * container gap, so the rule sits centred in the rhythm instead of hugging the block above.
 */
const SECTION_RULE = "border-t border-line py-section";

export default function HomePage() {
  const actions = getCallToActions();
  const projects = getPublishedProjects();
  const recruiterLinks = getRecruiterLinks();
  const preferredChannel = getPreferredChannel();

  return (
    <Container className="flex flex-col">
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

        <div className="flex flex-col gap-3">
          <p className="text-label uppercase text-ink-subtle">{profile.role}</p>
          <h1 className="text-display">{profile.name}</h1>
          {profile.location || profile.availability ? (
            <p className="font-mono text-meta text-ink-subtle">
              {[
                profile.location,
                profile.availability
                  ? [profile.availability.label, profile.availability.detail]
                      .filter(Boolean)
                      .join(" · ")
                  : null,
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
          ) : null}
        </div>

        <p className="max-w-measure text-lede text-ink-muted">{profile.tagline}</p>

        {profile.intro.length > 0 ? (
          <div className="flex max-w-measure flex-col gap-4">
            {profile.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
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
          <div className="flex max-w-measure flex-col gap-4">
            {about.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>

          {about.interests.length > 0 || about.focus.length > 0 ? (
            <div className="grid gap-rhythm sm:grid-cols-2">
              {about.interests.length > 0 ? (
                <div className="flex flex-col gap-2">
                  <h3 className="text-subheading font-sans">Interests</h3>
                  <ul className="flex list-disc flex-col gap-1 pl-5 text-small text-ink-muted marker:text-ink-subtle">
                    {about.interests.map((interest) => (
                      <li key={interest}>{interest}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {about.focus.length > 0 ? (
                <div className="flex flex-col gap-2">
                  <h3 className="text-subheading font-sans">Current focus</h3>
                  <ul className="flex list-disc flex-col gap-1 pl-5 text-small text-ink-muted marker:text-ink-subtle">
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
            <div className="flex max-w-measure flex-col gap-4 text-ink-muted">
              {about.personalContext.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          ) : null}
        </Section>
      ) : null}

      {isSectionAvailable("skills") ? (
        <Section id="skills" title="Technologies" className={SECTION_RULE}>
          <dl className="grid gap-rhythm sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.id} className="flex flex-col gap-2">
                <dt className="text-label uppercase text-ink-subtle">{group.label}</dt>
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
                <p className="font-mono text-meta text-ink-subtle">
                  {[
                    entry.organization,
                    `${entry.start} – ${entry.end ?? "Present"}`,
                    entry.location,
                    entry.employmentType,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                {entry.summary ? <p className="max-w-measure">{entry.summary}</p> : null}
                {entry.highlights && entry.highlights.length > 0 ? (
                  <ul className="flex max-w-measure list-disc flex-col gap-1 pl-5 text-small text-ink-muted marker:text-ink-subtle">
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
            {education.map((entry) => (
              <li key={entry.id} className="flex flex-col gap-2">
                <h3 className="text-heading">{entry.credential}</h3>
                <p className="font-mono text-meta text-ink-subtle">
                  {[
                    entry.institution,
                    `${entry.start} – ${entry.end ?? "Present"}`,
                    entry.focus,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                {entry.highlights && entry.highlights.length > 0 ? (
                  <ul className="flex max-w-measure list-disc flex-col gap-1 pl-5 text-small text-ink-muted marker:text-ink-subtle">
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

      {isSectionAvailable("journey") ? (
        <Section id="journey" title="Engineering journey" className={SECTION_RULE}>
          <ol className="flex flex-col gap-rhythm border-l border-line pl-5">
            {journey.map((milestone) => (
              <li key={milestone.id} className="flex flex-col gap-1">
                <p className="font-mono text-meta text-ink-subtle">{milestone.period}</p>
                <h3 className="text-heading">{milestone.title}</h3>
                <p className="max-w-measure text-ink-muted">{milestone.description}</p>
              </li>
            ))}
          </ol>
        </Section>
      ) : null}

      {isSectionAvailable("projects") ? (
        <Section id="projects" title="Projects" className={SECTION_RULE}>
          <ul className="flex flex-col gap-section">
            {projects.map((project) => (
              <li key={project.slug} className="flex flex-col gap-rhythm">
                <div className="flex flex-col gap-2">
                  <h3 className="text-heading">{project.name}</h3>
                  <p className="font-mono text-meta text-ink-subtle">
                    {[
                      project.role,
                      project.period ? formatPeriod(project.period) : null,
                      project.lifecycle,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                  <p className="max-w-measure text-lede text-ink-muted">{project.summary}</p>
                  <TagList items={project.stack} label={`${project.name} technologies`} />
                </div>

                {project.highlights && project.highlights.length > 0 ? (
                  <ul className="flex max-w-measure list-disc flex-col gap-1 pl-5 text-small text-ink-muted marker:text-ink-subtle">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                ) : null}

                {project.media?.map((media) => (
                  <figure key={media.src} className="flex flex-col gap-2">
                    <Image
                      src={media.src}
                      alt={media.alt}
                      width={media.width}
                      height={media.height}
                      className="h-auto w-full rounded-panel border border-line"
                    />
                    {media.caption ? (
                      <figcaption className="text-meta text-ink-subtle">
                        {media.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                ))}

                {project.caseStudy ? (
                  <div className="flex flex-col gap-rhythm">
                    {getCaseStudyNarrative(project.caseStudy).map((narrative) => (
                      <div key={narrative.id} className="flex max-w-measure flex-col gap-2">
                        <h4 className="text-label font-sans uppercase text-ink-subtle">
                          {narrative.heading}
                        </h4>
                        {narrative.paragraphs.map((paragraph) => (
                          <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                        ))}
                      </div>
                    ))}

                    {project.caseStudy.challenges &&
                    project.caseStudy.challenges.length > 0 ? (
                      <div className="flex flex-col gap-3">
                        <h4 className="text-label font-sans uppercase text-ink-subtle">
                          Engineering challenges
                        </h4>
                        <ul className="flex flex-col gap-4">
                          {project.caseStudy.challenges.map((challenge) => (
                            <li
                              key={challenge.id}
                              className="flex max-w-measure flex-col gap-1 border-l border-line pl-4"
                            >
                              <p>{challenge.challenge}</p>
                              <p className="text-small text-ink-muted">
                                {challenge.resolution}
                              </p>
                              {challenge.outcome ? (
                                <p className="text-small text-ink-muted">
                                  {challenge.outcome}
                                </p>
                              ) : null}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    {project.caseStudy.decisions &&
                    project.caseStudy.decisions.length > 0 ? (
                      <div className="flex flex-col gap-3">
                        <h4 className="text-label font-sans uppercase text-ink-subtle">
                          Technical decisions
                        </h4>
                        <ul className="flex flex-col gap-4">
                          {project.caseStudy.decisions.map((decision) => (
                            <li
                              key={decision.id}
                              className="flex max-w-measure flex-col gap-1 border-l border-line pl-4"
                            >
                              <p>{decision.decision}</p>
                              <p className="text-small text-ink-muted">{decision.rationale}</p>
                              {decision.alternatives &&
                              decision.alternatives.length > 0 ? (
                                <p className="text-meta text-ink-subtle">
                                  Alternatives: {decision.alternatives.join(", ")}
                                </p>
                              ) : null}
                              {decision.tradeoffs && decision.tradeoffs.length > 0 ? (
                                <p className="text-meta text-ink-subtle">
                                  Trade-offs: {decision.tradeoffs.join(", ")}
                                </p>
                              ) : null}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                ) : null}

                {project.links && project.links.length > 0 ? (
                  <ul className="flex flex-wrap gap-x-5 gap-y-2 text-small">
                    {project.links.map((link) => (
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

      {isSectionAvailable("experiments") ? (
        <Section id="experiments" title="Experiments" className={SECTION_RULE}>
          <ul className="flex flex-col gap-rhythm">
            {experiments.map((experiment) => (
              <li key={experiment.id} className="flex flex-col gap-2">
                <h3 className="text-heading">{experiment.name}</h3>
                <p className="font-mono text-meta text-ink-subtle">{experiment.status}</p>
                <p className="max-w-measure">{experiment.summary}</p>
                {experiment.stack ? (
                  <TagList items={experiment.stack} label={`${experiment.name} technologies`} />
                ) : null}
                {experiment.learnings && experiment.learnings.length > 0 ? (
                  <ul className="flex max-w-measure list-disc flex-col gap-1 pl-5 text-small text-ink-muted marker:text-ink-subtle">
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

      {isSectionAvailable("certifications") ? (
        <Section id="certifications" title="Certifications" className={SECTION_RULE}>
          <ul className="flex flex-col gap-4">
            {certifications.map((certification) => (
              <li key={certification.id} className="flex flex-col gap-1">
                <p className="text-subheading">{certification.name}</p>
                <p className="font-mono text-meta text-ink-subtle">
                  {[certification.issuer, certification.issuedOn].filter(Boolean).join(" · ")}
                </p>
                {certification.credentialUrl ? (
                  <a className="link w-fit text-small" href={certification.credentialUrl}>
                    Verify
                  </a>
                ) : null}
              </li>
            ))}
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

      {isSectionAvailable("contact") ? (
        <Section id="contact" title="Contact" className={SECTION_RULE}>
          {hasPlaceholderLinks() ? (
            <p className="panel max-w-measure p-4 text-meta text-ink-muted">
              Development only: these links are placeholders and are excluded from production
              builds.
            </p>
          ) : null}

          <div className="flex max-w-measure flex-col gap-4">
            {contact.blurb.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
            {preferredChannel ? (
              <p className="text-small text-ink-muted">
                Best reached by {preferredChannel.label.toLowerCase()}.
              </p>
            ) : null}
          </div>

          <ul className="flex flex-col gap-3">
            {recruiterLinks.map((link) => (
              <li key={link.id} className="text-small">
                <a className="link" href={link.href}>
                  {link.label}
                </a>
                {link.description ? (
                  <span className="text-ink-subtle"> — {link.description}</span>
                ) : null}
              </li>
            ))}
          </ul>
        </Section>
      ) : null}
    </Container>
  );
}

function formatPeriod(period: ProjectPeriod): string {
  return `${period.start} – ${period.end ?? "Present"}`;
}
