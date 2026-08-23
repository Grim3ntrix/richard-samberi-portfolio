import type { Project, PublishedProject } from "./types";

/**
 * Project entries.
 *
 * Three are published from developer-confirmed scope: the technologies, the features, and
 * the role in each. Every summary below traces to something stated — nothing here claims a
 * customer, a user count, revenue, uptime, a performance figure, or a production deployment,
 * because none of those was supplied and each would be a fabricated business outcome.
 *
 * What each entry deliberately does **not** carry:
 *
 * - No `links`. No repository or demo URL has been supplied, and inventing one sends a
 *   recruiter to a 404 with the developer's name attached.
 * - No `caseStudy`. Deep technical narrative is the next phase's work; a card that tries to
 *   be a case study is the failure mode this content model was shaped to avoid.
 * - No outcome claims in `highlights` — they describe what was built, not what it achieved.
 *
 * The POS entry is flagged `placeholder: true`, so it renders in development and is dropped
 * from production. The work is real but its scope was never described in enough detail to
 * write an honest card, and a fourth card is still useful for judging how the grid behaves.
 *
 * Screenshots are development placeholders, flagged on each `media` entry. They exist to
 * evaluate image proportions and card composition; replace them with real captures before
 * deployment.
 */

/** The standing placeholder screenshot. One definition, so replacing it is one edit. */
const PLACEHOLDER_SCREENSHOT = {
  src: "/placeholders/project.svg",
  width: 1280,
  height: 800,
  placeholder: true,
} as const;

export const projects: readonly Project[] = [
  {
    slug: "itrack-repair",
    name: "ItrackRepair",
    status: "published",
    featured: true,
    type: "web-application",
    lifecycle: "in-development",
    period: { start: "2026-06", end: null },
    role: "Sole developer — architecture, backend, front end, and database design",
    summary:
      "A repair and inventory management system for tracking jobs from intake through " +
      "completion, with the stock, customer, and payment records that surround them.",
    stack: ["Laravel", "PHP", "React", "Inertia.js", "Tailwind CSS", "MySQL"],
    highlights: [
      "Repair workflow from intake to completion",
      "Inventory and customer management",
      "Payments, refunds, and reporting",
      "RESTful API design over a normalised MySQL schema",
      "Testing, refactoring, and performance work as the system grows",
    ],
    media: [
      {
        ...PLACEHOLDER_SCREENSHOT,
        alt: "Placeholder graphic standing in for an ItrackRepair screenshot, which has not been captured yet",
        caption: "Development placeholder — awaiting a real screenshot.",
      },
    ],
  },
  {
    slug: "rfid-school-attendance",
    name: "RFID School Attendance",
    status: "published",
    featured: true,
    type: "web-application",
    lifecycle: "completed",
    period: { start: "2024-09", end: "2024-11" },
    role: "Developer — backend logic, hardware integration, and access control",
    summary:
      "An attendance system that records check-ins from RFID hardware and verifies them " +
      "against the location they were taken from.",
    stack: ["Laravel", "PHP", "MySQL"],
    highlights: [
      "RFID hardware and third-party service integration",
      "Geolocation verification of attendance records",
      "Authentication and role-based access control",
      "Attendance reporting",
    ],
    media: [
      {
        ...PLACEHOLDER_SCREENSHOT,
        alt: "Placeholder graphic standing in for an RFID School Attendance screenshot, which has not been captured yet",
        caption: "Development placeholder — awaiting a real screenshot.",
      },
    ],
  },
  {
    slug: "memorial-management",
    name: "Memorial Management & Inventory System",
    status: "published",
    type: "web-application",
    lifecycle: "maintained",
    period: { start: "2024-01", end: "2024-05" },
    role:
      "Contributor during an internship — assigned enhancements, defect fixes, and testing " +
      "on an existing codebase",
    summary:
      "An established Laravel system for memorial and inventory records, which I " +
      "contributed enhancements and fixes to during a five-month internship.",
    stack: ["Laravel", "PHP", "MySQL"],
    highlights: [
      "Implemented assigned enhancements within an existing codebase",
      "Fixed defects and updated business logic",
      "Improved inventory workflows",
      "Tested changes before deployment",
    ],
    media: [
      {
        ...PLACEHOLDER_SCREENSHOT,
        alt: "Placeholder graphic standing in for a Memorial Management & Inventory System screenshot, which has not been captured yet",
        caption: "Development placeholder — awaiting a real screenshot.",
      },
    ],
  },
  {
    slug: "pos",
    name: "Point-of-sale work",
    status: "published",
    placeholder: true,
    type: "web-application",
    role: "Developer",
    summary:
      "Sample entry. Point-of-sale work the developer has done, kept out of production " +
      "until its scope, stack, and timeline are confirmed.",
    stack: ["PHP", "MySQL"],
  },
];

export function isPublishedProject(project: Project): project is PublishedProject {
  return project.status === "published";
}
