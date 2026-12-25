# Decky Plugin Chinese Translations (Decky 插件汉化)

[English](README.md) · [中文](README.zh-CN.md) · 🌐 Auto language detection: open [`docs/index.html`](docs/index.html) (redirects by browser language).

Simplified Chinese (简体中文) translations for a few **Decky Loader** plugins
running on SteamOS handhelds.

Each plugin here is a **prebuilt `dist/index.js`** with its UI strings translated
into Simplified Chinese. Original files are kept next to them as `index.js.orig`;
install instructions are below.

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
| [helixsr-manager](helixsr-manager/) | HelixSR Manager | 0.13.2 | UI, status, dialogs, option labels translated |
| [game-glance](game-glance/) | Game Glance | 3.6.2 | Panel/settings strings translated |
| [decky-optiscaler](decky-optiscaler/) | Decky OptiScaler | 0.0.7 | Main flow/status/error messages translated; advanced config labels stay English |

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
HelixSR Manager → `HelixSR-Manager`, Game Glance → `game-glance`,
Decky OptiScaler → `Decky OptiScaler`.

To restore the English version, copy `index.js.orig` back to `index.js`
(or replace it with the upstream release).

## Language support

Every document is in English and Simplified Chinese. Open
[`docs/index.html`](docs/index.html) for automatic language detection, or use the links at
the top of each README.

## License

MIT for the translation scripts and documentation. The translated bundles
follow the license of their respective upstream projects.

## References & related repositories

- Decky Loader — https://github.com/SteamDeckHomebrew/decky-loader
- HelixSR Manager (upstream) — https://github.com/PeroTuncay/DeckyHelixSRManager
- Game Glance (upstream) — https://github.com/michpalm/game-glance
- Decky OptiScaler (upstream) — https://github.com/danielcamilo1/decky-optiscaler
- Each translated plugin's own README (in its folder) lists its version and notes.
