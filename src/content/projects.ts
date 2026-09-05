import type { Project, PublishedProject } from "./types";

/**
 * Project entries.
 *
 * Two are published from developer-confirmed scope: the technologies, the features, and
 * the role in each. Every summary below traces to something stated — nothing here claims a
 * customer, a user count, revenue, uptime, a performance figure, or a production deployment,
 * because none of those was supplied and each would be a fabricated business outcome.
 *
 * What each entry deliberately does **not** carry:
 *
 * - No `links`. No repository or demo URL has been supplied, and inventing one sends a
 *   recruiter to a 404 with the developer's name attached.
 * - No detail-page content. ItrackRepair carried a showcase and a case study until
 *   2026-09-05, when the developer removed it because the system is still in development;
 *   it returns, with its detail page, once the work is complete. The removed content is
 *   preserved in git history at the commit preceding its removal. No other project has
 *   confirmed detail content, so none gets a page it cannot back up.
 * - No outcome claims in `highlights` — they describe what was built, not what it achieved.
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
    slug: "rfid-school-attendance",
    name: "RFID School Attendance",
    status: "published",
    featured: true,
    type: "web-application",
    lifecycle: "completed",
    period: { start: "2024-09", end: "2024-10" },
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
];

export function isPublishedProject(project: Project): project is PublishedProject {
  return project.status === "published";
}
