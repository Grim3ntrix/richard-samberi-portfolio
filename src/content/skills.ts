import type { SkillGroup } from "./types";

/**
 * Technologies used in prior work, as reported by the developer.
 *
 * Names only — no proficiency ratings, years, or rankings, none of which are supported
 * by available evidence.
 */
export const skillGroups: readonly SkillGroup[] = [
  {
    id: "backend",
    label: "Backend",
    skills: ["PHP", "Laravel"],
  },
  {
    id: "frontend",
    label: "Frontend",
    skills: ["React", "Inertia.js", "Tailwind CSS", "Vite", "Alpine.js"],
  },
  {
    id: "database",
    label: "Database",
    skills: ["MySQL"],
  },
  {
    id: "engineering",
    label: "Engineering",
    skills: ["REST APIs", "OOP", "MVC", "Git / GitHub", "Testing"],
  },
];
