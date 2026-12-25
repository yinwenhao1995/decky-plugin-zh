# Decky Plugin Chinese Translations (Decky 插件汉化)

[English](README.md) · [中文](README.zh-CN.md) · 🌐 Auto language detection: open [`docs/index.html`](docs/index.html) (redirects by browser language).

Simplified Chinese (简体中文) translations for the **Decky Loader** plugins
running on SteamOS handhelds, plus a few small mods.

Each plugin here is a **prebuilt `dist/index.js`** with its UI strings translated
into Simplified Chinese. Original files are kept next to them as
`index.js.orig`; install instructions are below.

## Description / 说明

- Translations touch **display strings only**. Strings that are compared as
  values by the code (options, keys, identifiers) are left in English on purpose.
- These are modified bundles: **a plugin update will overwrite the translation**.
  Re-apply after updating (replace the file again), or restore `index.js.orig`.
- Upstream projects remain the copyright of their authors; see each folder's
  README for the upstream repository.

## Contents

| Folder | Plugin | Version | Notes |
|---|---|---|---|
| [css-loader](css-loader/) | CSS Loader (SDH-CssLoader) | 2.1.3 | UI + settings translated. Plus [themes](themes/) theme-name translation script |
| [helixsr-manager](helixsr-manager/) | HelixSR Manager | 0.13.2 | UI, status, dialogs, option labels translated |
| [game-glance](game-glance/) | Game Glance | 3.6.2 | Panel/settings strings translated |
| [decky-optiscaler](decky-optiscaler/) | Decky OptiScaler | 0.0.7 | Main flow/status/error messages translated; advanced config labels stay English |
| [decky-dsh](decky-dsh/) | DeckyDSH | 1.0.3 | Not a translation: patch switching the provider to OpenCode Go |
| [themes](themes/) | CSS Loader themes | — | Theme name translation mapping + script (theme.json `name` and dependency names) |

## Usage

For each plugin folder:

1. Back up the original `dist/index.js` (if not already done).
2. Copy `dist/index.js` from this repo into
   `/home/deck/homebrew/plugins/<PluginFolder>/dist/index.js`.
3. Restart the plugin loader:

   ```bash
   sudo systemctl restart plugin_loader
   ```

Plugin folder names on the device:
CSS Loader → `SDH-CssLoader`, HelixSR Manager → `HelixSR-Manager`,
Game Glance → `game-glance`, Decky OptiScaler → `Decky OptiScaler`.

To restore the English version, copy `index.js.orig` back to `index.js`
(or replace it with the upstream release).

## Theme names (themes/)

The `themes/` folder contains `theme-names.json` (English → Chinese mapping) and
`apply_theme_names.py`, which updates `name` and dependency references in every
`theme.json` under the CSS Loader themes directory (default
`/home/deck/homebrew/themes`). See [themes/README.md](themes/README.md).

## Language support

Every document is in English and Simplified Chinese. Open
[`docs/index.html`](docs/index.html) for automatic detection, or use the links at
the top of each README.

## License

MIT for the translation scripts and documentation. The translated bundles
follow the license of their respective upstream projects.
