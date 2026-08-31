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
 * - One `showcase` and one `caseStudy`, both on ItrackRepair. The showcase is the
 *   recruiter-first layer — the problem, the strongest engineering highlights, and an honest
 *   outcome — written from that repository's documentation, tests, and git history. The case
 *   study is the deep narrative beneath it. Every claim in both traces to documented
 *   behaviour, and none of it claims users, adoption, or deployment, because none exist. The
 *   other entries carry neither: nothing has been confirmed for them, and a card that tries
 *   to be a case study is the failure mode this content model was shaped to avoid.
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
    role: "Sole developer: architecture, backend, front end, database design, and testing",
    summary:
      "A repair and inventory management system for tracking jobs from intake through " +
      "completion, with the stock, customer, and payment records that surround them.",
    stack: ["Laravel", "PHP", "React", "Inertia.js", "Tailwind CSS", "MySQL"],
    highlights: [
      "Repair workflow from intake to completion, with computed warranty dates",
      "Inventory and customer management",
      "Payments, refunds, and reporting",
      "A normalised MySQL schema behind a modular Laravel backend",
      "Testing, refactoring, and performance work as the system grows",
    ],
    /*
     * The primary screenshot plus gallery slots. All are development placeholders, so
     * production renders this page with no media section until real captures exist — the
     * same rule the cards follow. The gallery entries exist to judge the showcase's image
     * proportions and composition, not to imply captures exist.
     */
    media: [
      {
        ...PLACEHOLDER_SCREENSHOT,
        alt: "Placeholder graphic standing in for the primary ItrackRepair screenshot, which has not been captured yet",
        caption: "Development placeholder — awaiting a real screenshot.",
      },
      {
        ...PLACEHOLDER_SCREENSHOT,
        alt: "Placeholder graphic standing in for a second ItrackRepair screenshot, which has not been captured yet",
        caption: "Development placeholder — awaiting a real screenshot.",
      },
      {
        ...PLACEHOLDER_SCREENSHOT,
        alt: "Placeholder graphic standing in for a third ItrackRepair screenshot, which has not been captured yet",
        caption: "Development placeholder — awaiting a real screenshot.",
      },
    ],
    /*
     * The recruiter-first layer. A reader should get the problem, the strongest engineering,
     * and the honest status within a minute of scanning; the case study below is the depth
     * for readers who keep going. Written from the ItrackRepair repository's documentation,
     * tests, and git history. Every claim traces to documented behaviour or an explicit
     * developer decision: the system is ongoing development, not deployed; the repository is
     * private, so no link; the public period is June 2026 – Present by the developer's
     * decision. No users, shops, adoption, or performance figures exist to claim.
     */
    showcase: {
      problem: [
        "In a repair shop, money and stock move at different times. Parts are pulled from " +
          "stock before a job is paid for, refunds happen after parts are already " +
          "installed, and damaged or missing parts can end up with no one responsible for " +
          "them.",
        "When those events live in separate records, the numbers drift: profit is estimated " +
          "at intake and never corrected, and reported money stops matching actual money. " +
          "ItrackRepair connects them in one system.",
      ],
      highlights: [
        {
          id: "single-source-money",
          title: "One owner for every money calculation",
          summary:
            "Profit, outstanding balance, and payment status are each computed by a single " +
            "owning service, so two screens can never show different answers for the same " +
            "repair.",
          detail:
            "Earlier code paths computed the same amounts independently and disagreed. A " +
            "refactor gave each quantity exactly one owner (intake financials, realized " +
            "profit, payment-status derivation), with rules such as \"only a fully " +
            "refunded repair may report negative profit\" written down and pinned by a " +
            "dedicated test suite.",
        },
        {
          id: "explicit-cost-resolution",
          title: "Refunds cannot strand parts cost",
          summary:
            "A refund does not undo parts already installed. Each part's cost is resolved " +
            "per defect: returned to stock, written off as a loss charged to the shop or a " +
            "technician, or recorded manually.",
          detail:
            "Cost resolution is its own domain with a derived status that tracks progress. " +
            "Deleting a repair deliberately does not restore stock: recovering parts is an " +
            "explicit workflow, never a side effect.",
        },
        {
          id: "protected-liability-payments",
          title: "A technician's debt cannot be double-paid",
          summary:
            "Paying down a technician's debt re-reads it under a row lock and rejects zero, " +
            "negative, and overpaying amounts inside the transaction.",
          detail:
            "A payment submitted twice with the same idempotency key returns the existing " +
            "payment instead of writing a second one, so a double click or a retried " +
            "request cannot overpay the debt.",
        },
        {
          id: "modular-monolith",
          title: "A modular monolith with real boundaries",
          summary:
            "Ten Laravel modules in one codebase. Controllers handle HTTP only, services " +
            "own the business rules, and observers handle model side effects such as " +
            "identity generation and stock movement.",
          detail:
            "Cross-module writes are kept narrow: Repair is the only module that writes " +
            "into Inventory, and only through Inventory's own stock service.",
        },
        {
          id: "tested-against-mysql",
          title: "The money code is pinned by tests",
          summary:
            "51 PHPUnit test classes run against a real MySQL database, the engine the " +
            "system actually targets, because the queries use MySQL-specific SQL.",
          detail:
            "Dedicated suites cover realized profit, cost resolution, inventory recovery, " +
            "technician liability payments and voids, payment-status derivation, and the " +
            "stock service. Money math lives only in services and model accessors, never in " +
            "controllers or components, so every formula has one home a test can call " +
            "directly.",
        },
      ],
      outcome: [
        "An actively developed system connecting repair operations, inventory, payments, " +
          "refunds, recovery, warranty, and financial workflows in one application. The " +
          "full lifecycle is implemented and under test: a repair can be tracked from " +
          "intake through parts consumption, payment, refund, loss, recovery, technician " +
          "liability, and warranty, with money computed at each step rather than typed in.",
        "The project is ongoing development and not deployed, so no users, shops, or " +
          "uptime are claimed.",
      ],
    },
    /*
     * The deep narrative beneath the showcase. The problem, the engineering challenges, and
     * the outcome live in the showcase above, so this carries what remains: the situation,
     * the approach, how the solution is put together, the decisions behind it, how it was
     * built, and what it taught.
     */
    caseStudy: {
      context: [
        "ItrackRepair is a repair-shop management system for any serious shop that takes " +
          "units in for work, not one device category. It runs on Laravel 12, React 18, " +
          "Inertia, Tailwind, and MySQL, in ten modules.",
        "A shop uses it to take in a customer's unit, record the defects to fix (a " +
          "defect is one line of repair work, with its own price and parts cost), " +
          "consume spare parts from stock, collect payment, and see what the job earned " +
          "or cost. Money is in Philippine pesos; the project is a solo effort, in " +
          "ongoing development.",
      ],
      approach: [
        "The system makes every money-moving event an explicit, recorded transition, and " +
          "computes every money amount from those records instead of one editable " +
          "number. Its own documentation states the goal directly: keep the financial " +
          "domain single-sourced, because most regressions in a system like this are " +
          "money regressions.",
      ],
      architecture: [
        "A modular monolith: ten Laravel modules in one codebase, Repair at the core " +
          "plus Inventory, Payment, Settings, Auth, and five others. Controllers handle " +
          "HTTP only, services own the business rules, and observers handle model " +
          "lifecycle side effects such as identity generation and stock movement.",
        "Cross-module writes are kept narrow: Repair is the only module that writes " +
          "into Inventory, through Inventory's own stock service. Two patterns run " +
          "through the design: derived state over stored state (payment status, " +
          "warranty dates, profit, and outstanding balance are computed from records) " +
          "and a ledger over mutation (stock changes and liability payments append " +
          "rows; balances are sums).",
      ],
      implementation: [
        "Every repair gets two identifiers at creation, generated under a row lock and " +
          "never changed: a sequential number for the shop, and a separate tracking " +
          "number for a public, rate-limited tracking page. Parts costs are typed in " +
          "manually or taken from an inventory product, whose stock is deducted " +
          "automatically.",
        "A repair advances along three independent status axes (repair, unit, payment). " +
          "Payment status is never set by hand: it is computed from payments, refunds, " +
          "and totals, with refunds checked first, so a refunded repair can never be " +
          "\"Paid\".",
        "When money moves backwards, the hard part begins: a refund does not undo parts " +
          "already consumed, so the cost of those parts must be resolved per defect, " +
          "either returned to stock, written off as a loss charged to the shop or a " +
          "technician, or recorded manually. A technician's loss opens a liability, a " +
          "debt settled through recorded payments or voided, with duplicates and " +
          "overpayment rejected under a row lock.",
        "Warranty is a duration whose start and end dates are computed from the repair " +
          "date and never stored; once expired, warranty-type adjustments are refused.",
      ],
      decisions: [
        {
          id: "modular-monolith",
          decision: "A modular monolith, not separate services.",
          rationale:
            "The domain needs hard boundaries between repair, inventory, and payment money rules, but it is one application, so the boundaries live between modules in a single codebase rather than between deployments.",
        },
        {
          id: "derived-money",
          decision: "Derive money from records; never let a stored number be the source of truth.",
          rationale:
            "An editable estimate is exactly what drifts from reality. Payment status, warranty dates, profit, and outstanding balance are computed; stored copies exist only where reporting and sorting need them.",
        },
        {
          id: "single-stock-writer",
          decision: "All inventory stock moves through one service.",
          rationale:
            "One stock service is the only writer of stock; every change appends a ledger row and refreshes the product's status. Deleting a repair deliberately does not restore stock: recovering parts is an explicit workflow, never a side effect.",
        },
        {
          id: "inertia-over-spa",
          decision: "Inertia pages rather than a separate SPA with a JSON API.",
          rationale:
            "Controllers return pages, not JSON, leaving one small public JSON endpoint, repair tracking, instead of a parallel API to secure and maintain.",
        },
      ],
      testing: [
        "The financial domain is pinned by 51 PHPUnit test classes running against a real " +
          "MySQL database, the engine the system actually targets, since it uses " +
          "MySQL-specific SQL. Dedicated suites cover realized profit, cost resolution, " +
          "inventory recovery, technician liability payments and voids, payment-status " +
          "derivation, and the stock service.",
        "Money math lives only in services and model accessors, never in controllers or " +
          "components, so every formula has one home a test can call directly.",
      ],
      lessons: [
        "Most regressions in a system that handles money are money regressions. " +
          "Single-sourcing each derived quantity (one formula, one owner) from the start " +
          "would have prevented the drift that later needed a dedicated refactor.",
        "Make business events explicit transitions instead of editable numbers: the " +
          "problems this system solves all come from numbers that could change without a " +
          "recorded cause.",
      ],
    },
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
