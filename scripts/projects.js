const { createRepoStore } = require("./lib/github-repos.cjs");
const { buildProjects, groupProjects } = require("./lib/projects-view-model.cjs");

const repos = createRepoStore({
  fetch: (...args) => fetch(...args),
  log: hexo.log,
  token: process.env.GITHUB_TOKEN
});

hexo.extend.filter.register("before_generate", function () {
  const entry = this.model("Data").findById("projects");
  const projects = Object.values((entry && entry.data) || {});

  return repos.refresh(projects.map((project) => project.repo).filter(Boolean));
});

hexo.extend.helper.register("home_projects", function () {
  return buildProjects({ data: this.site.data.projects, getRepo: repos.get }).filter((project) => project.home);
});

hexo.extend.helper.register("project_groups", function () {
  return groupProjects(buildProjects({ data: this.site.data.projects, getRepo: repos.get }));
});
