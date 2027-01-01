import content from "../content/technologies.json";
import { assetUrl } from "../utils/assets";

export interface Technology {
  name: string;
  icon: string;
}

export const technologies: Technology[] = content;

export const technologyIcon = (name: string) =>
  assetUrl(technologies.find((technology) => technology.name === name)?.icon);
