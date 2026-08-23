import type { Certification } from "./types";

/**
 * Certifications and professional credentials.
 *
 * All three entries carry `placeholder: true`, so they render in development and are dropped
 * from production by `getVisibleCertifications()`. That is deliberate and is the developer's
 * explicit choice: the credentials themselves are real, but their metadata — issuing
 * organisation, dates, credential IDs, verification URLs — has not been supplied, and a
 * credential shown without a verifiable issuer invites a recruiter to take it on trust. The
 * flag makes the layout evaluable now without publishing an unverifiable claim.
 *
 * Two rules held here specifically:
 *
 * - `MIC-P` is recorded exactly as the developer wrote it. The acronym is **not** expanded,
 *   because guessing what a credential stands for is guessing what the developer holds.
 * - Scrum Fundamentals Certified is `upcoming`, never `earned`. Presentation must surface
 *   that status — see the credential section in `page.tsx`.
 *
 * To publish one: supply the real issuer and metadata, then delete its `placeholder` flag.
 */
export const certifications: readonly Certification[] = [
  {
    id: "ojt-600-hours",
    name: "Internship / OJT Certificate — 600 hours",
    type: "internship-certificate",
    status: "earned",
    issuer: null,
    description:
      "Completion of 600 hours of supervised on-the-job training as part of the " +
      "Bachelor of Science in Information Technology programme.",
    image: {
      src: "/placeholders/certificate.svg",
      alt: "Placeholder graphic standing in for the OJT certificate scan, which has not been supplied yet",
      width: 800,
      height: 566,
    },
    placeholder: true,
  },
  {
    id: "mic-p",
    name: "MIC-P",
    type: "professional-credential",
    status: "earned",
    issuer: null,
    image: {
      src: "/placeholders/certificate.svg",
      alt: "Placeholder graphic standing in for the MIC-P certificate scan, which has not been supplied yet",
      width: 800,
      height: 566,
    },
    placeholder: true,
  },
  {
    id: "scrum-fundamentals-certified",
    name: "Scrum Fundamentals Certified",
    type: "certification",
    status: "upcoming",
    issuer: null,
    description: "Planned certification covering Scrum roles, events, and artefacts.",
    placeholder: true,
  },
];
