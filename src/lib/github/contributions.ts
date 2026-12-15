import type { Activity } from "react-activity-calendar";
import { GITHUB_USERNAME } from "@/lib/github/config";

export const CONTRIBUTIONS_CACHE_KEY = "portfolio_github_contributions_v1";
const CONTRIBUTIONS_API_URL = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;

/** Colour scales handed to react-activity-calendar (library requires hex arrays). */
export const contributionTheme = {
  light: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
  dark: ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"],
};

export function readContributionsCache(
  parsed: Record<string, unknown>,
): Activity[] | null {
  const contributions = parsed.contributions;
  if (!Array.isArray(contributions) || contributions.length === 0) return null;
  return contributions as Activity[];
}

export async function fetchContributions(): Promise<Activity[]> {
  const response = await fetch(CONTRIBUTIONS_API_URL);
  if (!response.ok) throw new Error("Failed to fetch contributions");
  const data = (await response.json()) as { contributions?: Activity[] };
  if (!Array.isArray(data.contributions)) {
    throw new Error("Invalid contributions response");
  }
  return data.contributions;
}
