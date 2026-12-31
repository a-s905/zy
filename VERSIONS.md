# 版本备份与下载

每个已发布版本都有 Git 标签、GitHub Release（含源码 ZIP 下载）与提交记录，可任意下载或回档。

| 版本 | 标签 | 提交 | 主要内容 | 下载 |
| --- | --- | --- | --- | --- |
| 1.1.1 | `v1.1.1` | `5375e3c` | 更名 dsh-xlnv；三幕静音开场与基础设置 | [Release](https://github.com/a-s905/zy/releases/tag/v1.1.1) · [ZIP](https://codeload.github.com/a-s905/zy/zip/refs/tags/v1.1.1) |
| 1.2.0 | `v1.2.0` | `c85b138` | 六幕开场、双模板、昵称/时长、聊天横幅 | [Release](https://github.com/a-s905/zy/releases/tag/v1.2.0) · [ZIP](https://codeload.github.com/a-s905/zy/zip/refs/tags/v1.2.0) |
| 1.2.1 | `v1.2.1` | `1596b33` | 单次确认登录、首次昵称、星灵/肥鱼场景、本机素材路由与换图入口 | [Release](https://github.com/a-s905/zy/releases/tag/v1.2.1) · [ZIP](https://codeload.github.com/a-s905/zy/zip/refs/tags/v1.2.1) |
| 1.3.0 | `v1.3.0` | `252bd81` | 白龙女背景成为包内自带默认背景；署名文档 | [Release](https://github.com/a-s905/zy/releases/tag/v1.3.0) · [ZIP](https://codeload.github.com/a-s905/zy/zip/refs/tags/v1.3.0) |
| 1.3.1 | `v1.3.1` | `b601d99` | 修复极光误显示肥鱼；恢复默认设置按钮 | [Release](https://github.com/a-s905/zy/releases/tag/v1.3.1) · [ZIP](https://codeload.github.com/a-s905/zy/zip/refs/tags/v1.3.1) |
| 1.4.0 | `v1.4.0` | `a338080` | 幕间扫光转场与文案入场 | [Release](https://github.com/a-s905/zy/releases/tag/v1.4.0) · [ZIP](https://codeload.github.com/a-s905/zy/zip/refs/tags/v1.4.0) |
| 1.5.0 | `v1.5.0` | `3f3345c` | 六种轮换转场、幕号印章、每幕色调呼吸 | [Release](https://github.com/a-s905/zy/releases/tag/v1.5.0) · [ZIP](https://codeload.github.com/a-s905/zy/zip/refs/tags/v1.5.0) |
| 1.6.0 | `v1.6.0` | `bcb5f16` | 环境特效包：极光流、粒子、流星、视差、流光、颗粒、玻璃面板 | [Release](https://github.com/a-s905/zy/releases/tag/v1.6.0) · [ZIP](https://codeload.github.com/a-s905/zy/zip/refs/tags/v1.6.0) |
| 1.6.1 | `v1.6.1` | 见标签 | 修复视差 effect 先于 state 声明导致的开场渲染崩溃 | [Release](https://github.com/a-s905/zy/releases/tag/v1.6.1) · [ZIP](https://codeload.github.com/a-s905/zy/zip/refs/tags/v1.6.1) |
| 1.6.2 | `v1.6.2` | 见标签 | 非文字视觉精修：入口胶囊、面板分区、聚焦光环、模板卡悬浮、进度辉光、星徽图标与横幅 | [Release](https://github.com/a-s905/zy/releases/tag/v1.6.2) · [ZIP](https://codeload.github.com/a-s905/zy/zip/refs/tags/v1.6.2) |
| 1.7.0 | `v1.7.0` | 见标签 | 删除全部动感特效：转场、粒子、流星、视差、流光、推近、漂浮等，回到静态呈现 | [Release](https://github.com/a-s905/zy/releases/tag/v1.7.0) · [ZIP](https://codeload.github.com/a-s905/zy/zip/refs/tags/v1.7.0) |
| 1.8.0 | `v1.8.0` | 见标签 | 开场改为参考视频版型：浅青绿鱼群水下背景 + 居中深色卡片布局 | [Release](https://github.com/a-s905/zy/releases/tag/v1.8.0) · [ZIP](https://codeload.github.com/a-s905/zy/zip/refs/tags/v1.8.0) |
| 1.8.1 | `v1.8.1` | 见标签 | 移除自绘水下背景板，改半透明遮罩露出本机壁纸；只保留居中开机卡片 | [Release](https://github.com/a-s905/zy/releases/tag/v1.8.1) · [ZIP](https://codeload.github.com/a-s905/zy/zip/refs/tags/v1.8.1) |
| 1.8.2 | `v1.8.2` | 见标签 | 卡片改随屏幕自适应近全屏（96vw / 92vh 取小），文案与按钮字号放大 | [Release](https://github.com/a-s905/zy/releases/tag/v1.8.2) · [ZIP](https://codeload.github.com/a-s905/zy/zip/refs/tags/v1.8.2) |
| 1.9.0 | `v1.9.0` | 见标签 | 开场改全屏：场景图铺满整窗，无边距无圆角；文案左下、跳过右下、进度底边 | [Release](https://github.com/a-s905/zy/releases/tag/v1.9.0) · [ZIP](https://codeload.github.com/a-s905/zy/zip/refs/tags/v1.9.0) |

全部 Release 见 <https://github.com/a-s905/zy/releases>。

## 回档方式

### Git 安装（推荐）

```powershell
cd 你的仓库目录
git fetch --tags
git checkout v1.3.0   # 换成想要的版本
```

然后在 DSH 插件页把 dsh-xlnv 关闭再开启（或重启 DSH）。想回到最新：`git checkout main`。

仓库内也提供一键脚本：

```powershell
.\switch-version.ps1 -Version 1.3.0
.\switch-version.ps1 -List      # 查看所有可用版本
```

### ZIP 安装

下载上表对应版本的 ZIP，解压到**新目录**，在 DSH 插件页重新以本地目录安装该目录；旧目录保留即为备份。

## 偏好说明

- 浏览器偏好（昵称、欢迎语、场景、频率、横幅图）保存在浏览器本地，不随版本回档改变。
- 旧版本不认识的新偏好字段会被忽略，不会报错；回档后再升级，偏好仍在。
- 1.3.0 起白龙女背景随包自带；1.2.1 及更早版本在没有本机素材时回退内置插画。
