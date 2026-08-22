import type { Profile } from "./types";

/**
 * Professional identity.
 *
 * Identity only — contact links live in `contact.ts`, the longer narrative lives in
 * `about.ts`. The split keeps one home per fact: the hero states the positioning, the
 * about section explains the work, and neither repeats the other.
 *
 * `availability`, `location`, and `image` are `null` because the developer has not stated
 * them. An availability badge in particular is a claim about their real situation, so it
 * is left unset rather than guessed.
 *
 * Both actions target sections rather than URLs, so neither can point at a placeholder.
 * They appear as soon as their section has content — see `getCallToActions`.
 */
export const profile: Profile = {
  name: "Richard Samberi",
  role: "Associate Software Engineer / Web Developer",
  tagline:
    "I build full-stack web applications — Laravel and PHP on the server, React and " +
    "Tailwind CSS on the client.",
  intro: [
    "Most of my work spans both ends of a web application: REST APIs and " +
      "object-oriented PHP inside an MVC structure, a React front end wired up with " +
      "Inertia.js and Vite, and MySQL underneath.",
  ],
  location: null,
  availability: null,
  image: null,
  actions: [
    {
      label: "View projects",
      target: { kind: "section", id: "projects" },
      emphasis: "primary",
    },
    {
      label: "Get in touch",
      target: { kind: "section", id: "contact" },
      emphasis: "secondary",
    },
  ],
};
