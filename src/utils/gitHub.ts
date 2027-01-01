interface RepoStats {
  stars: number;
  language: string | null;
  pushedAt: string;
}

const requests = new Map<string, Promise<RepoStats>>();

const repoName = (link?: string | null) =>
  link?.match(/^https:\/\/github\.com\/([^/]+\/[^/?#]+)/)?.[1];

const loadRepo = async (repo: string): Promise<RepoStats> => {
  const response = await fetch(`https://api.github.com/repos/${repo}`);

  if (!response.ok) {
    throw new Error(`GitHub returned ${response.status} for ${repo}`);
  }

  const data = await response.json();
  return {
    stars: data.stargazers_count,
    language: data.language,
    pushedAt: data.pushed_at,
  };
};

// One request per repository per visit: GitHub allows 60 an hour per visitor.
const getRepo = (repo: string) => {
  const request = requests.get(repo) ?? loadRepo(repo);
  requests.set(repo, request);
  return request;
};

// Combines a project's repositories into e.g. "2 stars · JavaScript · Updated
// Mar 2025". Returns null when GitHub has nothing to offer.
export const loadGitHubSummary = async (
  links: (string | null | undefined)[]
) => {
  const repos = links.map(repoName).filter((repo) => repo !== undefined);
  const results = await Promise.allSettled(repos.map(getRepo));
  const stats = results.flatMap((result) =>
    result.status === "fulfilled" ? [result.value] : []
  );

  if (!stats.length) {
    return null;
  }

  const stars = stats.reduce((total, repo) => total + repo.stars, 0);
  const languages = [...new Set(stats.map((repo) => repo.language))];
  const lastPush = Math.max(...stats.map((repo) => Date.parse(repo.pushedAt)));
  const updated = new Date(lastPush).toLocaleString("en-US", {
    month: "short",
    year: "numeric",
  });

  return [
    stars > 0 && `${stars} ${stars === 1 ? "star" : "stars"}`,
    ...languages,
    `Updated ${updated}`,
  ]
    .filter(Boolean)
    .join(" · ");
};
