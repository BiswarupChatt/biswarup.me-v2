import EmailIcon from "@mui/icons-material/Email";
import GitHubIcon from "@mui/icons-material/GitHub";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { profile } from "../data/profile";

export const emailLink = {
  label: "Email",
  value: profile.email,
  href: `mailto:${profile.email}`,
  Icon: EmailIcon,
};

export const socialLinks = [
  {
    label: "LinkedIn",
    value: profile.linkedIn,
    href: `https://www.linkedin.com/in/${profile.linkedIn}/`,
    Icon: LinkedInIcon,
  },
  {
    label: "GitHub",
    value: profile.gitHub,
    href: `https://github.com/${profile.gitHub}/`,
    Icon: GitHubIcon,
  },
  {
    label: "Instagram",
    value: profile.instagram,
    href: `https://www.instagram.com/${profile.instagram}/`,
    Icon: InstagramIcon,
  },
];
