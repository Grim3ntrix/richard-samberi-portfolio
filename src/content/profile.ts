import type { Profile } from "./types";

/**
 * Identity and contact details.
 *
 * The link hrefs below are **placeholders**, flagged with `placeholder: true`. They use the
 * reserved `.invalid` TLD (RFC 2606), so they can never resolve to a real site or reach a
 * real person's inbox. They render in `npm run dev` so the contact section can be built and
 * designed, and `getVisibleLinks()` drops them from production builds.
 *
 * To go live: replace the href with the real value and delete the `placeholder` flag.
 */
export const profile: Profile = {
  name: "Richard Samberi",
  role: "Associate Software Engineer / Web Developer",
  summary:
    "Associate Software Engineer and Web Developer. I work across PHP and Laravel on " +
    "the back end and React, Inertia.js, and Tailwind CSS on the front end, with MySQL " +
    "for data.",
  about: [
    "I'm an Associate Software Engineer and Web Developer. Most of my work is full-stack: " +
      "Laravel and PHP on the server, React and Tailwind CSS on the client, and MySQL " +
      "underneath.",
    "Day to day that means building REST APIs, writing object-oriented PHP inside an MVC " +
      "structure, working with Vite and Inertia.js on the front end, and using Git and " +
      "GitHub for version control. I'm currently focused on AI-assisted development and " +
      "how coding agents fit into a real engineering workflow.",
  ],
  location: null,
  image: null,
  links: [
    {
      id: "email",
      label: "Email",
      href: "mailto:placeholder@example.invalid",
      placeholder: true,
    },
    {
      id: "github",
      label: "GitHub",
      href: "https://example.invalid/PLACEHOLDER-github-profile",
      placeholder: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://example.invalid/PLACEHOLDER-linkedin-profile",
      placeholder: true,
    },
    {
      id: "resume",
      label: "Resume",
      href: "https://example.invalid/PLACEHOLDER-resume.pdf",
      placeholder: true,
    },
  ],
};
