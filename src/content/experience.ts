import type { ExperienceEntry } from "./types";

/**
 * Roles held.
 *
 * Every employer, title, location, and date range here was supplied by the developer and is
 * treated as confirmed fact. Nothing is inferred or rounded: dates are stored as `YYYY-MM`
 * so presentation formats them, and no entry claims scope, seniority, team size, or business
 * outcome beyond what was stated.
 *
 * Two boundaries matter and are held deliberately:
 *
 * - The internship contributed to an **existing** system. Its summary says so, because
 *   describing assigned enhancements to someone else's codebase as ownership would overstate
 *   the work.
 * - The independent role is a personal software-development project. No external client,
 *   user count, revenue, or production deployment is claimed, because none was stated.
 *
 * Newest first — the page renders in array order.
 */
export const experience: readonly ExperienceEntry[] = [
  {
    id: "irichsam-independent-php-developer",
    role: "Independent PHP Developer",
    organization: "iRichSam Software Development Services",
    start: "2026-06",
    end: null,
    summary:
      "Ongoing development of a full-stack repair and inventory management system, built " +
      "as a personal software-development project.",
    highlights: [
      "Repair workflows, inventory, customer management, payments, and refunds",
      "RESTful API design and normalised MySQL schema design",
      "Reporting across repair, inventory, and payment data",
      "Testing, debugging, refactoring, and performance optimisation",
    ],
    stack: ["Laravel", "PHP", "React", "Inertia.js", "Tailwind CSS", "MySQL"],
  },
  {
    id: "slsu-student-rfid-attendance",
    role: "Junior Website Developer",
    organization: "SLSU-Student",
    start: "2024-09",
    end: "2024-11",
    employmentType: "contract",
    location: "Sogod, Southern Leyte",
    summary:
      "Developed a Laravel-based RFID attendance system covering hardware integration, " +
      "location verification, and access control.",
    highlights: [
      "RFID hardware integration and third-party service integration",
      "Geolocation verification of attendance records",
      "Authentication and role-based access control",
      "Reporting and MySQL-backed application logic",
    ],
    stack: ["Laravel", "PHP", "MySQL"],
  },
  {
    id: "first-le-marke-internship",
    role: "Junior Website Developer",
    organization: "FIRST LE MARKE, RESOURCES, INC.",
    start: "2024-01",
    end: "2024-05",
    employmentType: "internship",
    location: "Sogod, Southern Leyte",
    summary:
      "Contributed to the enhancement and maintenance of an existing Laravel-based " +
      "memorial management and inventory system.",
    highlights: [
      "Implemented assigned enhancements to an established codebase",
      "Fixed application defects and updated business logic",
      "Improved inventory workflows",
      "Tested changes before deployment",
    ],
    stack: ["Laravel", "PHP", "MySQL"],
  },
];
