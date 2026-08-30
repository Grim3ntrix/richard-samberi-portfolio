import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { ReactNode } from "react";

import { ActionLink, Container, TagList } from "@/components";
import {
  findPublishedProject,
  getCaseStudyNarrative,
  getPublishedProjects,
  hasCaseStudy,
  type CaseStudyNarrativeId,
  type EngineeringChallenge,
  type TechnicalDecision,
} from "@/content";
import { formatPeriod, metaLine, PROJECT_LIFECYCLE_LABEL } from "@/lib/format";

/**
 * A project case study.
 *
 * The route exists only for projects that carry case-study content — `generateStaticParams`
 * emits no page for a project without one, and the page itself answers an unlisted slug with
 * `notFound()`. A detail page that restated its own card would add a click without adding
 * anything, which is the failure mode the `hasCaseStudy` selector exists to prevent.
 *
 * Prose sections render in the canonical order the content layer defines, with the two
 * structured sections slotted between the design narrative and the build narrative:
 * challenges and decisions read best against the architecture they shaped, before the
 * implementation account. Everything is a server component; the page is fully static.
 */

/** The prose sections that precede the build narrative; challenges and decisions follow them. */
const NARRATIVE_BEFORE_STRUCTURED: readonly CaseStudyNarrativeId[] = [
  "context",
  "problem",
  "approach",
  "architecture",
];

