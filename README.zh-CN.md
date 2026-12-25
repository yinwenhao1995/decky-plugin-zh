# Decky 插件中文化（Decky 插件汉化）

[English](README.md) · [中文](README.zh-CN.md) · 🌐 自动识别语言：打开 [`docs/index.html`](docs/index.html)（按浏览器语言自动跳转）。

SteamOS 掌机上 **Decky Loader** 插件的简体中文翻译合集，以及少量小修改。

这里的每个插件都是**预构建的 `dist/index.js`**（把界面文案翻成了简体中文），
原版文件以 `index.js.orig` 放在旁边；安装方法见下。

## 说明

- 汉化只改**显示文本**；被代码拿来比较的值（选项、键名、标识符）特意保持英文。
- 这是改过的 bundle：**插件更新会覆盖汉化**。升级后重新替换一次即可，或还原 `index.js.orig`。
- 上游项目版权归原作者所有，各目录 README 里标注了上游仓库。

## 内容

| 目录 | 插件 | 版本 | 说明 |
|---|---|---|---|
| [css-loader](css-loader/) | CSS Loader（SDH-CssLoader） | 2.1.3 | 界面 + 设置项汉化；另有 [themes](themes/) 主题名汉化脚本 |
| [helixsr-manager](helixsr-manager/) | HelixSR Manager | 0.13.2 | 界面、状态、弹窗、选项标签汉化 |
| [game-glance](game-glance/) | Game Glance | 3.6.2 | 面板/设置文案汉化 |
| [decky-optiscaler](decky-optiscaler/) | Decky OptiScaler | 0.0.7 | 主流程/状态/错误提示汉化；高级配置项保持英文 |
| [decky-dsh](decky-dsh/) | DeckyDSH | 1.0.3 | 不是汉化：把 provider 切到 OpenCode Go 的补丁 |
| [themes](themes/) | CSS Loader 主题 | — | 主题名称汉化映射 + 脚本（改 theme.json 的 `name` 和依赖名） |

## 使用方法

对每个插件目录：

1. 备份原来的 `dist/index.js`（如果还没有）。
2. 把本仓库里的 `dist/index.js` 复制到
   `/home/deck/homebrew/plugins/<插件目录>/dist/index.js`。
3. 重启插件加载器：

   ```bash
   sudo systemctl restart plugin_loader
   ```

掌机上的插件目录名：
CSS Loader → `SDH-CssLoader`，HelixSR Manager → `HelixSR-Manager`，
Game Glance → `game-glance`，Decky OptiScaler → `Decky OptiScaler`。

恢复英文版：把 `index.js.orig` 复制回 `index.js`（或换回上游发行版）。

## 主题名（themes/）

`themes/` 目录里有 `theme-names.json`（英文 → 中文映射）和
`apply_theme_names.py`，用于更新 CSS Loader 主题目录（默认
`/home/deck/homebrew/themes`）下所有 `theme.json` 的 `name` 和依赖引用。
见 [themes/README.zh-CN.md](themes/README.zh-CN.md)。

## 语言支持

所有文档都有英文和简体中文两份。打开 [`docs/index.html`](docs/index.html)
可自动识别语言，或用每个 README 顶部的链接手动切换。

## 许可证

翻译脚本和文档采用 MIT；翻译后的 bundle 遵循各自上游项目的许可证。
