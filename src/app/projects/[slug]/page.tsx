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
  hasProjectDetail,
  type CaseStudyNarrativeId,
  type EngineeringChallenge,
  type EngineeringHighlight,
  type TechnicalDecision,
} from "@/content";
import { formatPeriod, metaLine, PROJECT_LIFECYCLE_LABEL } from "@/lib/format";

/**
 * A project page, composed as a recruiter-first showcase.
 *
 * The route exists only for projects that carry detail content — `generateStaticParams` emits
 * no page for a project without a showcase or case study, and the page itself answers an
 * unlisted slug with `notFound()`. A detail page that restated its own card would add a click
 * without adding anything, which is the failure mode the `hasProjectDetail` selector exists
 * to prevent.
 *
 * The page answers a recruiter's questions in the order they ask them: what is this, what was
 * the developer's role, what does it look like, what problem does it solve, what was built,
 * what is technically strong about it, and what is actually true today. The deep case-study
 * narrative, where one exists, closes the page under "Technical detail" — depth stays one
 * scroll away without dominating the first screen. Everything is a server component; the
 * page is fully static.
 */

/** The prose sections that precede the build account; challenges and decisions follow them. */
const NARRATIVE_BEFORE_STRUCTURED: readonly CaseStudyNarrativeId[] = [
  "context",
  "problem",
  "approach",
  "architecture",
];

