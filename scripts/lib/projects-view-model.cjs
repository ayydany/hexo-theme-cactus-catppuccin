function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

function buildProjects({ data, getRepo }) {
  return Object.values(data || {}).map((project) => {
    const repo = project.repo ? getRepo(project.repo) : null;
    const url = project.url || `https://github.com/${project.repo}`;

    return {
      category: project.category || "",
      desc: project.desc || "",
      home: project.home !== false,
      host: hostOf(url),
      name: project.name,
      repo,
      // Skip the source link when the title already goes to the repository
      sourceUrl: repo && repo.url.toLowerCase() !== url.toLowerCase().replace(/\/$/, "") ? repo.url : "",
      summary: project.summary || project.desc || "",
      url
    };
  });
}

// Categories keep the order in which they first appear
function groupProjects(projects) {
  const groups = new Map();
  projects.forEach((project) => {
    if (!groups.has(project.category)) {
      groups.set(project.category, []);
    }
    groups.get(project.category).push(project);
  });
  return [...groups].map(([category, items]) => ({ category, projects: items }));
}

module.exports = { buildProjects, groupProjects };
