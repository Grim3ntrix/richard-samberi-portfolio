import type { Certification } from "./types";

/**
 * Certifications and professional credentials.
 *
 * All metadata was supplied by the developer on 2026-09-06, from their resume and the three
 * certificate scans, so every entry renders in production.
 *
 * Resume facts worth keeping straight:
 *
 * - The three credentials match the `Licenses & Certifications` section of the resume:
 *   Scrum Fundamentals Certified (SCRUMstudy, August 2026), the 600-hour internship
 *   certificate (Holy Cross Gardens/First Le Marke Resources, Inc., May 2024), and
 *   MICP Basic Programming (Department of Education — Leyte Division, April 2020).
 * - `MIC-P` was finally expanded: "Multiple Income Creating Projects (MICP)" — the resume
 *   spells out the acronym, which resolves the earlier decision to record it verbatim.
 * - Scrum Fundamentals Certified is `earned` (completed, per the developer) with the date
 *   the resume states.
 * - The certificate images are the developer's own scans, in `public/certificates/`.
 *   Names match the entry ids. The MICP scan was briefly withdrawn on 2026-09-06 and
 *   returned the same day as a corrected copy (all three scans are 3301×2551, so the
 *   declared width/height is one true ratio).
 */
export const certifications: readonly Certification[] = [
  {
    id: "scrum-fundamentals-certified",
    name: "Scrum Fundamentals Certified (SFC™)",
    type: "certification",
    status: "earned",
    issuer: "SCRUMstudy",
    issuedOn: "2026-08",
    description: "Official certificate for Scrum Fundamentals Certified (SFC™), demonstrating " + 
    "foundational knowledge of Scrum principles, roles, events, and practices.",
    image: {
      src: "/certificates/scrum-fundamentals-certified.jpg",
      alt: "Scrum Fundamentals Certified (SFC™) certificate issued by SCRUMstudy",
      width: 800,
      height: 618,
    },
  },
  {
    id: "ojt-600-hours",
    name: "Internship / OJT Certificate - 600 hours",
    type: "internship-certificate",
    status: "earned",
    issuer: "Holy Cross Gardens/First Le Marke Resources, Inc.",
    issuedOn: "2024-05",
    description:
      "Completed 600 hours of On-the-Job Training in Information Technology - Programming " +
      "at Holy Cross Gardens/First Le Marke Resources, Inc. from January 25 to May 11, 2024, " +
      "contributing to software development work involving Memorial Management & Inventory System.",
    image: {
      src: "/certificates/ojt-600-hours.jpg",
      alt:
        "600-hour software development internship certificate issued by " +
        "Holy Cross Gardens/First Le Marke Resources, Inc.",
      width: 800,
      height: 618,
    },
  },
  {
    id: "micp-basic-programming",
    name: "Multiple Income Creating Projects (MICP) - Basic Programming",
    type: "professional-credential",
    status: "earned",
    issuer: "Department of Education - Leyte Division",
    issuedOn: "2020-04",
    description: 
    "Completed training in Basic Programming under the Multiple Income Creating Project (MICP) " + 
    "curriculum on Information & Communication Technology (ICT), conducted at Mahaplag National High School - Lower " + 
    "during School Year 2019-2020.",
    image: {
      src: "/certificates/micp-basic-programming.jpg",
      alt:
        "Multiple Income Creating Projects (MICP) Basic Programming certificate " +
        "issued by the Department of Education - Leyte Division",
      width: 800,
      height: 618,
    },
  },
];
