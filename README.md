<p align="center">
  <img src="docs/banner.svg" alt="dsh-xlnv 原创六幕开场视觉示意" width="100%">
</p>

<h1 align="center">dsh-xlnv</h1>

<p align="center">为下一次构想，留一个开场。</p>
<p align="center">DeepSeek Harness 六幕交互开场 · 双模板 · 个性设置 · 聊天横幅</p>

<p align="center">
  <img alt="Version 1.2.1" src="https://img.shields.io/badge/version-1.2.1-776BEB?style=flat-square">
  <img alt="DeepSeek Harness plugin" src="https://img.shields.io/badge/DeepSeek_Harness-plugin-4D6BFE?style=flat-square">
  <img alt="Silent intro" src="https://img.shields.io/badge/audio-silent-527B73?style=flat-square">
  <img alt="Browser-local preferences" src="https://img.shields.io/badge/preferences-browser_local-667085?style=flat-square">
</p>

<p align="center">
  <a href="#快速开始">快速开始</a> ·
  <a href="docs/USAGE.md">完整使用教程</a> ·
  <a href="#功能一览">功能一览</a> ·
  <a href="#常见问题">常见问题</a> ·
  <a href="https://github.com/a-s905/zy/issues">问题反馈</a>
</p>

> 首页配图为原创视觉示意。实际界面会随模板、配色、窗口尺寸和 DSH 主题变化。

## 认识 dsh-xlnv

为 DeepSeek Harness 添加一段静音的六幕开场。在终端与极光两种风格之间切换，用自己的昵称和欢迎语迎接一次新的工作。

进入聊天后，还可以开启输入框上方的独立横幅，放上喜欢的图片和一句话。横幅默认关闭，保留现有壁纸插件和聊天正文的样式。

## 功能一览

| 功能 | 可以做什么 |
| --- | --- |
| 六幕开场 | 前两幕确认继续，后四幕自动演出，可随时跳过 |
| 两款模板 | **星舰终端**的网格与扫描感，**极光航线**的柔和流光 |
| 三套配色 | 星云紫、冰川青、日冕金 |
| 个性文案 | 设置身份昵称和最终欢迎语 |
| 时长选择 | 后四幕合计 8、12 或 20 秒 |
| 播放频率 | 每天一次、每次打开页面、仅手动重播 |
| 自动模式 | 关闭交互确认后，前两幕各停留约 1.2 秒并自动继续 |
| 聊天横幅 | 自定义文字、本机图片、图像模糊和遮罩 |
| 本机偏好 | 设置与导入的横幅图片保存在当前浏览器 |
| 键盘操作 | `Esc` 跳过或关闭，`Tab` 切换控件，确认按钮支持键盘操作 |

## 六幕旅程

| 幕 | 画面主题 | 默认推进方式 |
| --- | --- | --- |
| 01 | 信号，已抵达 | 点击「确认接入」 |
| 02 | 确认你的航行身份 | 点击「以此身份启航」 |
| 03 | 让灵感进入轨道 | 自动 |
| 04 | 将可能，连接成形 | 自动 |
| 05 | 新的视野，正在展开 | 自动 |
| 06 | 默认问候或你填写的欢迎语 | 自动结束并返回工作区 |

开场中的身份、轨道与进度均用于视觉演出。进度条只表示动画播放进度，与系统加载和账号验证无关。

## 快速开始

### 1. 获取插件

在本页点击 **Code → Download ZIP** 并解压。也可以在终端克隆仓库。

```powershell
git clone https://github.com/a-s905/zy.git
```

### 2. 添加到 DSH

1. 打开 DSH 的 **插件** 页面，选择 **添加插件**。
2. 使用本地目录安装入口，选择解压或克隆后的仓库根目录。
3. 确认选择的目录直接包含 [package.json](package.json) 和 [cordis.patch.yml](cordis.patch.yml)。
4. 安装后开启 **dsh-xlnv**。如当前页面没有出现入口，刷新 DSH 页面。

使用支持插件管理工具的 DSH Agent 时，也可以发送下面这句话，并把路径换成实际目录。

```text
请把 D:\plugins\zy 作为本地 DSH bundle 安装并开启。
```

清单声明的 DSH 兼容范围为 `>=0.3.0-rc.2 <0.4.0`。目前运行验证基于 `0.3.0-rc.2`，其他版本请以安装器的兼容性检查为准。

### 3. 播放一次

**聊天输入框下方 → dsh-xlnv · 个性设置 → 重播开场**

