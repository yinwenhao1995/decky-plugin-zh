#!/usr/bin/env python3
"""Translate CSS Loader theme names / dependency references to Chinese.

Usage:
    python3 apply_theme_names.py [THEMES_DIR]

Default THEMES_DIR: /home/deck/homebrew/themes

For every theme.json in THEMES_DIR/*/:
  - replace `name` using theme-names.json (English -> Chinese)
  - replace keys of `dependencies` using the same mapping, so theme
    dependencies keep matching.

Run as root (or with permission to write theme.json).
Back up the themes directory before running.
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))


def main():
    themes_dir = sys.argv[1] if len(sys.argv) > 1 else "/home/deck/homebrew/themes"
    mapping_path = os.path.join(HERE, "theme-names.json")
    with open(mapping_path, encoding="utf-8") as f:
        mapping = json.load(f)

    changed = 0
    for entry in sorted(os.listdir(themes_dir)):
        theme_json = os.path.join(themes_dir, entry, "theme.json")
        if not os.path.isfile(theme_json):
            continue
        try:
            with open(theme_json, encoding="utf-8") as f:
                data = json.load(f)
        except Exception as e:
            print("  skip %s: %s" % (entry, e))
            continue
        old_name = data.get("name")
        if old_name in mapping:
            data["name"] = mapping[old_name]
        deps = data.get("dependencies")
        if isinstance(deps, dict) and deps:
            data["dependencies"] = {mapping.get(k, k): v for k, v in deps.items()}
        if old_name in mapping or deps:
            with open(theme_json, "w", encoding="utf-8") as f:
                json.dump(data, f, ensure_ascii=False, indent=4)
            changed += 1
            print("  %-28s -> %s" % (old_name, data.get("name")))
    print("changed %d theme(s)" % changed)
    print("Note: restart plugin_loader (or reload CSS Loader) for CSS Loader to pick up new names.")


if __name__ == "__main__":
    main()
