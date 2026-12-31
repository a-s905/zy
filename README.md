<p align="center">
  <img src="docs/banner.svg" alt="dsh-xlnv 原创六幕开场视觉示意" width="100%">
</p>

<h1 align="center">dsh-xlnv</h1>

<p align="center">为下一次构想，留一个开场。</p>
<p align="center">DeepSeek Harness 六幕静音开场 · 三大场景 · 单次确认 · 本机背景 · 聊天横幅</p>

<p align="center">
  <img alt="Version 1.8.2" src="https://img.shields.io/badge/version-1.8.2-776BEB?style=flat-square">
  <img alt="DeepSeek Harness plugin" src="https://img.shields.io/badge/DeepSeek_Harness-plugin-4D6BFE?style=flat-square">
  <img alt="Silent intro" src="https://img.shields.io/badge/audio-silent-527B73?style=flat-square">
  <img alt="Browser-local preferences" src="https://img.shields.io/badge/preferences-browser_local-667085?style=flat-square">
</p>

<p align="center">
  <a href="#快速开始">快速开始</a> ·
  <a href="docs/USAGE.md">完整使用教程</a> ·
  <a href="#场景一览">场景一览</a> ·
  <a href="#本地背景与换图">本地背景</a> ·
  <a href="#常见问题">常见问题</a> ·
  <a href="https://github.com/a-s905/zy/issues">问题反馈</a>
</p>

> 横幅为原创视觉示意；背景示例由本机素材合成。实际界面随配色、窗口尺寸与 DSH 主题变化。

## 认识 dsh-xlnv

为 DeepSeek Harness 添加一段静音的六幕开场：星灵、极光、蓝海三种场景可选，首次使用设置一次昵称，之后只需一次「确认登录」即可进入自动演出。

开场默认使用自带的「白龙女」合成背景，置于**居中深色卡片**中：卡片外是半透明遮罩、露出你自己的壁纸，卡片左下文案、右下跳过、底边细进度；也可覆盖为你本机的图片或动图。进入聊天后，还可以开启输入框上方的独立横幅，放上喜欢的图片和一句话。所有偏好只保存在当前浏览器。

## 场景一览

### 默认背景 · 白龙女

![默认背景：白龙与持剑女孩](assets/backdrop.jpg)

