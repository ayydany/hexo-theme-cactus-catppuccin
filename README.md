# Cactus Catppuccin 🌿

A responsive, clean, and minimalist [Hexo](https://hexo.io) theme. This is a standalone project inspired by the original [Cactus](https://github.com/probberechts/hexo-theme-cactus) theme, now fully infused with the [Catppuccin Mocha](https://github.com/catppuccin/catppuccin) palette.

✨ **[View the Live Demo](https://ayydany.com)**

---

## What makes it different?

This version is customized for a specific "developer-first" workflow:

- **Catppuccin Palettes:** Includes all four flavors: **Latte**, **Frappé**, **Macchiato**, and **Mocha**.
- **Configurable Branding:** Use the `title_prefix` setting to brand your browser tabs (e.g., `ayydany // About`).
- **Configurable Accent:** Choose your preferred Catppuccin color as the primary accent.
  - **Available Colors:** `rosewater`, `flamingo`, `pink`, `mauve`, `red`, `maroon`, `peach`, `yellow`, `green`, `teal`, `sky`, `sapphire`, `blue`, `lavender`.
- **Custom Callouts:** Built-in `.callout` CSS class for highlighted notices or alert boxes.
- **Refined UI:** Removed social sharing bloat and streamlined the post action menus.

## Quick Start

### 1. Installation

In your Hexo root directory:

```bash
git clone https://github.com/ayydany/hexo-theme-cactus-catppuccin themes/cactus-catppuccin
```

### 2. Update Site Config

Set the theme in your main `_config.yml`:

```yaml
theme: cactus-catppuccin
```

### 3. Custom Settings

Add these to your `_config.yml` (or `_config.cactus-catppuccin.yml`) to use the new features:

```yaml
# Available: catppuccin-latte, catppuccin-frappe, catppuccin-macchiato, catppuccin-mocha
colorscheme: catppuccin-mocha 
# Available Catppuccin colors (mauve, pink, blue, etc.)
accent_color: mauve
title_prefix: ayydany  # Your custom tab prefix
```

### 4. Project Cards

Projects listed in `source/_data/projects.json` show as small cards on the homepage. To list them on their own page too, grouped by category, give that page `type: projects` in its front matter.

```json
[
  {
    "name": "My Project",
    "url": "https://project.example.com/",
    "summary": "What it does, in a few words.",
    "desc": "What it does, in a sentence or two.",
    "category": "Web Apps",
    "repo": "owner/repo",
    "home": false
  }
]
```

- `summary` is the shorter text for the homepage. Without it, the homepage shows `desc`.
- `repo` is optional. The card then shows the language, stars, forks, licence and last update of a public GitHub repository. The homepage leaves out the licence and last update. Private repositories are never shown.
- `home: false` keeps a project off the homepage.
- The details are fetched when the site is generated. If GitHub can't be reached, the card shows without them. Set `GITHUB_TOKEN` in CI, where GitHub's limit for anonymous requests is easy to hit.

---

## Documentation

Since this is based on the excellent work by the Cactus team, most core features (Navigation, Projects, Social Links) follow the original configuration.

👉 **[View the Full Configuration Guide](https://github.com/probberechts/hexo-theme-cactus#configuration)**

## Support

If this helped you out, a coffee is always appreciated.

<a href="https://www.buymeacoffee.com/ayydany"><img src="https://raw.githubusercontent.com/ayydany/ayydany/main/assets/buy-me-a-coffee.svg" alt="Buy Me a Coffee" width="140" align="middle"></a> <a href="https://ko-fi.com/ayydany"><img src="https://storage.ko-fi.com/cdn/kofi5.png?v=6" alt="Buy Me a Coffee at ko-fi.com" width="140" align="middle"></a>

## License

MIT © [Daniel Carmo](https://ayydany.com)
