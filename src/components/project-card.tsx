import Image from "next/image";
import Link from "next/link";

import { hasProjectDetail, type PublishedProject } from "@/content";
import { formatPeriod, metaLine, PROJECT_LIFECYCLE_LABEL } from "@/lib/format";

import { TagList } from "./tag-list";

interface ProjectCardProps {
  readonly project: PublishedProject;
  /**
   * Raises the heading level when the card sits under a subheading rather than directly
   * under the section title, so the document outline stays correct.
   */
  readonly headingLevel?: 3 | 4;
}

/**
 * A project card.
 *
 * The one component in this system that exists for visual weight rather than to remove
 * duplication: projects are the primary evidence of engineering capability, so they get a
 * defined surface while every other section sits directly on the canvas.
 *
 * Kept deliberately short of a case study. It carries what a recruiter scans — what the thing
 * is, what it was built with, what the developer did, and roughly when — and stops there.
 * Deep technical narrative belongs on a project's own page.
 *
 * A faint fill and an 8px radius, no border: the fill alone separates the card from the
 * canvas, which is the design system's rule for boundaries that do no structural work.
 */
export function ProjectCard({ project, headingLevel = 3 }: ProjectCardProps) {
  const Heading = headingLevel === 3 ? "h3" : "h4";
  const [media] = project.media ?? [];

  return (
    <article className="panel flex flex-col overflow-hidden">
      {media ? (
        <figure className="flex flex-col">
          {/*
            `sizes` tracks the card's real measure at each breakpoint: full width in one
            column, half the viewport once the grid splits at `sm`, and a fixed ~29rem once
            the 60rem page column stops growing. Declaring one flat size instead would make
            the browser fetch a 1280px image to paint it at 440px.

            `unoptimized` because the current screenshots are SVG placeholders, which the
            image optimiser passes through unchanged anyway.
          */}
          <Image
            src={media.src}
            alt={media.alt}
            width={media.width}
            height={media.height}
            sizes="(min-width: 64rem) 29rem, (min-width: 40rem) 50vw, 100vw"
            unoptimized={media.src.endsWith(".svg")}
            className="h-auto w-full border-b border-line bg-canvas"
          />
          {media.caption ? (
            <figcaption className="px-5 pt-3 text-meta text-ink-subtle">
              {media.caption}
            </figcaption>
          ) : null}
        </figure>
      ) : null}

      <div className="flex flex-col gap-3 p-5">
        <div className="flex flex-col gap-1.5">
          <Heading className="text-heading">{project.name}</Heading>
          <p className="text-meta text-ink-subtle">
            {metaLine(
              project.role,
              project.period ? formatPeriod(project.period) : null,
              project.lifecycle ? PROJECT_LIFECYCLE_LABEL[project.lifecycle] : null,
            )}
          </p>
        </div>

        <p className="text-ink-muted">{project.summary}</p>

        {project.highlights && project.highlights.length > 0 ? (
          <ul className="flex list-disc flex-col gap-1 pl-5 text-small text-ink-muted marker:text-ink-subtle">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        ) : null}

        <TagList
          items={project.stack}
          label={`${project.name} technologies`}
          className="mt-auto pt-1"
        />

        {/*
          Only when the project has a detail page, so a card never advertises a page that
          does not exist. The route generates a page for exactly these projects — the same
          selector decides both, from one place in the content layer.
        */}
        {hasProjectDetail(project) ? (
          <Link className="link w-fit text-small" href={`/projects/${project.slug}`}>
            View project
          </Link>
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
      </div>
    </article>
  );
}