开场默认使用包内自带的「白龙女」合成背景：全屏铺满、左侧文字遮罩保证可读、静态背景带缓慢推近动画。素材由 Wallpaper Engine 创意工坊「[白龙女](https://steamcommunity.com/sharedfiles/filedetails/?id=3161756441)」订阅素材合成，版权归原作者，见[署名文档](docs/ATTRIBUTION.md)；可用本机图片覆盖，或关闭开关回退内置插画。

## 功能一览

| 功能 | 可以做什么 |
| --- | --- |
| 六幕开场 | 首幕一次确认，其余自动演出，可随时跳过 |
| 静态呈现 | 无转场/粒子/视差/流光等动感特效，画面安静稳定；仅保留功能性进度与基础悬浮反馈 |
| 开场版型 | 参考视频版型：半透明遮罩露出自带壁纸 + 居中深色卡片（场景图 / 左下文案 / 右下跳过 / 底边进度），卡片随屏幕自适应近全屏 |
| 首次昵称 | 第一次使用时填写昵称，之后只在个性设置中修改 |
| 三大场景 | 蓝海星灵、极光航线、大肥鱼蓝海 |
| 三套配色 | 星云紫、冰川青、日冕金 |
| 个性文案 | 身份昵称与最终欢迎语 |
| 时长选择 | 自动演出合计 8、12 或 20 秒 |
| 播放频率 | 每天一次、每次打开页面、仅手动重播 |
| 全自动模式 | 关闭登录确认后全程自动播放 |
| 默认背景 | 自带白龙女合成背景，可覆盖为本机图片，设置回显实际分辨率 |
| 聊天横幅 | 自定义文字、本机图片、模糊与遮罩，默认关闭 |
| 键盘操作 | `Esc` 跳过或关闭，`Tab` 切换控件，按钮支持键盘激活 |
| 本机偏好 | 设置与横幅图片保存在当前浏览器，不跨设备同步 |

## 六幕旅程

| 幕 | 画面主题 | 默认推进方式 |
| --- | --- | --- |
| 01 | 场景问候（首次使用在此设置昵称） | 点击「确认登录」 |
| 02 | 昵称 · 启程 | 自动 |
| 03 | 让灵感进入轨道 | 自动 |
| 04 | 将可能，连接成形 | 自动 |
| 05 | 新的视野，正在展开 | 自动 |
| 06 | 默认问候或你填写的欢迎语 | 自动结束并返回工作区 |

开场中的身份、轨道与进度均用于视觉演出。进度条只表示动画播放进度，与系统加载和账号验证无关；「确认登录」也不会连接任何账号服务。

## 快速开始

### 1. 获取插件

在本页点击 **Code → Download ZIP** 并解压，或克隆仓库：

```powershell
git clone https://github.com/a-s905/zy.git
```

### 2. 添加到 DSH

1. 打开 DSH **插件** 页面，选择 **添加插件**。
2. 使用本地目录安装入口，选择解压或克隆后的仓库根目录。
3. 确认目录直接包含 [package.json](package.json) 与 [cordis.patch.yml](cordis.patch.yml)。
4. 安装后开启 **dsh-xlnv**；页面未出现入口时刷新一次。

清单声明的兼容范围为 `>=0.3.0-rc.2 <0.4.0`，运行验证基于 `0.3.0-rc.2`。

### 3. 播放一次

**聊天输入框下方 → dsh-xlnv · 个性设置 → 重播开场**

首次使用填写昵称并点击「确认登录」，之后每次只需确认一次。想提前结束，随时按 `Esc`。

### 4. 换成自己的风格

在设置面板选择场景、配色，修改昵称与欢迎语；需要全程自动时关闭「登录确认」。详细步骤见 **[完整使用教程](docs/USAGE.md)**。

## 本地背景与换图

开场默认使用自带的「白龙女」合成背景（来源与版权见[署名文档](docs/ATTRIBUTION.md)）。换用自己的图片：编辑插件目录下的 `media.local.json`（已被 `.gitignore` 排除）：

```json
{
  "mediaPath": "D:\\你的图片目录\\photo.jpg"
}
```

- 支持 `gif / png / jpg / jpeg / webp / mp4 / webm`
- 改完后在插件页关闭再开启 dsh-xlnv，或重启 DSH
- 设置面板回显已加载素材的分辨率，便于确认换图生效
- 素材路由不缓存、URL 带时间戳，换图立即生效
- 删除 `media.local.json` 即恢复自带默认背景；关闭「使用白龙女背景」开关则回退内置静态插画
- 静态背景带缓慢推近动画；第三方素材请自行确认使用范围

## 聊天横幅

横幅显示在输入框上方，默认关闭，不接管全窗口背景。

1. 个性设置中找到 **聊天横幅**，开启 **显示聊天横幅**。
2. 填写横幅文字，可选导入 PNG/JPEG/WebP/GIF（≤ 2 MiB）。
3. 调整图像模糊与遮罩，面板内即时预览。

## 常见问题

<details>
<summary><strong>在公共插件市场搜索不到怎么办？</strong></summary>

本仓库尚未确认获得公共 dsh-market 收录。GitHub 上传成功与公共市场收录是两个步骤。现在可按上面的本地目录方式安装。

仓库同时提供 [format 1 自定义市场索引](index.json)。支持该格式的市场在成功添加并加载索引后，可以搜索 `dsh-xlnv`。

```text
https://raw.githubusercontent.com/a-s905/zy/main/index.json
```

</details>

<details>
<summary><strong>背景看起来糊 / 换图不生效？</strong></summary>

先看设置面板回显的分辨率：若仍是小尺寸（如 160×160），说明加载的是缩略图或旧缓存。素材路由已设为不缓存且 URL 带时间戳，正常情况换图立即生效；个别窗口可按 `Ctrl + Shift + R` 强刷。请尽量使用不低于屏幕分辨率的图片。

</details>

<details>
<summary><strong>安装后没有自动播放？</strong></summary>

默认频率为每天一次，当天已展示过时会跳过。打开个性设置点击「重播开场」即可立即体验，或选择「每次打开页面」。

</details>

<details>
<summary><strong>动画停在第一幕？</strong></summary>

默认等待一次「确认登录」。点击确认继续；需要全自动时在设置中关闭「登录确认」。

</details>

<details>
<summary><strong>为什么另一台电脑没有我的设置或图片？</strong></summary>

偏好使用当前浏览器的本机存储；换电脑、换浏览器或清理站点数据后需重新设置。白龙女背景随插件包自带，新机器安装后即为同一默认画面；个人覆盖图与设置不跨设备同步。

</details>

<details>
<summary><strong>这是系统开机动画吗？有音乐吗？</strong></summary>

这是 DSH 页面在 Client 插件挂载后显示的开场，不替换 Windows 开机画面或 DSH 原生预加载首屏。当前版本全程静音，没有内置音乐、配音和循环视频。

</details>

## 更新与停用

更新前关闭开场或设置面板。仓库目录执行 `git pull` 后在插件管理重新加载；ZIP 安装建议解压到新目录再切换。

- 只想关闭自动开场：播放频率选 **仅手动重播**
- 只想隐藏横幅：关闭 **显示聊天横幅**
- 停用整个插件：在 DSH **插件** 页关闭 dsh-xlnv

## 版本备份与回档

每个已发布版本都有 Git 标签、GitHub Release 与 ZIP 下载，版本清单与下载链接见 [VERSIONS.md](VERSIONS.md)，全部 Release 见 [Releases](https://github.com/a-s905/zy/releases)。

- Git 安装：`.\switch-version.ps1 -Version 1.3.0` 一键切换，然后重载插件；回最新用 `git checkout main`
- ZIP 安装：下载对应版本 ZIP 解压到新目录重新安装，旧目录保留即备份
- 浏览器偏好不随回档改变；旧版本忽略不认识的新偏好字段

## 仓库结构

| 文件 | 用途 |
| --- | --- |
| [client.js](client.js) | 开场动画、个性设置与聊天横幅 |
| [index.js](index.js) | Host 入口与本机素材路由 |
| [package.json](package.json) | 插件清单与版本要求 |
| [cordis.patch.yml](cordis.patch.yml) | DSH bundle 注册 |
| [index.json](index.json) | 自定义插件市场索引 |
| [使用教程](docs/USAGE.md) | 安装、配置、播放与故障排查 |
| [插件详情](docs/DETAIL.md) | 插件管理器中的说明 |
| [assets/backdrop.jpg](assets/backdrop.jpg) | 自带默认白龙女背景 |
| [署名文档](docs/ATTRIBUTION.md) | 素材来源、版权与移除渠道 |
| [VERSIONS.md](VERSIONS.md) | 版本清单、下载与回档 |
| [switch-version.ps1](switch-version.ps1) | 一键切换历史版本 |
| [Skill](skills/yg-startup-animation/SKILL.md) | 供 Agent 参考的使用和验证指南 |

附带 Skill 是操作指导，安装 Skill 本身不会自动安装动画插件。

## 参考与致谢

功能组织参考 [LeeRolling/dsh-boot-suite](https://github.com/LeeRolling/dsh-boot-suite)。dsh-xlnv 使用独立实现的视觉、文案和交互，未打包参考仓库的音频、图片或视频素材。自带背景素材来源与版权见[署名文档](docs/ATTRIBUTION.md)。

---

<p align="center">保持好奇，下一行写下你的构想。</p>
