import Image from "next/image";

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
 * Structural rendering of the content layer. Visual design is a later phase.
 *
 * Section visibility comes from `isSectionAvailable`, the same source the hero actions
 * resolve against, so a section, its anchor, and any link to it can never disagree. An
 * unsupplied value therefore produces no heading, no empty state, and no dead link.
 */
export default function HomePage() {
  const actions = getCallToActions();
  const projects = getPublishedProjects();
  const recruiterLinks = getRecruiterLinks();
  const preferredChannel = getPreferredChannel();

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-10 px-6 py-16">
      <header className="flex flex-col gap-3">
        {profile.image ? (
          <Image
            src={profile.image.src}
            alt={profile.image.alt}
            width={profile.image.width}
            height={profile.image.height}
            className="size-24 rounded-full object-cover"
            priority
          />
        ) : null}
        <h1 className="text-2xl font-semibold tracking-tight">{profile.name}</h1>
        <p className="text-sm text-gray-600">{profile.role}</p>
        {profile.location ? (
          <p className="text-sm text-gray-600">{profile.location}</p>
        ) : null}
        {profile.availability ? (
          <p className="text-sm text-gray-600">
            {profile.availability.label}
            {profile.availability.detail ? ` · ${profile.availability.detail}` : ""}
          </p>
        ) : null}
        <p className="text-base">{profile.tagline}</p>
        {profile.intro.map((paragraph) => (
          <p key={paragraph.slice(0, 32)} className="text-sm">
            {paragraph}
          </p>
        ))}
        {actions.length > 0 ? (
          <ul className="flex flex-wrap gap-4 text-sm">
            {actions.map((action) => (
              <li key={action.label}>
                <a className="underline" href={action.href}>
                  {action.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </header>

      {isSectionAvailable("about") ? (
        <section id="about" aria-labelledby="about-heading" className="flex flex-col gap-4">
          <h2 id="about-heading" className="text-lg font-semibold tracking-tight">
            About
          </h2>
          {about.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="text-sm">
              {paragraph}
            </p>
          ))}
          {about.interests.length > 0 ? (
            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-medium">Interests</h3>
              <ul className="flex list-disc flex-col gap-1 pl-5 text-sm text-gray-600">
                {about.interests.map((interest) => (
                  <li key={interest}>{interest}</li>
                ))}
              </ul>
            </div>
          ) : null}
          {about.focus.length > 0 ? (
            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-medium">Current focus</h3>
              <ul className="flex list-disc flex-col gap-1 pl-5 text-sm text-gray-600">
                {about.focus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ) : null}
          {about.direction ? <p className="text-sm">{about.direction}</p> : null}
          {about.personalContext?.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="text-sm">
              {paragraph}
            </p>
          ))}
        </section>
      ) : null}

      {isSectionAvailable("skills") ? (
        <section id="skills" aria-labelledby="skills-heading" className="flex flex-col gap-4">
          <h2 id="skills-heading" className="text-lg font-semibold tracking-tight">
            Technologies
          </h2>
          <dl className="flex flex-col gap-3">
            {skillGroups.map((group) => (
              <div key={group.id} className="flex flex-col gap-1">
                <dt className="text-sm font-medium">{group.label}</dt>
                <dd className="text-sm text-gray-600">{group.skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      {isSectionAvailable("experience") ? (
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="flex flex-col gap-6"
        >
          <h2 id="experience-heading" className="text-lg font-semibold tracking-tight">
            Experience
          </h2>
          <ul className="flex flex-col gap-6">
            {experience.map((entry) => (
              <li key={entry.id} className="flex flex-col gap-2">
                <h3 className="text-base font-medium">{entry.role}</h3>
                <p className="text-sm text-gray-600">
                  {entry.organization} · {entry.start} – {entry.end ?? "Present"}
                  {entry.location ? ` · ${entry.location}` : ""}
                  {entry.employmentType ? ` · ${entry.employmentType}` : ""}
                </p>
                {entry.summary ? <p className="text-sm">{entry.summary}</p> : null}
                {entry.highlights && entry.highlights.length > 0 ? (
                  <ul className="flex list-disc flex-col gap-1 pl-5 text-sm">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                ) : null}
                {entry.stack && entry.stack.length > 0 ? (
                  <p className="text-sm text-gray-600">{entry.stack.join(", ")}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {isSectionAvailable("education") ? (
        <section
          id="education"
          aria-labelledby="education-heading"
          className="flex flex-col gap-4"
        >
          <h2 id="education-heading" className="text-lg font-semibold tracking-tight">
            Education
          </h2>
          <ul className="flex flex-col gap-4">
            {education.map((entry) => (
              <li key={entry.id} className="flex flex-col gap-1">
                <h3 className="text-base font-medium">{entry.credential}</h3>
                <p className="text-sm text-gray-600">
                  {entry.institution} · {entry.start} – {entry.end ?? "Present"}
                  {entry.focus ? ` · ${entry.focus}` : ""}
                </p>
                {entry.highlights && entry.highlights.length > 0 ? (
                  <ul className="flex list-disc flex-col gap-1 pl-5 text-sm">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {isSectionAvailable("journey") ? (
        <section
          id="journey"
          aria-labelledby="journey-heading"
          className="flex flex-col gap-4"
        >
          <h2 id="journey-heading" className="text-lg font-semibold tracking-tight">
            Engineering journey
          </h2>
          <ol className="flex flex-col gap-4">
            {journey.map((milestone) => (
              <li key={milestone.id} className="flex flex-col gap-1">
                <p className="text-sm text-gray-600">{milestone.period}</p>
                <h3 className="text-base font-medium">{milestone.title}</h3>
                <p className="text-sm">{milestone.description}</p>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {isSectionAvailable("projects") ? (
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="flex flex-col gap-6"
        >
          <h2 id="projects-heading" className="text-lg font-semibold tracking-tight">
            Projects
          </h2>
          <ul className="flex flex-col gap-10">
            {projects.map((project) => (
              <li key={project.slug} className="flex flex-col gap-2">
                <h3 className="text-base font-medium">{project.name}</h3>
                <p className="text-sm">{project.summary}</p>
                <p className="text-sm text-gray-600">{project.role}</p>
                {project.period || project.lifecycle ? (
                  <p className="text-sm text-gray-600">
                    {[
                      project.period ? formatPeriod(project.period) : null,
                      project.lifecycle,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                ) : null}
                <p className="text-sm text-gray-600">{project.stack.join(", ")}</p>
                {project.highlights && project.highlights.length > 0 ? (
                  <ul className="flex list-disc flex-col gap-1 pl-5 text-sm">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                ) : null}
                {project.media?.map((media) => (
                  <figure key={media.src} className="flex flex-col gap-1">
                    <Image
                      src={media.src}
                      alt={media.alt}
                      width={media.width}
                      height={media.height}
                      className="h-auto w-full rounded"
                    />
                    {media.caption ? (
                      <figcaption className="text-sm text-gray-600">
                        {media.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                ))}
                {project.caseStudy ? (
                  <div className="flex flex-col gap-4">
                    {getCaseStudyNarrative(project.caseStudy).map((narrative) => (
                      <div key={narrative.id} className="flex flex-col gap-2">
                        <h4 className="text-sm font-medium">{narrative.heading}</h4>
                        {narrative.paragraphs.map((paragraph) => (
                          <p key={paragraph.slice(0, 32)} className="text-sm">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    ))}
                    {project.caseStudy.challenges &&
                    project.caseStudy.challenges.length > 0 ? (
                      <div className="flex flex-col gap-2">
                        <h4 className="text-sm font-medium">Engineering challenges</h4>
                        <ul className="flex flex-col gap-2">
                          {project.caseStudy.challenges.map((challenge) => (
                            <li key={challenge.id} className="flex flex-col gap-1">
                              <p className="text-sm">{challenge.challenge}</p>
                              <p className="text-sm text-gray-600">
                                {challenge.resolution}
                              </p>
                              {challenge.outcome ? (
                                <p className="text-sm text-gray-600">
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
                      <div className="flex flex-col gap-2">
                        <h4 className="text-sm font-medium">Technical decisions</h4>
                        <ul className="flex flex-col gap-2">
                          {project.caseStudy.decisions.map((decision) => (
                            <li key={decision.id} className="flex flex-col gap-1">
                              <p className="text-sm">{decision.decision}</p>
                              <p className="text-sm text-gray-600">{decision.rationale}</p>
                              {decision.alternatives &&
                              decision.alternatives.length > 0 ? (
                                <p className="text-sm text-gray-600">
                                  Alternatives: {decision.alternatives.join(", ")}
                                </p>
                              ) : null}
                              {decision.tradeoffs && decision.tradeoffs.length > 0 ? (
                                <p className="text-sm text-gray-600">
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
                  <ul className="flex flex-wrap gap-4 text-sm">
                    {project.links.map((link) => (
                      <li key={`${link.kind}-${link.href}`}>
                        <a className="underline" href={link.href}>
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {isSectionAvailable("experiments") ? (
        <section
          id="experiments"
          aria-labelledby="experiments-heading"
          className="flex flex-col gap-4"
        >
          <h2 id="experiments-heading" className="text-lg font-semibold tracking-tight">
            Experiments
          </h2>
          <ul className="flex flex-col gap-4">
            {experiments.map((experiment) => (
              <li key={experiment.id} className="flex flex-col gap-1">
                <h3 className="text-base font-medium">{experiment.name}</h3>
                <p className="text-sm text-gray-600">{experiment.status}</p>
                <p className="text-sm">{experiment.summary}</p>
                {experiment.stack && experiment.stack.length > 0 ? (
                  <p className="text-sm text-gray-600">{experiment.stack.join(", ")}</p>
                ) : null}
                {experiment.learnings && experiment.learnings.length > 0 ? (
                  <ul className="flex list-disc flex-col gap-1 pl-5 text-sm">
                    {experiment.learnings.map((learning) => (
                      <li key={learning}>{learning}</li>
                    ))}
                  </ul>
                ) : null}
                {experiment.links && experiment.links.length > 0 ? (
                  <ul className="flex flex-wrap gap-4 text-sm">
                    {experiment.links.map((link) => (
                      <li key={`${link.kind}-${link.href}`}>
                        <a className="underline" href={link.href}>
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {isSectionAvailable("certifications") ? (
        <section
          id="certifications"
          aria-labelledby="certifications-heading"
          className="flex flex-col gap-4"
        >
          <h2 id="certifications-heading" className="text-lg font-semibold tracking-tight">
            Certifications
          </h2>
          <ul className="flex flex-col gap-3">
            {certifications.map((certification) => (
              <li key={certification.id} className="flex flex-col gap-1">
                <p className="text-sm font-medium">{certification.name}</p>
                <p className="text-sm text-gray-600">
                  {certification.issuer}
                  {certification.issuedOn ? ` · ${certification.issuedOn}` : ""}
                </p>
                {certification.credentialUrl ? (
                  <a className="text-sm underline" href={certification.credentialUrl}>
                    Verify
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {isSectionAvailable("learning") ? (
        <section
          id="learning"
          aria-labelledby="learning-heading"
          className="flex flex-col gap-3"
        >
          <h2 id="learning-heading" className="text-lg font-semibold tracking-tight">
            {learningFocus.heading}
          </h2>
          <ul className="flex flex-col gap-1 text-sm text-gray-600">
            {learningFocus.topics.map((topic) => (
              <li key={topic.id}>{topic.label}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {isSectionAvailable("contact") ? (
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="flex flex-col gap-3"
        >
          <h2 id="contact-heading" className="text-lg font-semibold tracking-tight">
            Contact
          </h2>
          {hasPlaceholderLinks() ? (
            <p className="text-sm text-gray-600">
              Development only: these links are placeholders and are excluded from
              production builds.
            </p>
          ) : null}
          {contact.blurb.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="text-sm">
              {paragraph}
            </p>
          ))}
          {preferredChannel ? (
            <p className="text-sm text-gray-600">
              Best reached by {preferredChannel.label.toLowerCase()}.
            </p>
          ) : null}
          <ul className="flex flex-col gap-2 text-sm">
            {recruiterLinks.map((link) => (
              <li key={link.id}>
                <a className="underline" href={link.href}>
                  {link.label}
                </a>
                {link.description ? (
                  <span className="text-gray-600"> — {link.description}</span>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </main>
  );
}

function formatPeriod(period: ProjectPeriod): string {
  return `${period.start} – ${period.end ?? "Present"}`;
}
