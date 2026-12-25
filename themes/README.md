# CSS Loader theme names — 中文名

[中文](README.zh-CN.md) · [English](README.md)

Translate CSS Loader theme names to Simplified Chinese.

- `theme-names.json` — English → Chinese theme-name mapping (16 themes)
- `apply_theme_names.py` — updates `name` and dependency references in every
  `theme.json` under the themes folder (default `/home/deck/homebrew/themes`)

Usage:

```bash
sudo python3 apply_theme_names.py /home/deck/homebrew/themes
```

Always back up first; restart `plugin_loader` (or reload CSS Loader) afterwards.
Note: theme names are also referenced by `dependencies` — the script updates
both fields so dependent themes keep working.
