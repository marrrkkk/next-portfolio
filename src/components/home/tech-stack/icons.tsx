import {
  SiArchlinux,
  SiClaudecode,
  SiDocker,
  SiExpress,
  SiGit,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiOpencode,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRust,
  SiTypescript,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { CodexIcon } from "@/components/shared/codex-icon";
import { GitHubIcon } from "@/components/shared/social-icons";

export const techIcons: Record<string, IconType> = {
  ts: SiTypescript,
  js: SiJavascript,
  node: SiNodedotjs,
  next: SiNextdotjs,
  react: SiReact,
  python: SiPython,
  rust: SiRust,
  express: SiExpress,
  postgres: SiPostgresql,
  mongodb: SiMongodb,
  git: SiGit,
  github: GitHubIcon as IconType,
  opencode: SiOpencode,
  codex: CodexIcon as IconType,
  claude: SiClaudecode,
  docker: SiDocker,
  arch: SiArchlinux,
};

/** Icons rendered slightly larger/smaller than the 14px default. */
export const techIconSizeOverrides: Record<string, string> = {
  ts: "text-[13px]",
  js: "text-[13px]",
  node: "text-[14px]",
  next: "text-[15px]",
  opencode: "text-[15px]",
};

/** Hover colours are brand tokens defined in globals.css (@theme). */
export const techIconHover: Record<string, string> = {
  ts: "group-hover:text-brand-ts",
  js: "group-hover:text-brand-js",
  node: "group-hover:text-brand-node",
  next: "group-hover:text-black dark:group-hover:text-white",
  react: "group-hover:text-brand-react",
  python: "group-hover:text-brand-python",
  rust: "group-hover:text-brand-rust",
  express: "group-hover:text-neutral-800 dark:group-hover:text-white",
  postgres: "group-hover:text-brand-postgres",
  mongodb: "group-hover:text-brand-mongodb",
  git: "group-hover:text-brand-git",
  github: "group-hover:text-black dark:group-hover:text-white",
  opencode: "group-hover:text-black dark:group-hover:text-white",
  codex: "group-hover:text-black dark:group-hover:text-white",
  claude: "group-hover:text-brand-claude",
  docker: "group-hover:text-brand-docker",
  arch: "group-hover:text-brand-arch",
};
