import {
  certifications,
  experience,
  getPublishedProjects,
  getVisibleLinks,
  hasPlaceholderLinks,
  learningFocus,
  profile,
  skillGroups,
} from "@/content";

/**
 * Structural rendering of the content layer. Visual design is a later phase.
 *
 * Every section is conditional on having real content, so an unsupplied value produces
 * no heading, no empty state, and no dead link.
 */
export default function HomePage() {
  const projects = getPublishedProjects();
  const links = getVisibleLinks();

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-10 px-6 py-16">
      <header className="flex flex-col gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">{profile.name}</h1>
        <p className="text-sm text-gray-600">{profile.role}</p>
        {profile.location ? (
          <p className="text-sm text-gray-600">{profile.location}</p>
        ) : null}
        <p className="text-base">{profile.summary}</p>
      </header>

      {profile.about.length > 0 ? (
        <section aria-labelledby="about-heading" className="flex flex-col gap-3">
          <h2 id="about-heading" className="text-lg font-semibold tracking-tight">
            About
          </h2>
          {profile.about.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="text-sm">
              {paragraph}
            </p>
          ))}
        </section>
      ) : null}

      {skillGroups.length > 0 ? (
        <section aria-labelledby="skills-heading" className="flex flex-col gap-4">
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

      {experience.length > 0 ? (
        <section aria-labelledby="experience-heading" className="flex flex-col gap-6">
          <h2 id="experience-heading" className="text-lg font-semibold tracking-tight">
            Experience
          </h2>
          <ul className="flex flex-col gap-6">
            {experience.map((entry) => (
              <li key={entry.id} className="flex flex-col gap-2">
                <h3 className="text-base font-medium">{entry.role}</h3>
                <p className="text-sm text-gray-600">
                  {entry.organization} · {entry.start} – {entry.end ?? "Present"}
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

      {projects.length > 0 ? (
        <section aria-labelledby="projects-heading" className="flex flex-col gap-6">
          <h2 id="projects-heading" className="text-lg font-semibold tracking-tight">
            Projects
          </h2>
          <ul className="flex flex-col gap-6">
            {projects.map((project) => (
              <li key={project.slug} className="flex flex-col gap-2">
                <h3 className="text-base font-medium">{project.name}</h3>
                <p className="text-sm">{project.summary}</p>
                <p className="text-sm text-gray-600">{project.role}</p>
                {project.timeline ? (
                  <p className="text-sm text-gray-600">{project.timeline}</p>
                ) : null}
                <p className="text-sm text-gray-600">{project.stack.join(", ")}</p>
                {project.highlights && project.highlights.length > 0 ? (
                  <ul className="flex list-disc flex-col gap-1 pl-5 text-sm">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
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

      {certifications.length > 0 ? (
        <section aria-labelledby="certifications-heading" className="flex flex-col gap-4">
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

      {learningFocus.topics.length > 0 ? (
        <section aria-labelledby="learning-heading" className="flex flex-col gap-3">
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

      {links.length > 0 ? (
        <section aria-labelledby="contact-heading" className="flex flex-col gap-3">
          <h2 id="contact-heading" className="text-lg font-semibold tracking-tight">
            Contact
          </h2>
          {hasPlaceholderLinks() ? (
            <p className="text-sm text-gray-600">
              Development only: these links are placeholders and are excluded from
              production builds.
            </p>
          ) : null}
          <ul className="flex flex-wrap gap-4 text-sm">
            {links.map((link) => (
              <li key={link.id}>
                <a className="underline" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </main>
  );
}
