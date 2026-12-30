# dsh-xlnv

这是一个 DeepSeek Harness 本地插件，同时附带可复用的 DSH Skill。

## 插件

插件提供原创静音六幕开场、终端与极光模板、身份昵称、欢迎语、播放时长、跳过和重播。可选聊天横幅支持本机图片、模糊和遮罩，默认关闭。详细说明见 [docs/DETAIL.md](docs/DETAIL.md)。

## 使用

安装并开启后，在聊天输入框下方点击 **dsh-xlnv**，打开设置并选择重播。六幕开场的前两幕可确认继续，后四幕自动推进。随时按 `Escape` 跳过。聊天横幅设置后显示在输入框上方，不改动已有壁纸插件。

此版本为静音设计，未内置参考仓库的音乐、配音或图片，也未接管 DSH 原生预加载首屏。偏好仅保存在当前浏览器。

功能组织参考 [LeeRolling/dsh-boot-suite](https://github.com/LeeRolling/dsh-boot-suite)，本插件独立实现视觉和交互。

## Skill

Skill 文件位于 [skills/yg-startup-animation/SKILL.md](skills/yg-startup-animation/SKILL.md)。它描述了如何使用、验证和扩展 dsh-xlnv 插件。

## 插件市场

仓库根目录的 [index.json](index.json) 是 DSH Plugin Market format 1 索引。在支持该格式的市场添加并成功加载下面的索引后，可以搜索 `dsh-xlnv`。公共 dsh-market 仍需独立收录，本仓库尚未确认获收录。

```text
https://raw.githubusercontent.com/a-s905/zy/main/index.json
```

## 目录

- `index.js` Host 插件入口
- `client.js` Web Client UI
- `cordis.patch.yml` DSH bundle patch
- `locale/` 中英文显示信息
- `docs/DETAIL.md` 插件详情
- `skills/yg-startup-animation/SKILL.md` 可复用 Skill