export function generateStaticParams() {
  return getPublishedProjects()
    .filter((project) => hasCaseStudy(project))
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = findPublishedProject(slug);

  if (!project) return {};

  return {
    title: `${project.name} — Richard Samberi`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = findPublishedProject(slug);

  if (!project || !hasCaseStudy(project)) notFound();

  const caseStudy = project.caseStudy;
  const narrative = getCaseStudyNarrative(caseStudy);

  /*
   * Split the narrative at "implementation" — the start of the build account. Everything
   * before it is the design story; challenges and decisions are slotted in between, so they
   * read as the judgements that shaped the build rather than as an appendix. When a case
   * study has no implementation section, they close the page instead.
   */
  const splitAt = narrative.findIndex(
    (section) => !NARRATIVE_BEFORE_STRUCTURED.includes(section.id),
  );
  const designNarrative = splitAt === -1 ? narrative : narrative.slice(0, splitAt);
  const buildNarrative = splitAt === -1 ? [] : narrative.slice(splitAt);
  const challenges = caseStudy.challenges ?? [];
  const decisions = caseStudy.decisions ?? [];
  const [media] = project.media ?? [];

  return (
    <Container className="flex flex-col gap-rhythm py-section">
      {/*
        Back to the projects section rather than to the page root: the reader arrived from
        the grid, and the anchor returns them to where they left it. The section renders on
        the home page whenever this project renders, so the anchor exists by construction.
      */}
      <Link className="link w-fit text-small" href="/#projects">
        ← All projects
      </Link>

      <article className="flex flex-col gap-rhythm">
        <header className="flex flex-col gap-rhythm">
          <div className="flex flex-col gap-2">
            <h1 className="text-display">{project.name}</h1>
            <p className="text-meta text-ink-subtle">
              {metaLine(
                project.role,
                project.period ? formatPeriod(project.period) : null,
                project.lifecycle ? PROJECT_LIFECYCLE_LABEL[project.lifecycle] : null,
              )}
            </p>
          </div>

          <p className="max-w-measure text-lede text-ink-muted">{project.summary}</p>
        </header>

        {media?.placeholder ? (
          <p className="panel max-w-measure p-4 text-meta text-ink-subtle">
            Development only: this screenshot is a stand-in and is excluded from production
            builds.
          </p>
        ) : null}

        {media ? (
          <figure className="flex flex-col">
            {/*
              One image at the width of the page column. `sizes` matches the container, which
              stops at 60rem, minus gutters — a flat 100vw would fetch the largest crop.
            */}
            <Image
              src={media.src}
              alt={media.alt}
              width={media.width}
              height={media.height}
              sizes="(min-width: 60rem) 56rem, calc(100vw - 2 * var(--spacing-gutter))"
              unoptimized={media.src.endsWith(".svg")}
              className="h-auto w-full rounded-panel border border-line bg-canvas"
              priority
            />
            {media.caption ? (
              <figcaption className="pt-3 text-meta text-ink-subtle">
                {media.caption}
              </figcaption>
            ) : null}
          </figure>
        ) : null}

        {project.highlights && project.highlights.length > 0 ? (
          <ul className="flex max-w-measure list-disc flex-col gap-1 pl-5 text-small text-ink-muted marker:text-ink-subtle">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        ) : null}

        {designNarrative.map((section) => (
          <NarrativeSection key={section.id} heading={section.heading}>
            {section.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </NarrativeSection>
        ))}

        {challenges.length > 0 ? (
          <StructuredSection heading="Engineering challenges">
            <div className="flex max-w-measure flex-col gap-rhythm">
              {challenges.map((challenge) => (
                <ChallengeItem key={challenge.id} challenge={challenge} />
              ))}
            </div>
          </StructuredSection>
        ) : null}

        {decisions.length > 0 ? (
          <StructuredSection heading="Key decisions">
            <div className="flex max-w-measure flex-col gap-rhythm">
              {decisions.map((decision) => (
                <DecisionItem key={decision.id} decision={decision} />
              ))}
            </div>
          </StructuredSection>
        ) : null}

        {buildNarrative.map((section) => (
          <NarrativeSection key={section.id} heading={section.heading}>
            {section.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </NarrativeSection>
        ))}

        {project.links && project.links.length > 0 ? (
          <ul className="flex flex-wrap gap-3 pt-rhythm">
            {project.links.map((link) => (
              <li key={`${link.kind}-${link.href}`}>
                <ActionLink href={link.href}>{link.label}</ActionLink>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="flex flex-col gap-rhythm border-t border-line pt-rhythm">
          <TagList items={project.stack} label={`${project.name} technologies`} />
        </div>
      </article>
    </Container>
  );
}

/** A prose section: one heading and its paragraphs at the reading measure. */
function NarrativeSection({
  heading,
  children,
}: {
  readonly heading: string;
  readonly children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-rhythm">
      <h2 className="text-title">{heading}</h2>
      <div className="flex max-w-measure flex-col gap-4">{children}</div>
    </section>
  );
}

/** A structured section: challenges or decisions, which are records rather than prose. */
function StructuredSection({
  heading,
  children,
}: {
  readonly heading: string;
  readonly children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-rhythm">
      <h2 className="text-title">{heading}</h2>
      {children}
    </section>
  );
}

/**
 * One challenge. The challenge itself is the heading — it is the statement a reader scans
 * for, and a heading lets a screen-reader user jump between challenges.
 *
 * A `div`, not an `li`: each challenge is a headed sub-section, not a list item. List
 * semantics would surface `-` / `1.` markers in any rendering without the stylesheet —
 * reader modes, text browsers, HTML-to-markdown copies — where they would sit in front of
 * the heading as stray decoration.
 */
function ChallengeItem({ challenge }: { readonly challenge: EngineeringChallenge }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-heading">{challenge.challenge}</h3>
      <p className="max-w-measure">{challenge.resolution}</p>
      {challenge.outcome ? (
        <p className="max-w-measure text-small text-ink-muted">{challenge.outcome}</p>
      ) : null}
    </div>
  );
}

/**
 * One decision: what was chosen, why, and what was weighed against it. The rationale is the
 * part that demonstrates engineering judgement, so it always renders directly under the
 * decision it explains. Same `div`-not-`li` rule as `ChallengeItem`.
 */
function DecisionItem({ decision }: { readonly decision: TechnicalDecision }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-heading">{decision.decision}</h3>
      <p className="max-w-measure text-ink-muted">{decision.rationale}</p>
      {decision.alternatives && decision.alternatives.length > 0 ? (
        <div className="flex max-w-measure flex-col gap-1">
          <p className="text-small font-semibold text-ink">Alternatives considered</p>
          <ul className="flex list-disc flex-col gap-1 pl-5 text-small text-ink-muted marker:text-ink-subtle">
            {decision.alternatives.map((alternative) => (
              <li key={alternative}>{alternative}</li>
            ))}
          </ul>
        </div>
      ) : null}
      {decision.tradeoffs && decision.tradeoffs.length > 0 ? (
        <div className="flex max-w-measure flex-col gap-1">
          <p className="text-small font-semibold text-ink">Trade-offs accepted</p>
          <ul className="flex list-disc flex-col gap-1 pl-5 text-small text-ink-muted marker:text-ink-subtle">
            {decision.tradeoffs.map((tradeoff) => (
              <li key={tradeoff}>{tradeoff}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
