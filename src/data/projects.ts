import content from "../content/projects.json";

export interface Project {
  name: string;
  description: string;
  image: string;
  technologies: string[];
  liveLink?: string | null;
  codeLink?: string | null;
  backendCodeLink?: string | null;
}

export const projects: Project[] = content;

// Every technology used by at least one project, for the filter.
export const projectTechnologies = [
  ...new Set(projects.flatMap((project) => project.technologies)),
];
