import type { Experiment } from "./types";

/**
 * Self-directed experiments, including AI experiments.
 *
 * Deliberately empty. The developer's AI work is currently *learning*, which is what
 * `learning.ts` records; an experiment entry claims something was actually built. Nothing
 * has been built yet, and describing an intention as an experiment would be a false claim.
 *
 * When a real experiment lands it belongs here rather than in `projects.ts`, so it reads
 * honestly as an experiment. No existing project is described as AI-powered.
 *
 * The section renders as soon as a real entry is added, and stays absent until then.
 */
export const experiments: readonly Experiment[] = [];
