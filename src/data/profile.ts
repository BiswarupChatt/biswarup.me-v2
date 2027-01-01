import content from "../content/profile.json";

// Everything except the email is edited in src/content/profile.json. Also read
// by vite.config.ts at build time.
export const profile = {
  ...content,
  email: "chatterjeebiswarup61@gmail.com",
  siteTitle: `${content.name} | ${content.jobTitle}`,
  siteDescription: content.siteDescription
    .replace("{name}", content.name)
    .replace("{jobTitle}", content.jobTitle),
};
