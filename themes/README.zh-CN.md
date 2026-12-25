# CSS Loader 主题名汉化

[English](README.md) · [中文](README.zh-CN.md)

把 CSS Loader 的主题名称翻译成简体中文。

- `theme-names.json` —— 英文 → 中文的主题名映射（16 个主题）
- `apply_theme_names.py` —— 更新主题目录（默认 `/home/deck/homebrew/themes`）下
  所有 `theme.json` 的 `name` 和依赖引用

用法：

```bash
sudo python3 apply_theme_names.py /home/deck/homebrew/themes
```

运行前先备份；完成后重启 `plugin_loader`（或重载 CSS Loader）。
注意：主题名也被 `dependencies` 引用——脚本会同步改这两处，依赖关系不会断。
