const API = "https://api.github.com/repos/";
const REPO_NAME = /^[\w.-]+\/[\w.-]+$/;
const MAX_AGE = 60 * 60 * 1000;
const TIMEOUT = 8000;

// Colours GitHub uses for each language. Others use the theme's text colour.
const LANGUAGE_COLORS = {
  "C#": "#178600",
  "C++": "#f34b7d",
  CSS: "#663399",
  Go: "#00add8",
  HTML: "#e34c26",
  Java: "#b07219",
  JavaScript: "#f1e05a",
  Kotlin: "#a97bff",
  Python: "#3572a5",
  Ruby: "#701516",
  Rust: "#dea584",
  Shell: "#89e051",
  Stylus: "#ff6347",
  TypeScript: "#3178c6",
  Vue: "#41b883"
};

function toRepo(data) {
  const license = data.license && data.license.spdx_id;

  return {
    archived: Boolean(data.archived),
    forks: data.forks_count || 0,
    language: data.language || "",
    languageColor: LANGUAGE_COLORS[data.language] || "",
    license: license && license !== "NOASSERTION" ? license : "",
    pushedAt: data.pushed_at,
    stars: data.stargazers_count || 0,
    url: data.html_url
  };
}

function createRepoStore({ fetch, log, token, now = Date.now }) {
  const entries = new Map();

  async function load(name) {
    const headers = { Accept: "application/vnd.github+json", "User-Agent": "hexo" };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    try {
      const response = await fetch(API + name, { headers, signal: AbortSignal.timeout(TIMEOUT) });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      // A token can see private repositories, which must not reach a public page
      if (data.private) {
        throw new Error("the repository is private");
      }
      return toRepo(data);
    } catch (error) {
      log.warn(`No GitHub details for ${name}: ${error.message}`);
      return null;
    }
  }

  return {
    get(name) {
      const entry = entries.get(name);
      return entry ? entry.repo : null;
    },
    // Watch mode generates on every save, so results are kept for an hour
    async refresh(names) {
      const stale = [...new Set(names)].filter((name) => {
        const entry = entries.get(name);
        return REPO_NAME.test(name) && (!entry || now() - entry.loadedAt > MAX_AGE);
      });
      await Promise.all(
        stale.map(async (name) => {
          const repo = await load(name);
          entries.set(name, { loadedAt: now(), repo });
        })
      );
    }
  };
}

module.exports = { createRepoStore };
