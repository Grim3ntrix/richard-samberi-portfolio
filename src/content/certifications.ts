import type { Certification } from "./types";

/**
 * Certifications the developer actually holds.
 *
 * Deliberately empty. This is the one field that is **not** placeholder-filled: a
 * placeholder email is harmless because it never ships, but a made-up certification is a
 * false credential claim on a document used for job applications. There is also nothing
 * to invent from — no certification has been provided.
 *
 * The section renders as soon as a real entry is added, and stays absent until then.
 */
export const certifications: readonly Certification[] = [];
