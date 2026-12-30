---
name: yg-startup-animation
description: Operate and customize the YG startup animation plugin for DeepSeek Harness. Use this skill when the user wants to replay the intro, change its welcome message, adjust playback frequency or palette, inspect the plugin installation, or extend the animation and settings panel.
---

# YG startup animation

This repository contains the `@local/yg-dsh-plugin` bundle for DeepSeek Harness.

## User-facing capabilities

- Three-scene silent intro with `YG · 个人工作空间` branding.
- Skip button, `Escape` shortcut, and an early `进入工作区` action.
- Settings launcher below the conversation composer.
- Welcome message, playback frequency, and palette preferences.
- Violet aurora and mint aurora palettes.
- Browser-local preference storage under `yg-startup-preferences-v1`.

## How to use

1. Find `YG 开机动画` below the DSH composer.
2. Open `开场设置`.
3. Edit the welcome message, auto-play frequency, or palette.
4. Choose `重播动画` to play the intro immediately.
5. During playback, choose `跳过动画`, press `Escape`, or choose `进入工作区`.

The default frequency is once per day. `每次打开页面` plays on each page load. `仅手动重播` disables automatic playback.

## Development notes

- Host entry point: `index.js`.
- Client registration: `client.js`.
- Host patch: `cordis.patch.yml`.
- Display metadata: `locale/zh.json` and `locale/en.json`.
- Details: `docs/DETAIL.md`.
- The Client module registers `yg-startup-surface` in `shell.overlay` and `yg-startup-launcher` in `conversation.composer.dock`.

## Verification checklist

- Run `node --check client.js`.
- Confirm the bundle is enabled and active in Plugin Manager.
- Inspect `shell.overlay` for `yg-startup-surface`.
- Inspect `conversation.composer.dock` for `yg-startup-launcher`.
- Open the launcher, verify settings, then replay and verify the first scene.
- Check `Escape`, skip, focus restoration, reduced-motion handling, and narrow-window layout.

## Scope

This skill describes the local plugin in this repository. It does not add music, video, chat wallpaper, external assets, or changes to DSH program files.
