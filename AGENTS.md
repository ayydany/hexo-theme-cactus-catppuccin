# AGENTS.md (hexo-theme-cactus-catppuccin)

Catppuccin fork of the Hexo Cactus theme. Its main consumer is the site at `../ayydany.com`, which installs this repo as the dependency `hexo-theme-cactus`. The site's CI always builds with this repo's latest `master`, so **`master` here ships to production** on the next site deploy.

## Checks

- `pnpm test`: render tests (`test/`) plus config validation.
- `pnpm lint`: jshint and stylint. Fails on JS errors and Stylus errors. Stylus warnings (there are ~150 existing ones) are reported but do not fail.
- CI (`.github/workflows/ci.yml`) runs both on pushes to `master` and on pull requests. Keep it green, and update tests in `test/` when you intentionally change rendered output.

## Releases

- Run the Release workflow (`.github/workflows/release.yml`) from the Actions tab and pick patch, minor or major. It tags `vX.Y.Z` and publishes a GitHub release. The tag is the version; `package.json` is not bumped.
- A release deploys nothing: the site still builds from the latest `master`.
- The notes list merged pull request titles, so write those as short, user-facing summaries.
- `next-release.sh` lives in `.github/scripts/` because Hexo loads every file in `scripts/` as a plugin.

## Developing against the site

Don't merge to `master` to preview a change. Use the local loop documented in `../ayydany.com/AGENTS.md` ("Theme Development Loop"):

1. In `../ayydany.com`, run `pnpm gulp themeLink` and then `pnpm gulp dev`.
2. Edit here. The site picks up changes live.
3. Run `pnpm test && pnpm lint` here, then commit and push.
4. In `../ayydany.com`, run `pnpm gulp themeUnlink`. The next site deploy picks up the new theme `master` automatically. Pinning is optional and only affects local builds.

Keep the theme generic. Site-specific values (links, names, copy) belong in the site's `_config.cactus.yml`, with defaults in this repo's `_config.yml`.
