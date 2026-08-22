import type { LearningFocus } from "./types";

/**
 * Current learning direction, as stated by the developer.
 *
 * These are interests being studied, not delivered capabilities. No existing project is
 * described as AI-powered anywhere in this content set.
 */
export const learningFocus: LearningFocus = {
  heading: "Currently learning",
  topics: [
    { id: "ai-assisted-development", label: "AI-assisted development" },
    { id: "ai-coding-agents", label: "AI coding agents" },
    { id: "ai-applications", label: "Practical AI application development" },
    { id: "ai-api-integration", label: "AI API integration" },
    { id: "ai-workflow-design", label: "AI workflow design" },
  ],
};
