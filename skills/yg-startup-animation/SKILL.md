---
name: yg-startup-animation
description: Operate and customize the YG startup animation plugin for DeepSeek Harness. Use this skill when the user wants to replay the intro, change its welcome message, adjust playback frequency or palette, inspect the plugin installation, or extend the animation and settings panel.
---

# dsh-xlnv

This repository contains the `@local/yg-dsh-plugin` bundle for DeepSeek Harness.

## User-facing capabilities

- Six-scene silent intro with three scenes: celestial (default), aurora and ocean.
- Single login confirmation; the nickname is set on first run and edited later in Personalize.
- `Escape` shortcut and an early `进入工作区` action during the automatic scenes. No top-right exit button.
- Scene artwork and status dots while waiting for the login confirmation, with reduced-motion support.
- Static presentation since 1.7.0: scenes switch directly with no transitions, particles, meteors, parallax, shimmer, ken-burns or floating animations; only the functional progress bar and basic hover feedback remain. Motion-heavy builds remain available as tags v1.4.0-v1.6.2.
- Card-style intro layout since 1.8.0: a centered dark card holding the scene art, bottom-left copy, bottom-right skip and a thin bottom progress line; since 1.8.1 the stage is a translucent scrim over the user's own wallpaper (no painted backdrop).
- Since 1.8.2 the card scales with the viewport (min(96vw, 92vh*16/9)) so it stays near-fullscreen on large displays; copy and button sizes enlarged accordingly.
- Bundled dragon-girl backdrop by default; override via row config `mediaPath` or gitignored `media.local.json`; settings show the loaded resolution and the media route is cache-safe.
- Settings launcher below the conversation composer.
- Nickname, welcome message, timing, playback frequency, and palette preferences.
- An optional chat banner above the composer, with local image import, blur and a scrim. Off by default.
- Violet aurora and mint aurora palettes.
- Browser-local preference storage under `yg-startup-preferences-v1`.

## How to use

1. Find `dsh-xlnv` below the DSH composer.
2. Open `开场设置`.
3. Edit the welcome message, auto-play frequency, or palette.
4. Choose `重播开场` to play the intro immediately; on first run enter a nickname and confirm once.
5. During playback, press `Escape` or choose `进入工作区` during the automatic scenes.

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
- When a local backdrop is configured, check the resolution readout in settings.

## Scope

This skill describes the plugin in this repository. It does not add music, video, full-window chat wallpaper, external assets, or changes to DSH program files. The optional banner uses its own allocated slot and does not replace other wallpaper plugins.
