# dsh-xlnv

这是一个 DeepSeek Harness 本地插件，同时附带可复用的 DSH Skill。

## 插件

插件提供原创静音三幕开机动画、跳过和重播、欢迎语、播放频率以及蓝紫和青绿两套配色。详细说明见 [docs/DETAIL.md](docs/DETAIL.md)。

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
