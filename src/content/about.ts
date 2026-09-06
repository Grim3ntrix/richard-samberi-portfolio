import type { About } from "./types";

/**
 * The about section.
 *
 * Written to answer "how does this person work?" rather than "where have they worked?" —
 * the second question belongs to experience and the resume, and a portfolio that only
 * restates the resume gives a recruiter nothing new.
 *
 * Every line here traces to a fact the developer supplied: the technologies they use, the
 * engineering practices those imply, and their stated learning direction. Nothing claims
 * seniority, scope, team size, or outcomes.
 *
 * `personalContext` is omitted rather than padded, and `direction` states only the
 * learning direction the developer confirmed.
 */
export const about: About = {
  intro: [
    "I'm an Associate Software Engineer and Web Developer. I work across the full stack, " +
      "and most of what I build is a web application that someone uses to get a job done.",
    "In practice that means designing REST APIs, keeping business logic in " +
      "object-oriented PHP within a clear MVC structure, and building interfaces in React " +
      "and Tailwind CSS. I use Git and GitHub for version control and write tests around " +
      "the parts that matter.",
  ],
  interests: [
    "Full-stack web application development",
    "REST API design",
    "Object-oriented PHP and MVC architecture",
    "Practical testing and reliability",
  ],
  focus: [
    "Laravel and PHP on the server",
    "React, Inertia.js, and Tailwind CSS on the client",
    "MySQL for data",
  ],
  direction:
    "I'm currently focused on AI-assisted development - coding agents, AI API " +
    "integration, and how both fit into a real engineering workflow.",
};