export function generateStaticParams() {
  return getPublishedProjects()
    .filter((project) => hasProjectDetail(project))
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

  if (!project || !hasProjectDetail(project)) notFound();

  const showcase = project.showcase;
  const caseStudy = project.caseStudy;
  const narrative = caseStudy ? getCaseStudyNarrative(caseStudy) : [];

  /*
   * Split the narrative at the start of the build account. Everything before it is the design
   * story; challenges and decisions are slotted in between, so they read as the judgements
   * that shaped the build rather than as an appendix. When a case study has no build
   * narrative, they close the technical detail instead.
   */
  const splitAt = narrative.findIndex(
    (section) => !NARRATIVE_BEFORE_STRUCTURED.includes(section.id),
  );
  const designNarrative = splitAt === -1 ? narrative : narrative.slice(0, splitAt);
  const buildNarrative = splitAt === -1 ? [] : narrative.slice(splitAt);
  const challenges = caseStudy?.challenges ?? [];
  const decisions = caseStudy?.decisions ?? [];

  const [primaryMedia, ...galleryMedia] = project.media ?? [];
  const hasPlaceholderMedia = project.media?.some((item) => item.placeholder === true) === true;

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
        {/*
          Identity. The role sits on its own line at reading size rather than in the metadata
          line: after "what is this", "what was your part in it" is the next question a
          recruiter asks, and it should not be the smallest text on the page.
        */}
        <header className="flex flex-col gap-rhythm">
          <div className="flex flex-col gap-2">
            <h1 className="text-display">{project.name}</h1>
            <p className="text-meta text-ink-subtle">
              {metaLine(
                project.period ? formatPeriod(project.period) : null,
                project.lifecycle ? PROJECT_LIFECYCLE_LABEL[project.lifecycle] : null,
              )}
            </p>
          </div>

          <p className="max-w-measure text-lede text-ink-muted">{project.summary}</p>

          <p className="max-w-measure font-medium">{project.role}</p>
        </header>

        {hasPlaceholderMedia ? (
          <p className="panel max-w-measure p-4 text-meta text-ink-subtle">
            Development only: these screenshots are stand-ins and are excluded from production
            builds.
          </p>
        ) : null}

        {/*
          Visual output. One image at the width of the page column, then any further captures
          as a two-up gallery — the interface is the subject of this page, so media leads the
          body. In production, where the stand-ins are stripped, the whole section yields to
          the prose below.
        */}
        {primaryMedia ? (
          <figure className="flex flex-col">
            {/*
              `sizes` matches the container, which stops at 60rem, minus gutters — a flat
              100vw would fetch the largest crop.
            */}
            <Image
              src={primaryMedia.src}
              alt={primaryMedia.alt}
              width={primaryMedia.width}
              height={primaryMedia.height}
              sizes="(min-width: 60rem) 56rem, calc(100vw - 2 * var(--spacing-gutter))"
              unoptimized={primaryMedia.src.endsWith(".svg")}
              className="h-auto w-full rounded-panel border border-line bg-canvas"
              priority
            />
            {primaryMedia.caption ? (
              <figcaption className="pt-3 text-meta text-ink-subtle">
                {primaryMedia.caption}
              </figcaption>
            ) : null}
          </figure>
        ) : null}

        {galleryMedia.length > 0 ? (
          <ul className="grid gap-rhythm sm:grid-cols-2">
            {galleryMedia.map((media, index) => (
              <li key={`${media.src}-${index}`} className="flex flex-col">
                <figure className="flex flex-col">
                  {/*
                    Half the column each once the grid splits, minus its share of the gutter
                    and the gap; full width below `sm`.
                  */}
                  <Image
                    src={media.src}
                    alt={media.alt}
                    width={media.width}
                    height={media.height}
                    sizes="(min-width: 60rem) 27rem, (min-width: 40rem) calc((100vw - 2 * var(--spacing-gutter) - var(--spacing-rhythm)) / 2), calc(100vw - 2 * var(--spacing-gutter))"
                    unoptimized={media.src.endsWith(".svg")}
                    className="h-auto w-full rounded-panel border border-line bg-canvas"
                  />
                  {media.caption ? (
                    <figcaption className="pt-3 text-meta text-ink-subtle">
                      {media.caption}
                    </figcaption>
                  ) : null}
                </figure>
              </li>
            ))}
          </ul>
        ) : null}

        {showcase?.problem && showcase.problem.length > 0 ? (
          <ShowcaseSection heading="The problem">
            <div className="flex max-w-measure flex-col gap-4">
              {showcase.problem.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </ShowcaseSection>
        ) : null}

        {project.highlights && project.highlights.length > 0 ? (
          <ShowcaseSection heading="What I built">
            <ul className="flex max-w-measure list-disc flex-col gap-1 pl-5 text-small text-ink-muted marker:text-ink-subtle">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </ShowcaseSection>
        ) : null}

        {showcase?.highlights && showcase.highlights.length > 0 ? (
          <ShowcaseSection heading="Engineering highlights">
            <div className="flex max-w-measure flex-col gap-rhythm">
              {showcase.highlights.map((highlight) => (
                <HighlightItem key={highlight.id} highlight={highlight} />
              ))}
            </div>
          </ShowcaseSection>
        ) : null}

        {showcase?.outcome && showcase.outcome.length > 0 ? (
          <ShowcaseSection heading="Where it stands">
            <div className="flex max-w-measure flex-col gap-4">
              {showcase.outcome.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </ShowcaseSection>
        ) : null}

        {project.links && project.links.length > 0 ? (
          <ul className="flex flex-wrap gap-3">
            {project.links.map((link) => (
              <li key={`${link.kind}-${link.href}`}>
                <ActionLink href={link.href}>{link.label}</ActionLink>
              </li>
            ))}
          </ul>
        ) : null}

        <ShowcaseSection heading="Technologies">
          <TagList items={project.stack} label={`${project.name} technologies`} />
        </ShowcaseSection>

        {/*
          The deep narrative, if there is one. A rule separates it from the showcase: above
          it the page answers a recruiter's questions; below it is the account for a reader
          who wants the engineering in full. Nothing is hidden behind interaction — depth is
          disclosed by position, not by a widget.
        */}
        {narrative.length > 0 || challenges.length > 0 || decisions.length > 0 ? (
          <section className="flex flex-col gap-rhythm border-t border-line pt-rhythm">
            <div className="flex flex-col gap-2">
              <h2 className="text-title">Technical detail</h2>
              <p className="max-w-measure text-small text-ink-muted">
                The full engineering account, for readers who want the depth.
              </p>
            </div>

            {designNarrative.map((section) => (
              <DeepSubsection key={section.id} heading={section.heading}>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </DeepSubsection>
            ))}

            {challenges.length > 0 ? (
              <DeepSubsection heading="Engineering challenges">
                <div className="flex max-w-measure flex-col gap-rhythm">
                  {challenges.map((challenge) => (
                    <ChallengeItem key={challenge.id} challenge={challenge} />
                  ))}
                </div>
              </DeepSubsection>
            ) : null}

            {decisions.length > 0 ? (
              <DeepSubsection heading="Key decisions">
                <div className="flex max-w-measure flex-col gap-rhythm">
                  {decisions.map((decision) => (
                    <DecisionItem key={decision.id} decision={decision} />
                  ))}
                </div>
              </DeepSubsection>
            ) : null}

            {buildNarrative.map((section) => (
              <DeepSubsection key={section.id} heading={section.heading}>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </DeepSubsection>
            ))}
          </section>
        ) : null}
      </article>
    </Container>
  );
}

/** A showcase section: one `h2` and its content, answering one recruiter question. */
function ShowcaseSection({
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
 * One engineering highlight. The title is the scannable layer — it is what a reader jumps
 * between, and a heading lets a screen-reader user do the same. The summary stands at reading
 * size; the optional detail is set smaller and muted, so the depth is there without being
 * asked for.
 */
function HighlightItem({ highlight }: { readonly highlight: EngineeringHighlight }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-heading">{highlight.title}</h3>
      <p>{highlight.summary}</p>
      {highlight.detail ? (
        <p className="text-small text-ink-muted">{highlight.detail}</p>
      ) : null}
    </div>
  );
}

/** A subsection of the technical detail, one level below the showcase's `h2` sections. */
function DeepSubsection({
  heading,
  children,
}: {
  readonly heading: string;
  readonly children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-rhythm">
      <h3 className="text-heading">{heading}</h3>
      <div className="flex max-w-measure flex-col gap-4">{children}</div>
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
      <h4 className="text-subheading">{challenge.challenge}</h4>
      <p>{challenge.resolution}</p>
      {challenge.outcome ? <p className="text-small text-ink-muted">{challenge.outcome}</p> : null}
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
      <h4 className="text-subheading">{decision.decision}</h4>
      <p className="text-ink-muted">{decision.rationale}</p>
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