在前两幕点击确认按钮继续。等待时会显示扫描光环、动态信号条和提示圆点。想提前结束，随时按 `Esc`。开场右上角不再显示退出按钮。

### 4. 换成自己的风格

在同一设置面板中选择模板、修改身份昵称和欢迎语。需要全程自动播放时，关闭 **前两幕交互确认**。

更详细的操作见 **[完整使用教程](docs/USAGE.md)**。

## 聊天横幅

横幅显示在输入框上方，默认关闭。

1. 在个性设置中找到 **聊天横幅**。
2. 打开 **显示聊天横幅**，填写横幅文字。
3. 可选导入 PNG、JPEG、WebP 或 GIF 图片，文件上限为 **2 MiB**。
4. 调整图像模糊和遮罩，查看面板内预览。

横幅使用独立区域，不接管全窗口背景。导入的图片由浏览器读取并保存在本机，插件不会主动上传图片。

## 常见问题

<details>
<summary><strong>在公共插件市场搜索不到怎么办？</strong></summary>

本仓库尚未确认获得公共 dsh-market 收录。GitHub 上传成功与公共市场收录是两个步骤。现在可以按照上面的本地目录方式安装。

仓库同时提供 [format 1 自定义市场索引](index.json)。支持该格式的市场在成功添加并加载索引后，可以搜索 `dsh-xlnv`。

```text
https://raw.githubusercontent.com/a-s905/zy/main/index.json
```

</details>

<details>
<summary><strong>安装后没有自动播放？</strong></summary>

默认频率为每天一次，当天已经展示过时会跳过。打开个性设置，点击「重播开场」即可立即体验。也可以选择「每次打开页面」。

</details>

<details>
<summary><strong>动画停在前两幕？</strong></summary>

默认等待你确认。点击「确认接入」或「以此身份启航」继续。需要自动演出时，在设置中关闭「前两幕交互确认」。

</details>

<details>
<summary><strong>为什么另一台电脑没有我的设置或图片？</strong></summary>

偏好使用当前浏览器的本机存储。换电脑、换浏览器或清理站点数据后，需要重新设置。仓库保存插件代码，不保存个人设置。

</details>

<details>
<summary><strong>这是系统开机动画吗？有音乐吗？</strong></summary>

这是 DSH 页面在 Client 插件挂载后显示的开场，不替换 Windows 开机画面或 DSH 原生预加载首屏。当前版本全程静音，没有内置音乐、配音和循环视频。

</details>

## 本地背景与换图

开场默认使用内置原创插画。开启「使用本地创意工坊背景」后，优先读取本机素材（默认指向 Wallpaper Engine 订阅目录），仅本机可见、不上传。

换用自己的图片：编辑插件目录下的 `media.local.json`（已被 `.gitignore` 排除）：

```json
{
  "mediaPath": "D:\\你的图片目录\\photo.jpg"
}
```

支持 `gif / png / jpg / jpeg / webp / mp4 / webm`。改完后在插件页关闭再开启 dsh-xlnv，或重启 DSH。文件缺失时自动回退内置插画。详见 [使用教程](docs/USAGE.md)。

## 更新与停用

更新前先关闭开场或设置面板。在仓库目录运行 `git pull` 获取新版，再通过 DSH 插件管理重新加载本地插件。使用 ZIP 安装时，建议解压到新的目录后，通过插件管理器切换到新目录。

暂时不想自动播放，可以选择 **仅手动重播**。要停用整个插件，在 DSH **插件** 页面关闭 dsh-xlnv 即可。

## 仓库结构

| 文件 | 用途 |
| --- | --- |
| [client.js](client.js) | 开场动画、个性设置与聊天横幅 |
| [index.js](index.js) | Host 插件入口 |
| [package.json](package.json) | 插件清单与版本要求 |
| [cordis.patch.yml](cordis.patch.yml) | DSH bundle 注册 |
| [index.json](index.json) | 自定义插件市场索引 |
| [使用教程](docs/USAGE.md) | 安装、配置、播放与故障排查 |
| [插件详情](docs/DETAIL.md) | 插件管理器中的说明 |
| [Skill](skills/yg-startup-animation/SKILL.md) | 供 Agent 参考的使用和验证指南 |

附带 Skill 是操作指导，安装 Skill 本身不会自动安装动画插件。

## 参考与致谢

功能组织参考 [LeeRolling/dsh-boot-suite](https://github.com/LeeRolling/dsh-boot-suite)。dsh-xlnv 使用独立实现的视觉、文案和交互，未打包参考仓库的音频、图片或视频素材。

---

<p align="center">保持好奇，下一行写下你的构想。</p>
