window.__ModuleLoader__.load({
  id: '@local/yg-dsh-plugin',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const key = 'yg-startup-preferences-v1';
    const defaults = { frequency: 'daily', message: '', palette: 'violet', template: 'terminal', nickname: 'YG', duration: '12', interactive: true, bannerEnabled: false, bannerText: '', bannerImage: '', bannerBlur: 0, bannerShade: 35 };
    // Pure presentation records. Templates never contain executable code.
    const templates = Object.freeze({ terminal: { className: 'yg-terminal', glyph: '⌘' }, aurora: { className: 'yg-aurora', glyph: '✧' } });
    const dicts = {
      zh: {
        title: 'dsh-xlnv', launcher: 'dsh-xlnv · 个性设置', preferences: '个性开场与聊天横幅', settingsIntro: '六幕原创静音演出，给下一次构想一个开场。', close: '关闭', replay: '重播开场',
        interactive: '前两幕交互确认', interactiveNote: '开启时等待确认。关闭后前两幕各停留 1.2 秒，随后自动继续，适合无人值守。',
        introSection: '开场动画', bannerSection: '聊天横幅', template: '演出模板', terminal: '星舰终端', aurora: '极光航线', terminalNote: '细密网格、终端卡片与轨道扫描。', auroraNote: '流光、星轨与柔和的空间层次。', nickname: '身份昵称', nicknameHint: '用于第二幕身份确认，最多 24 个字符。', message: '欢迎语', welcome: '欢迎回来', messagePlaceholder: '留空时显示默认问候', duration: '自动演出时长', duration8: '轻快 · 8 秒', duration12: '舒展 · 12 秒', duration20: '沉浸 · 20 秒', durationNote: '时长仅计算后四幕。随时按 Esc 跳过。', frequency: '播放频率', daily: '每天一次', always: '每次打开页面', manual: '仅手动重播', palette: '艺术光谱', violet: '星云紫', mint: '冰川青', amber: '日冕金', saved: '偏好自动保存在当前浏览器，不跨设备同步。', error: '浏览器存储暂不可用，本次页面内仍然生效。', motion: '跟随系统减少动态效果设置，保留静态画面和自动转场。', skip: '跳过', esc: 'Esc', enter: '进入工作区', continue: '确认接入', confirmIdentity: '以此身份启航', change: '调整设置', brand: '个人工作空间', silent: '原创 · 静音', chapter: '幕', waiting: '等待你的确认', automatic: '自动演出', progress: '演出进度', progressNote: '仅表示动画播放进度，不代表系统加载状态。', scene0: '信号，已抵达', scene1: '确认你的航行身份', scene2: '让灵感进入轨道', scene3: '将可能，连接成形', scene4: '新的视野，正在展开', scene5: '工作空间，为你就绪', detail0: '一束新的想法，等待与你建立连接。', detail1: '每一次出发，都从自己的名字开始。', detail2: '为下一次探索，留下一片空白。', detail3: '把零散的念头，编织成清晰的方向。', detail4: '保持好奇，故事由你继续。', detail5: '下一行，写下你的构想。', log0: '接收想法的频率', log1: '识别此刻的你', log2: '展开灵感坐标', log3: '连接创意星图', log4: '点亮前行视野', log5: '开启个人工作空间', tag0: '信号入口', tag1: '身份确认', tag2: '灵感轨道', tag3: '创意连接', tag4: '视野展开', tag5: '即刻出发', ready: '已呈现', active: '呈现中', pending: '待呈现', identity: '航行者', settingsLabel: '个性开场与聊天横幅设置',
        bannerEnabled: '显示聊天横幅', bannerNote: '位于输入框上方的独立区域，默认关闭。不会改变聊天背景或其他壁纸插件。', bannerText: '横幅文字', bannerDefault: '留一片空间，给下一个好想法。', bannerImage: '导入横幅图像', bannerImageHint: 'PNG、JPEG、WebP 或 GIF，最大 2 MB。图像保存在当前浏览器。', bannerBlur: '图像模糊', bannerShade: '图像遮罩', imageRemove: '移除图像', imageReady: '图像已导入', imageLoading: '正在读取图像…', imageTypeError: '请选择 PNG、JPEG、WebP 或 GIF 图像。', imageSizeError: '图像超过 2 MB，请选择较小的文件。', imageReadError: '图像读取失败，请重新选择。', imageQuotaError: '浏览器存储空间不足，图像仅在当前页面生效。', bannerEdit: '调整聊天横幅', unitPx: '像素', imageEmpty: '当前使用内置极光画面',
      },
      en: {
        interactive: 'Confirm the first two scenes', interactiveNote: 'When enabled, the first two scenes wait for confirmation. Turn off to advance each after 1.2 seconds for unattended playback.',
        title: 'dsh-xlnv', launcher: 'dsh-xlnv · Personalize', preferences: 'Intro and chat banner', settingsIntro: 'Six original, silent scenes for your next idea.', close: 'Close', replay: 'Replay intro', introSection: 'Intro animation', bannerSection: 'Chat banner', template: 'Scene template', terminal: 'Starship terminal', aurora: 'Aurora passage', terminalNote: 'Precision grids, console cards and orbital scans.', auroraNote: 'Soft light, star trails and atmospheric depth.', nickname: 'Display name', nicknameHint: 'Used in the identity scene. Up to 24 characters.', message: 'Welcome message', welcome: 'Welcome back', messagePlaceholder: 'Leave empty for the default greeting', duration: 'Automatic sequence duration', duration8: 'Quick · 8 seconds', duration12: 'Balanced · 12 seconds', duration20: 'Immersive · 20 seconds', durationNote: 'Applies to the last four scenes. Press Esc to skip any time.', frequency: 'Playback frequency', daily: 'Once a day', always: 'Every page load', manual: 'Manual replay only', palette: 'Art palette', violet: 'Nebula violet', mint: 'Glacier mint', amber: 'Solar amber', saved: 'Preferences save in this browser only and do not sync.', error: 'Browser storage is unavailable. Changes apply to this page only.', motion: 'Respects reduced motion with static artwork and automatic scene changes.', skip: 'Skip', esc: 'Esc', enter: 'Enter workspace', continue: 'Confirm connection', confirmIdentity: 'Begin as this identity', change: 'Edit settings', brand: 'PERSONAL WORKSPACE', silent: 'ORIGINAL · SILENT', chapter: 'SCENE', waiting: 'Waiting for confirmation', automatic: 'Automatic sequence', progress: 'Presentation progress', progressNote: 'Animation playback only. This does not indicate system loading.', scene0: 'A signal has arrived', scene1: 'Confirm your explorer identity', scene2: 'Put inspiration into orbit', scene3: 'Connect the possibilities', scene4: 'A new perspective unfolds', scene5: 'Your workspace awaits', detail0: 'A new idea is ready to connect with you.', detail1: 'Every departure starts with your own name.', detail2: 'Leave a little space for your next discovery.', detail3: 'Weave scattered thoughts into a clear direction.', detail4: 'Stay curious. The next chapter is yours.', detail5: 'Let your next line become an idea.', log0: 'Receive a new frequency', log1: 'Recognize your identity', log2: 'Map inspiration coordinates', log3: 'Connect a creative constellation', log4: 'Illuminate the horizon', log5: 'Open your personal workspace', tag0: 'SIGNAL', tag1: 'IDENTITY', tag2: 'ORBIT', tag3: 'CONNECTION', tag4: 'HORIZON', tag5: 'DEPARTURE', ready: 'Presented', active: 'Presenting', pending: 'Upcoming', identity: 'EXPLORER', settingsLabel: 'Intro and chat banner settings',
        bannerEnabled: 'Show chat banner', bannerNote: 'A separate area above the input, off by default. Leaves chat backgrounds and other wallpaper plugins unchanged.', bannerText: 'Banner text', bannerDefault: 'A little space for your next good idea.', bannerImage: 'Import banner image', bannerImageHint: 'PNG, JPEG, WebP or GIF, up to 2 MB. Stored in this browser.', bannerBlur: 'Image blur', bannerShade: 'Image overlay', imageRemove: 'Remove image', imageReady: 'Image imported', imageLoading: 'Reading image…', imageTypeError: 'Choose a PNG, JPEG, WebP or GIF image.', imageSizeError: 'Image exceeds 2 MB. Choose a smaller file.', imageReadError: 'Image could not be read. Choose it again.', imageQuotaError: 'Browser storage is full. The image applies to this page only.', bannerEdit: 'Edit chat banner', unitPx: 'px', imageEmpty: 'Using the built-in aurora artwork',
      },
    };
    const css = `
      .yg-launch{border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;padding:5px 9px;cursor:pointer;border-radius:7px}.yg-launch:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
      .yg-modal,.yg-stage{position:fixed;inset:0;pointer-events:auto;color:var(--dsw-alias-label-primary);font:14px/1.5 system-ui,sans-serif;box-sizing:border-box}.yg-modal{z-index:300;background:var(--dsw-alias-bg-overlay);display:grid;place-items:center;padding:24px}.yg-panel{box-sizing:border-box;width:min(720px,100%);max-height:90dvh;overflow:auto;padding:28px;border:1px solid var(--dsw-alias-border-l2);border-radius:20px;background:var(--dsw-alias-bg-layer-1)}.yg-panel h2{font-size:24px;letter-spacing:-.03em;margin:0}.yg-panel h3{font-size:15px;margin:22px 0 10px}.yg-panel p{color:var(--dsw-alias-label-secondary);font-size:12px}.yg-settings-top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}.yg-kicker{color:var(--dsw-alias-brand-primary);font:10px ui-monospace,monospace;letter-spacing:.16em;margin-bottom:8px}.yg-settings-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 20px}.yg-field{display:grid;gap:7px;margin:14px 0;min-width:0}.yg-field>span,.yg-field legend{font-size:12px;font-weight:600}.yg-field small{color:var(--dsw-alias-label-secondary);font-size:11px;font-weight:400}.yg-field input:not([type=checkbox]):not([type=range]),.yg-field select,.yg-button{box-sizing:border-box;font:inherit;border:1px solid var(--dsw-alias-border-l2);border-radius:9px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);padding:10px 12px;width:100%;min-width:0}.yg-field input[type=range]{width:100%;accent-color:var(--dsw-alias-brand-primary)}.yg-fieldset{border:0;padding:0;margin:16px 0 8px}.yg-fieldset legend{font-size:12px;font-weight:600;margin-bottom:10px}.yg-template-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.yg-template{display:grid;text-align:left;gap:8px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);border-radius:12px;padding:12px;cursor:pointer;font:inherit}.yg-template[aria-pressed=true]{border-color:var(--dsw-alias-brand-primary);box-shadow:inset 0 0 0 1px var(--dsw-alias-brand-primary)}.yg-template small{color:var(--dsw-alias-label-secondary);font-size:11px}.yg-template strong{font-size:13px}.yg-swatch-art{height:64px;overflow:hidden;position:relative;border-radius:7px;background:repeating-linear-gradient(0deg,transparent 0 11px,#69caff14 12px 13px),linear-gradient(120deg,#25365f,#09121f);display:grid;place-items:center;color:#99dfff;font:24px ui-monospace,monospace}.yg-swatch-aurora{background:radial-gradient(ellipse at 30% 90%,#6376eaba,transparent 70%),radial-gradient(ellipse at 80% 10%,#3cccbf85,transparent 65%),#0a1024}.yg-actions{display:flex;justify-content:flex-end;gap:10px;margin-top:22px;padding-top:18px;border-top:1px solid var(--dsw-alias-border-l1)}.yg-button{cursor:pointer;width:auto}.yg-button-primary{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary)}.yg-icon-close{border:0;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);border-radius:8px;width:32px;height:32px;font-size:20px;cursor:pointer;flex-shrink:0}.yg-divider{border:0;border-top:1px solid var(--dsw-alias-border-l1);margin:20px 0}.yg-switch-row{display:flex;align-items:center;justify-content:space-between;gap:16px;font-size:13px}.yg-switch-row input{width:18px;height:18px;accent-color:var(--dsw-alias-brand-primary)}.yg-inline{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.yg-panel :focus-visible,.yg-launch:focus-visible,.yg-stage :focus-visible,.yg-banner :focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:4px}.yg-error{color:var(--dsw-alias-state-error-primary)!important}
      .yg-stage{z-index:301;display:flex;flex-direction:column;background:var(--dsw-alias-bg-base);overflow:auto;isolation:isolate}.yg-art{position:absolute;inset:0;overflow:hidden;z-index:-1;background:#060b14;--yg-a:#8f8aff;--yg-b:#76d3ff;pointer-events:none}.yg-mint .yg-art{--yg-a:#54d5ad;--yg-b:#80dfff}.yg-amber .yg-art{--yg-a:#ffbd72;--yg-b:#f6dd9c}.yg-art::before{content:'';position:absolute;inset:-35%;background:radial-gradient(ellipse at 35% 45%,color-mix(in srgb,var(--yg-a) 18%,transparent),transparent 43%),radial-gradient(ellipse at 67% 55%,color-mix(in srgb,var(--yg-b) 12%,transparent),transparent 42%);animation:yg-drift 12s ease-in-out infinite alternate}.yg-grid{position:absolute;inset:0;background-image:linear-gradient(#b2d4ff09 1px,transparent 1px),linear-gradient(90deg,#b2d4ff09 1px,transparent 1px);background-size:54px 54px;mask-image:radial-gradient(ellipse,#000,transparent 80%)}.yg-aurora .yg-art::before{background:conic-gradient(from 140deg at 60% 50%,transparent 0deg,color-mix(in srgb,var(--yg-a) 40%,transparent) 60deg,transparent 110deg,color-mix(in srgb,var(--yg-b) 30%,transparent) 170deg,transparent 250deg);filter:blur(55px)}.yg-aurora .yg-grid{opacity:.25}.yg-horizon{position:absolute;width:120vw;height:50vw;left:-10vw;top:70%;border:1px solid color-mix(in srgb,var(--yg-b) 25%,transparent);border-radius:50%;box-shadow:0 -12px 70px color-mix(in srgb,var(--yg-a) 15%,transparent)}
      .yg-stage-header{display:flex;justify-content:space-between;gap:16px;align-items:center;padding:max(24px,env(safe-area-inset-top)) max(28px,env(safe-area-inset-right)) 12px;flex-shrink:0}.yg-brand{font:11px ui-monospace,monospace;letter-spacing:.17em;color:#bbcae2}.yg-brand strong{color:#f0f6ff;letter-spacing:.04em;font-size:13px}.yg-stage-meta{display:flex;align-items:center;gap:16px}.yg-silent{font:10px ui-monospace,monospace;color:#98acc8;letter-spacing:.1em}.yg-stage button{font:12px system-ui,sans-serif;cursor:pointer;border:1px solid var(--dsw-alias-border-l2);border-radius:9px;padding:9px 15px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}.yg-stage .yg-confirm{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary);padding:12px 24px;font-weight:600}.yg-stage kbd{font:10px ui-monospace,monospace;opacity:.65;margin-left:9px}.yg-main{width:min(1000px,calc(100% - 80px));margin:auto;display:grid;grid-template-columns:1.3fr 1fr;align-items:center;gap:64px;padding:26px 0;box-sizing:border-box}.yg-copy{min-width:0;animation:yg-in .6s ease both}.yg-eyebrow{font:11px ui-monospace,monospace;letter-spacing:.2em;color:#a7c8ff;display:flex;align-items:center;gap:12px;margin-bottom:24px}.yg-eyebrow::before{content:'';width:22px;height:1px;background:#a7c8ff}.yg-copy h1{font-size:clamp(28px,3.9vw,52px);line-height:1.25;font-weight:550;letter-spacing:-.04em;margin:0;color:#edf4ff;overflow-wrap:anywhere}.yg-copy p{color:#a5b7d1;font-size:14px;line-height:1.8;margin:18px 0 0;max-width:38em}.yg-identity{display:flex;align-items:center;gap:14px;margin:24px 0;padding:14px 16px;border-left:2px solid #94bcff;background:#a5c7ff09}.yg-avatar{width:42px;height:42px;border:1px solid #b4d2ff40;display:grid;place-items:center;border-radius:11px;font:18px ui-monospace,monospace;color:#e1edff;flex-shrink:0}.yg-identity small{font:9px ui-monospace,monospace;letter-spacing:.15em;color:#8da5c5}.yg-identity strong{display:block;font-size:18px;color:#e7f1ff;font-weight:500;overflow-wrap:anywhere}.yg-scene-actions{margin-top:28px;display:flex;gap:12px;flex-wrap:wrap}.yg-waiting{font:10px ui-monospace,monospace;color:#8fa6c4;letter-spacing:.05em;margin-top:16px;display:flex;align-items:center;gap:7px}.yg-waiting::before{content:'';width:5px;height:5px;background:#85bcff;border-radius:50%}
      .yg-console{border:1px solid #b4d2ff24;border-radius:15px;overflow:hidden;background:#0b1326b3;box-shadow:0 24px 100px #0003;animation:yg-in .8s ease both;min-width:0}.yg-console-bar{display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid #b4d2ff19;padding:13px 16px;font:9px ui-monospace,monospace;letter-spacing:.13em;color:#8ca8cc}.yg-lights{display:flex;gap:5px}.yg-lights i{width:5px;height:5px;background:#82a5d1;border-radius:50%;opacity:.4}.yg-console-body{padding:24px 20px}.yg-orbit{height:130px;position:relative;display:grid;place-items:center;margin-bottom:22px}.yg-orbit::before,.yg-orbit::after{content:'';position:absolute;width:130px;height:130px;border:1px solid #a4cdff25;border-radius:50%;transform:rotate(-25deg) scaleY(.6)}.yg-orbit::after{width:160px;height:160px;border-color:#a4cdff45;transform:rotate(35deg) scaleY(.65);animation:yg-orbit 18s linear infinite}.yg-core{width:67px;height:67px;border:1px solid #b6d6ff66;border-radius:18px;display:grid;place-items:center;font:30px ui-monospace,monospace;color:#c7e7ff;background:linear-gradient(140deg,#a4c5ff19,#abd9ff02);box-shadow:0 0 45px #719cff21}.yg-aurora .yg-core{border-radius:50%;box-shadow:0 0 55px #9caeff40}.yg-log{display:flex;align-items:center;gap:10px;font:10px/1.5 ui-monospace,monospace;color:#64809f;padding:7px 0}.yg-log[data-state=active]{color:#d3e7ff}.yg-log[data-state=ready]{color:#9ab5ce}.yg-log-index{font-size:9px;opacity:.7}.yg-log-label{flex:1}.yg-log-mark{font-size:9px;opacity:.7}.yg-aurora .yg-console{background:#0b132673;backdrop-filter:blur(10px)}.yg-footer{flex-shrink:0;width:min(1000px,calc(100% - 80px));margin:0 auto;padding:12px 0 max(26px,env(safe-area-inset-bottom));box-sizing:border-box}.yg-progress-head{display:flex;justify-content:space-between;gap:12px;font:10px ui-monospace,monospace;color:#a2b8d2;margin-bottom:10px}.yg-progress{height:3px;background:#b2d4ff1a;overflow:hidden;border-radius:2px}.yg-progress-fill{height:100%;background:linear-gradient(90deg,#8d9eff,#95dded);transition:width .1s linear}.yg-progress-bottom{display:flex;justify-content:space-between;gap:24px;margin-top:10px;font-size:10px;color:#7891b0}.yg-chapters{display:flex;gap:6px}.yg-chapters i{width:15px;height:2px;background:#738cad40}.yg-chapters i[data-on=true]{background:#b7d8ff}.yg-progress-note{margin:0;max-width:75%}
      .yg-banner{width:100%;box-sizing:border-box;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;overflow:hidden;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);display:flex;min-height:88px;margin:4px 0 10px}.yg-banner-art{position:relative;width:34%;min-width:90px;overflow:hidden;background:radial-gradient(ellipse at 20% 100%,#7660dfaa,transparent 75%),radial-gradient(ellipse at 90% 0%,#48cdbf88,transparent 75%),#0c1529;flex-shrink:0}.yg-banner-image{position:absolute;inset:-18px;background-size:cover;background-position:center}.yg-banner-shade{position:absolute;inset:0;background:#000;pointer-events:none}.yg-banner-art-symbol{position:absolute;inset:0;display:grid;place-items:center;color:#c9e5ff;font:32px ui-monospace,monospace}.yg-banner-copy{padding:14px 16px;min-width:0;display:flex;flex-direction:column;justify-content:center;flex:1}.yg-banner-copy small{color:var(--dsw-alias-label-secondary);font:9px ui-monospace,monospace;letter-spacing:.1em}.yg-banner-copy p{font:13px/1.6 system-ui,sans-serif;margin:5px 0 0;overflow-wrap:anywhere}.yg-banner-edit{align-self:flex-start;margin:8px;border:0;border-radius:6px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);padding:4px 7px;cursor:pointer;font-size:12px}.yg-banner-preview{margin-top:12px}.yg-banner-preview .yg-banner{margin-bottom:0}
      @keyframes yg-in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}@keyframes yg-drift{to{transform:translate(4%,2%) rotate(10deg)}}@keyframes yg-orbit{to{transform:rotate(395deg) scaleY(.65)}}
      @media(max-width:760px){.yg-main{gap:24px;width:calc(100% - 40px);grid-template-columns:1.2fr 1fr}.yg-stage-header{padding:20px}.yg-footer{width:calc(100% - 40px)}.yg-copy h1{font-size:30px}.yg-console-body{padding:18px 14px}.yg-silent{display:none}.yg-brand{font-size:9px}.yg-brand strong{font-size:11px}.yg-log-mark{display:none}.yg-stage-meta{gap:8px}}@media(max-width:560px){.yg-modal{padding:12px}.yg-panel{padding:22px 18px}.yg-settings-grid{grid-template-columns:1fr}.yg-template-grid{gap:8px}.yg-template{padding:10px}.yg-template small{line-height:1.5}.yg-main{display:flex;flex-direction:column;align-items:stretch;margin:auto;gap:20px;padding:16px 0}.yg-copy h1{font-size:30px}.yg-eyebrow{margin-bottom:14px}.yg-copy p{font-size:12px;margin-top:12px}.yg-console{display:none}.yg-brand>span{display:none}.yg-stage-header{padding:16px 20px}.yg-scene-actions{margin-top:22px}.yg-progress-note{max-width:100%}.yg-progress-bottom{gap:12px}.yg-chapters{display:none}.yg-identity{margin:18px 0}.yg-footer{padding-bottom:20px}.yg-actions{position:sticky;bottom:-22px;background:var(--dsw-alias-bg-layer-1);padding-bottom:12px}.yg-actions .yg-button{flex:1}.yg-swatch-art{height:56px}.yg-banner-art{width:25%;min-width:68px}.yg-banner-copy{padding:12px}.yg-banner-copy p{font-size:12px}}@media(max-height:620px) and (min-width:561px){.yg-main{padding:8px 0;gap:32px}.yg-console-body{padding:10px 16px}.yg-orbit{height:80px;margin-bottom:10px}.yg-orbit::before{width:90px;height:90px}.yg-orbit::after{width:110px;height:110px}.yg-core{width:50px;height:50px}.yg-log{padding:4px 0}.yg-copy h1{font-size:32px}.yg-identity{margin:14px 0;padding:10px}.yg-eyebrow{margin-bottom:14px}.yg-scene-actions{margin-top:16px}.yg-stage-header{padding-top:16px}.yg-footer{padding-bottom:16px}}@media(prefers-reduced-motion:reduce){.yg-stage *,.yg-stage *::before,.yg-stage *::after{animation:none!important;transition:none!important}.yg-art::before{animation:none!important}}
    `;
    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register('ygStartup', 'zh', dicts.zh));
        ctx.effect(() => ctx.locale.register('ygStartup', 'en', dicts.en));
        const t = ctx.locale.bind('ygStartup');
        const validImage = value => typeof value === 'string' && value.length <= 2900000 && /^data:image\/(png|jpeg|webp|gif);base64,[a-z0-9+/=\r\n]+$/i.test(value);
        const clamp = (value, min, max) => Math.min(max, Math.max(min, Number(value) || 0));
        let prefs = { ...defaults };
        let storageError = false;
        try {
          const raw = JSON.parse(localStorage.getItem(key) || '{}');
          if (raw && typeof raw === 'object') {
            const allowed = { frequency: ['daily', 'always', 'manual'], palette: ['violet', 'mint', 'amber'], template: Object.keys(templates), duration: ['8', '12', '20'] };
            for (const name of Object.keys(allowed)) if (allowed[name].includes(String(raw[name]))) prefs[name] = String(raw[name]);
            for (const [name, length] of [['message', 48], ['nickname', 24], ['bannerText', 120]]) if (typeof raw[name] === 'string') prefs[name] = raw[name].slice(0, length);
            prefs.bannerEnabled = raw.bannerEnabled === true;
            prefs.interactive = raw.interactive !== false;
            if (validImage(raw.bannerImage)) prefs.bannerImage = raw.bannerImage;
            prefs.bannerBlur = clamp(raw.bannerBlur, 0, 20);
            if (raw.bannerShade !== undefined) prefs.bannerShade = clamp(raw.bannerShade, 0, 85);
          }
        } catch { storageError = true; }
        const listeners = new Set();
        let view = 'closed';
        let run = 0;
        let snapshot = { view, prefs, storageError, run };
        const emit = () => { snapshot = { view, prefs, storageError, run }; listeners.forEach(fn => fn()); };
        const subscribe = fn => { listeners.add(fn); return () => listeners.delete(fn); };
        const setView = next => { if (next === 'intro') run += 1; view = next; emit(); };
        const save = delta => {
          prefs = { ...prefs, ...delta };
          try { localStorage.setItem(key, JSON.stringify(prefs)); storageError = false; } catch { storageError = true; }
          emit();
          return !storageError;
        };
        let autoConsidered = false;
        function useState() {
          React.useSyncExternalStore(fn => ctx.locale.subscribe(fn), () => ctx.locale.getSnapshot());
          return React.useSyncExternalStore(subscribe, () => snapshot);
        }
        function Launcher() {
          useState();
          return h('button', { className: 'yg-launch', onClick: () => setView('settings'), title: t('settingsLabel'), 'aria-label': t('settingsLabel'), 'data-yg-settings': 'intro' }, t('launcher'));
        }
        function BannerView({ preferences, preview = false }) {
          return h('section', { className: 'yg-banner', 'aria-label': t('bannerSection') },
            h('div', { className: 'yg-banner-art', 'aria-hidden': true }, preferences.bannerImage ? h('div', { className: 'yg-banner-image', style: { backgroundImage: 'url("' + preferences.bannerImage + '")', filter: 'blur(' + preferences.bannerBlur + 'px)' } }) : h('span', { className: 'yg-banner-art-symbol' }, '✧'), h('div', { className: 'yg-banner-shade', style: { opacity: preferences.bannerShade / 100 } })),
            h('div', { className: 'yg-banner-copy' }, h('small', null, t('title')), h('p', null, preferences.bannerText.trim() || t('bannerDefault'))), !preview && h('button', { className: 'yg-banner-edit', title: t('bannerEdit'), 'aria-label': t('bannerEdit'), onClick: () => setView('settings') }, '⚙'));
        }
        function ChatBanner() {
          const state = useState();
          return state.prefs.bannerEnabled ? h(React.Fragment, null, h('style', null, css), h(BannerView, { preferences: state.prefs })) : null;
        }
        function Surface() {
          const state = useState();
          const ref = React.useRef(null);
          const primary = React.useRef(null);
          const reader = React.useRef(null);
          const decoder = React.useRef(null);
          const importGeneration = React.useRef(0);
          const [phase, setPhase] = React.useState(0);
          const [elapsed, setElapsed] = React.useState(0);
          const [imageStatus, setImageStatus] = React.useState('');
          const autoDuration = Number(state.prefs.duration) * 1000;
          const cancelImport = () => {
            importGeneration.current += 1;
            if (reader.current?.readyState === 1) reader.current.abort();
            reader.current = null;
            if (decoder.current) { decoder.current.onload = null; decoder.current.onerror = null; decoder.current.src = ''; decoder.current = null; }
          };
          React.useEffect(() => {
            if (state.view !== 'settings') return;
            setImageStatus('');
            return cancelImport;
          }, [state.view]);
          React.useEffect(() => {
            if (autoConsidered) return;
            autoConsidered = true;
            const date = new Date();
            const today = [date.getFullYear(), date.getMonth() + 1, date.getDate()].join('-');
            const legacyToday = date.toLocaleDateString('en-CA');
            let last = '';
            try { last = localStorage.getItem(key + '-last'); } catch { storageError = true; }
            if (prefs.frequency === 'always' || (prefs.frequency === 'daily' && last !== today && last !== legacyToday)) {
              try { localStorage.setItem(key + '-last', today); } catch { storageError = true; }
              setView('intro');
            }
          }, []);
          React.useLayoutEffect(() => {
            if (state.view === 'intro') { setPhase(0); setElapsed(0); }
          }, [state.view, state.run]);
          const automatic = phase >= 2;
          const waiting = phase < 2 && state.prefs.interactive;
          React.useEffect(() => {
            if (state.view !== 'intro' || phase >= 2 || state.prefs.interactive) return;
            const timer = setTimeout(() => setPhase(current => Math.min(2, current + 1)), 1200);
            return () => clearTimeout(timer);
          }, [state.view, state.run, phase, state.prefs.interactive]);
          React.useEffect(() => {
            if (state.view !== 'intro' || !automatic) return;
            const start = performance.now();
            const timer = setInterval(() => { const next = Math.min(autoDuration, performance.now() - start); setElapsed(next); setPhase(Math.min(5, 2 + Math.floor(next / (autoDuration / 4)))); }, 80);
            const end = setTimeout(() => { setElapsed(autoDuration); setView('closed'); }, autoDuration + 100);
            return () => { clearInterval(timer); clearTimeout(end); };
          }, [state.view, state.run, automatic, autoDuration]);
          React.useEffect(() => {
            if (state.view === 'closed') return;
            // This effect spans settings <-> intro so the original external opener survives.
            const previous = document.activeElement;
            const controls = () => Array.from(ref.current?.querySelectorAll('button:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex="0"]') || []);
            (primary.current || controls()[0] || ref.current)?.focus();
            const handleKey = event => {
              if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); setView('closed'); return; }
              if (event.key === 'Tab') {
                const items = controls(); const first = items[0]; const last = items[items.length - 1];
                if (!items.length) { event.preventDefault(); ref.current?.focus(); return; }
                if (!ref.current?.contains(document.activeElement) || (event.shiftKey && document.activeElement === first)) { event.preventDefault(); (event.shiftKey ? last : first)?.focus(); }
                else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
              }
            };
            document.addEventListener('keydown', handleKey, true);
            return () => { document.removeEventListener('keydown', handleKey, true); if (previous?.isConnected && typeof previous.focus === 'function') previous.focus(); };
          }, [state.view !== 'closed']);
          React.useEffect(() => {
            if (state.view !== 'closed') (primary.current || ref.current?.querySelector('button,input,select') || ref.current)?.focus();
          }, [state.view, state.run]);
          React.useEffect(() => { if (state.view === 'intro' && phase < 2) primary.current?.focus(); }, [state.view, state.run, phase]);
          const importImage = event => {
            const input = event.target;
            const file = input.files?.[0];
            input.value = '';
            if (!file) return;
            cancelImport();
            if (!['image/png', 'image/jpeg', 'image/webp', 'image/gif'].includes(file.type)) { setImageStatus('imageTypeError'); return; }
            if (file.size > 2 * 1024 * 1024) { setImageStatus('imageSizeError'); return; }
            const generation = importGeneration.current;
            const nextReader = new FileReader();
            reader.current = nextReader;
            setImageStatus('imageLoading');
            nextReader.onload = () => {
              if (reader.current !== nextReader || generation !== importGeneration.current) return;
              const result = nextReader.result;
              if (!validImage(result)) { setImageStatus('imageReadError'); return; }
              const image = new Image();
              decoder.current = image;
              image.onload = () => {
                if (decoder.current !== image || generation !== importGeneration.current) return;
                decoder.current = null;
                image.onload = null; image.onerror = null;
                if (!image.naturalWidth || !image.naturalHeight) { setImageStatus('imageReadError'); return; }
                setImageStatus(save({ bannerImage: result }) ? 'imageReady' : 'imageQuotaError');
              };
              image.onerror = () => {
                if (decoder.current !== image || generation !== importGeneration.current) return;
                decoder.current = null; image.onload = null; image.onerror = null;
                setImageStatus('imageReadError');
              };
              image.src = result;
            };
            nextReader.onerror = () => { if (reader.current === nextReader && generation === importGeneration.current) setImageStatus('imageReadError'); };
            nextReader.readAsDataURL(file);
          };
          if (state.view === 'closed') return h('style', null, css);
          const field = (label, control, hint) => h('label', { className: 'yg-field' }, h('span', null, t(label)), control, hint && h('small', null, t(hint)));
          const select = (name, values) => h('select', { value: state.prefs[name], onChange: e => save({ [name]: e.target.value }) }, ...values.map(value => h('option', { key: value, value }, t(name === 'duration' ? 'duration' + value : value))));
          const range = (name, max, unit) => field(name, h(React.Fragment, null, h('input', { type: 'range', min: 0, max, step: 1, value: state.prefs[name], 'aria-label': t(name), 'aria-valuetext': state.prefs[name] + ' ' + unit, onChange: e => save({ [name]: Number(e.target.value) }) }), h('small', null, state.prefs[name] + ' ' + unit)));
          if (state.view === 'settings') return h('div', { className: 'yg-modal', ref, role: 'dialog', tabIndex: -1, 'aria-modal': true, 'aria-labelledby': 'yg-settings-title', 'data-yg-settings-panel': 'personalization', onClick: e => { if (e.target === e.currentTarget) setView('closed'); } }, h('style', null, css), h('section', { className: 'yg-panel' },
            h('div', { className: 'yg-settings-top' }, h('div', null, h('div', { className: 'yg-kicker' }, t('title')), h('h2', { id: 'yg-settings-title' }, t('preferences'))), h('button', { className: 'yg-icon-close', onClick: () => setView('closed'), 'aria-label': t('close') }, '×')), h('p', null, t('settingsIntro')),
            h('h3', { id: 'yg-intro-section' }, t('introSection')), h('fieldset', { className: 'yg-fieldset' }, h('legend', null, t('template')), h('div', { className: 'yg-template-grid' }, ...Object.keys(templates).map(name => h('button', { key: name, type: 'button', className: 'yg-template', 'aria-pressed': state.prefs.template === name, onClick: () => save({ template: name }) }, h('div', { className: 'yg-swatch-art' + (name === 'aurora' ? ' yg-swatch-aurora' : ''), 'aria-hidden': true }, templates[name].glyph), h('strong', null, t(name)), h('small', null, t(name + 'Note')))))),
            h('div', { className: 'yg-settings-grid' }, field('nickname', h('input', { value: state.prefs.nickname, maxLength: 24, placeholder: defaults.nickname, onChange: e => save({ nickname: e.target.value }) }), 'nicknameHint'), field('message', h('input', { value: state.prefs.message, maxLength: 48, placeholder: t('messagePlaceholder'), onChange: e => save({ message: e.target.value }) })), field('duration', select('duration', ['8', '12', '20'])), field('frequency', select('frequency', ['daily', 'always', 'manual'])), field('palette', select('palette', ['violet', 'mint', 'amber']))), h('p', null, t('durationNote')), h('label', { className: 'yg-switch-row' }, h('span', null, t('interactive')), h('input', { type: 'checkbox', role: 'switch', checked: state.prefs.interactive, 'aria-checked': state.prefs.interactive, onChange: e => save({ interactive: e.target.checked }) })), h('p', null, t('interactiveNote')), h('p', null, t('motion')), h('hr', { className: 'yg-divider' }),
            h('h3', { id: 'yg-banner-section' }, t('bannerSection')), h('label', { className: 'yg-switch-row' }, h('span', null, t('bannerEnabled')), h('input', { type: 'checkbox', role: 'switch', checked: state.prefs.bannerEnabled, 'aria-checked': state.prefs.bannerEnabled, onChange: e => save({ bannerEnabled: e.target.checked }) })), h('p', null, t('bannerNote')),
            field('bannerText', h('input', { value: state.prefs.bannerText, maxLength: 120, placeholder: t('bannerDefault'), onChange: e => save({ bannerText: e.target.value }) })), field('bannerImage', h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp,image/gif', onChange: importImage }), 'bannerImageHint'), h('div', { className: 'yg-inline' }, h('p', { role: 'status', className: /Error$/.test(imageStatus) ? 'yg-error' : undefined }, t(imageStatus || (state.prefs.bannerImage ? 'imageReady' : 'imageEmpty'))), state.prefs.bannerImage && h('button', { className: 'yg-button', onClick: () => { cancelImport(); save({ bannerImage: '' }); setImageStatus(''); } }, t('imageRemove'))),
            h('div', { className: 'yg-settings-grid' }, range('bannerBlur', 20, t('unitPx')), range('bannerShade', 85, '%')), h('div', { className: 'yg-banner-preview' }, h(BannerView, { preferences: state.prefs, preview: true })), h('hr', { className: 'yg-divider' }), h('p', { role: 'status', className: state.storageError ? 'yg-error' : undefined }, t(state.storageError ? 'error' : 'saved')), h('div', { className: 'yg-actions' }, h('button', { className: 'yg-button', onClick: () => setView('closed') }, t('close')), h('button', { className: 'yg-button yg-button-primary', onClick: () => setView('intro') }, t('replay')))));
          const template = templates[state.prefs.template] || templates.terminal;
          const nickname = state.prefs.nickname.trim() || defaults.nickname;
          const greeting = state.prefs.message.trim() || t('welcome') + ', ' + nickname;
          const progress = Math.min(100, (phase < 2 ? phase : 2 + elapsed / autoDuration * 4) / 6 * 100);
          return h('div', { className: 'yg-stage ' + template.className + ' yg-' + state.prefs.palette, ref, tabIndex: -1, role: 'dialog', 'aria-modal': true, 'aria-labelledby': 'yg-scene-title', 'aria-describedby': 'yg-progress-note' }, h('style', null, css), h('div', { className: 'yg-art', 'aria-hidden': true }, h('div', { className: 'yg-grid' }), h('div', { className: 'yg-horizon' })),
            h('header', { className: 'yg-stage-header' }, h('div', { className: 'yg-brand' }, h('strong', null, t('title')), h('span', null, ' / ' + t('brand'))), h('div', { className: 'yg-stage-meta' }, h('span', { className: 'yg-silent' }, t('silent')), h('button', { onClick: () => setView('closed'), 'aria-label': t('skip') + ' ' + t('esc') }, t('skip'), h('kbd', null, t('esc'))))),
            h('main', { className: 'yg-main' }, h('section', { className: 'yg-copy' }, h('div', { className: 'yg-eyebrow' }, String(phase + 1).padStart(2, '0') + ' / 06 · ' + t('tag' + phase)), h('h1', { id: 'yg-scene-title', 'aria-live': 'polite', 'aria-atomic': true }, phase === 5 ? greeting : t('scene' + phase)), h('p', null, t('detail' + phase)), phase === 1 && h('div', { className: 'yg-identity' }, h('div', { className: 'yg-avatar', 'aria-hidden': true }, Array.from(nickname).slice(0, 2).join('')), h('div', null, h('small', null, t('identity')), h('strong', null, nickname))), h('div', { className: 'yg-scene-actions' }, phase < 2 ? h('button', { className: 'yg-confirm', ref: primary, onClick: () => { setElapsed(0); setPhase(current => Math.min(2, current + 1)); } }, t(phase === 0 ? 'continue' : 'confirmIdentity')) : h('button', { onClick: () => setView('closed') }, t('enter')), phase === 1 && h('button', { onClick: () => setView('settings') }, t('change'))), h('div', { className: 'yg-waiting' }, t(waiting ? 'waiting' : 'automatic'))),
              h('aside', { className: 'yg-console', 'aria-hidden': true }, h('div', { className: 'yg-console-bar' }, h('span', { className: 'yg-lights' }, h('i'), h('i'), h('i')), h('span', null, t('silent'))), h('div', { className: 'yg-console-body' }, h('div', { className: 'yg-orbit' }, h('div', { className: 'yg-core' }, template.glyph)), ...Array.from({ length: 6 }, (_, index) => h('div', { className: 'yg-log', key: index, 'data-state': index < phase ? 'ready' : index === phase ? 'active' : 'pending' }, h('span', { className: 'yg-log-index' }, String(index + 1).padStart(2, '0')), h('span', { className: 'yg-log-label' }, t('log' + index)), h('span', { className: 'yg-log-mark' }, t(index < phase ? 'ready' : index === phase ? 'active' : 'pending'))))))),
            h('footer', { className: 'yg-footer' }, h('div', { className: 'yg-progress-head' }, h('span', null, t('progress')), h('span', null, t('chapter') + ' ' + (phase + 1) + ' / 6 · ' + Math.round(progress) + '%')), h('div', { className: 'yg-progress', role: 'progressbar', 'aria-label': t('progress'), 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(progress), 'aria-valuetext': t(waiting ? 'waiting' : 'automatic') + ' ' + Math.round(progress) + '%' }, h('div', { className: 'yg-progress-fill', style: { width: progress + '%' } })), h('div', { className: 'yg-progress-bottom' }, h('p', { className: 'yg-progress-note', id: 'yg-progress-note' }, t('progressNote')), h('div', { className: 'yg-chapters', 'aria-hidden': true }, ...Array.from({ length: 6 }, (_, index) => h('i', { key: index, 'data-on': index <= phase }))))));
        }
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({ name: 'shell.overlay', id: 'yg-startup-surface', order: 80 }, Surface));
        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({ name: 'conversation.composer.dock', id: 'yg-startup-launcher', order: 20 }, Launcher));
        ctx.slots.inject('conversation.input.dock', () => ctx.slots.register({ name: 'conversation.input.dock', id: 'xlnv-chat-banner', order: 30 }, ChatBanner));
      },
    };
  },
});
