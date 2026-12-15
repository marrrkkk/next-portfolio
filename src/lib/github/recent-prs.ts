import type {
  ExperienceContribution,
  ExperienceGroup,
} from "@/components/experience/experience-list";
import { GITHUB_USERNAME } from "@/lib/github/config";

export const RECENT_PRS_CACHE_KEY = "portfolio_recent_prs_v2";
const MAX_PER_REPO = 2;
const MAX_ITEMS = 6;

const RECENT_PRS_API_URL = `https://api.github.com/search/issues?q=${encodeURIComponent(
  `author:${GITHUB_USERNAME} type:pr is:merged`,
)}&sort=updated&order=desc&per_page=50`;

type SearchItem = {
  title: string;
  number: number;
  html_url: string;
  repository_url: string;
  body: string | null;
};

function cleanBody(body: string | null, fallback: string): string {
  if (!body) return fallback;
  const text = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^(Summary|Description)\s*/i, "");
  if (!text) return fallback;
  return text.length > 260 ? `${text.slice(0, 260).replace(/\s+\S*$/, "")}…` : text;
}

/** One mixed, chronological list across repos, capped per repo. */
function toRecentGroups(items: SearchItem[]): ExperienceGroup[] {
  const perRepo = new Map<string, number>();
  const contributions: ExperienceContribution[] = [];

  for (const item of items) {
    if (contributions.length >= MAX_ITEMS) break;
    const repo = item.repository_url.replace("https://api.github.com/repos/", "");
    const count = perRepo.get(repo) ?? 0;
    if (count >= MAX_PER_REPO) continue;
    perRepo.set(repo, count + 1);

    contributions.push({
      title: item.title,
      number: String(item.number),
      href: item.html_url,
      body: cleanBody(item.body, `Merged pull request in ${repo}.`),
      type: /^fix(\(|:|\s)/i.test(item.title) ? "fix" : "feat",
      repo: repo.split("/")[1] ?? repo,
    });
  }

  return contributions.length > 0 ? [{ company: "", contributions }] : [];
}

export function readRecentPrsCache(
  parsed: Record<string, unknown>,
): ExperienceGroup[] | null {
  const groups = parsed.groups;
  if (!Array.isArray(groups) || groups.length === 0) return null;
  return groups as ExperienceGroup[];
}

export async function fetchRecentPrs(): Promise<ExperienceGroup[]> {
  const response = await fetch(RECENT_PRS_API_URL);
  if (!response.ok) throw new Error("Failed to fetch pull requests");
  const data = (await response.json()) as { items?: SearchItem[] };
  if (!Array.isArray(data.items)) throw new Error("Invalid pull request response");
  return toRecentGroups(data.items);
}
