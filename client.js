window.__ModuleLoader__.load({
  id: '@local/yg-dsh-plugin',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const key = 'yg-startup-preferences-v1';
    const defaults = { frequency: 'daily', message: '', palette: 'violet', template: 'celestial', nickname: 'YG', duration: '12', interactive: true, named: false, useWorkshop: true, bannerEnabled: false, bannerText: '', bannerImage: '', bannerBlur: 0, bannerShade: 35 };
    // Pure presentation records. Templates never contain executable code.
    const templates = Object.freeze({ celestial: { className: 'xl-celestial', glyph: '✧' }, aurora: { className: 'yg-aurora', glyph: '✧' }, ocean: { className: 'xl-ocean', glyph: '≈' } });
    const dicts = {
      zh: {
        reset: '恢复默认设置',
        mediaToggle: '使用白龙女背景', mediaNote: '开场默认使用包内自带的「白龙女」合成背景（素材来源见仓库署名文档）；可用 media.local.json 或行配置 mediaPath 覆盖为本机图片；关闭开关时回退内置星灵插画。', mediaReady: '背景素材已加载', mediaMissing: '未检测到背景素材，使用内置插画', mediaOff: '白龙女背景已关闭，使用内置插画', mediaReduced: '系统减少动态效果已开启，使用静态内置插画',
        starGreeting:'星海，正在等你', starVoyage:'星海启程', celestial: '蓝海星灵', celestialNote: '原创银蓝发角色、星空与环绕光带，全屏静音开场。', ocean: '大肥鱼蓝海', oceanNote: '保留摆尾、气泡与蓝色海底的轻松场景。',
        login:'确认登录', fish:'大肥鱼在等你', firstName:'首次使用 · 设置昵称', localOnly:'仅用于本机开场展示，昵称可在个性设置中修改。', sea:'蓝海启程',
        title: 'dsh-xlnv', launcher: 'dsh-xlnv · 个性设置', preferences: '个性开场与聊天横幅', settingsIntro: '六幕原创静音演出，给下一次构想一个开场。', close: '关闭', replay: '重播开场',
        exitHint: '按 Esc 返回工作区',
        interactive: '登录确认', interactiveNote: '首次设置昵称后，开启时只需确认一次，关闭后全程自动。',
        introSection: '开场动画', bannerSection: '聊天横幅', template: '演出模板', terminal: '星舰终端', aurora: '极光航线', terminalNote: '细密网格、终端卡片与轨道扫描。', auroraNote: '流光、星轨与柔和的空间层次。', nickname: '身份昵称', nicknameHint: '用于开场问候，最多 24 个字符。', message: '欢迎语', welcome: '欢迎回来', messagePlaceholder: '留空时显示默认问候', duration: '自动演出时长', duration8: '轻快 · 8 秒', duration12: '舒展 · 12 秒', duration20: '沉浸 · 20 秒', durationNote: '时长仅计算后四幕。随时按 Esc 跳过。', frequency: '播放频率', daily: '每天一次', always: '每次打开页面', manual: '仅手动重播', palette: '艺术光谱', violet: '星云紫', mint: '冰川青', amber: '日冕金', saved: '偏好自动保存在当前浏览器，不跨设备同步。', error: '浏览器存储暂不可用，本次页面内仍然生效。', motion: '跟随系统减少动态效果设置，保留静态画面和自动转场。', skip: '跳过', esc: 'Esc', enter: '进入工作区', continue: '确认接入', confirmIdentity: '以此身份启航', change: '调整设置', brand: '个人工作空间', silent: '原创 · 静音', chapter: '幕', waiting: '等待你的确认', automatic: '自动演出', progress: '演出进度', progressNote: '仅表示动画播放进度，不代表系统加载状态。', scene0: '信号，已抵达', scene1: '确认你的航行身份', scene2: '让灵感进入轨道', scene3: '将可能，连接成形', scene4: '新的视野，正在展开', scene5: '工作空间，为你就绪', detail0: '一束新的想法，等待与你建立连接。', detail1: '每一次出发，都从自己的名字开始。', detail2: '为下一次探索，留下一片空白。', detail3: '把零散的念头，编织成清晰的方向。', detail4: '保持好奇，故事由你继续。', detail5: '下一行，写下你的构想。', log0: '接收想法的频率', log1: '识别此刻的你', log2: '展开灵感坐标', log3: '连接创意星图', log4: '点亮前行视野', log5: '开启个人工作空间', tag0: '信号入口', tag1: '身份确认', tag2: '灵感轨道', tag3: '创意连接', tag4: '视野展开', tag5: '即刻出发', ready: '已呈现', active: '呈现中', pending: '待呈现', identity: '航行者', settingsLabel: '个性开场与聊天横幅设置',
        bannerEnabled: '显示聊天横幅', bannerNote: '位于输入框上方的独立区域，默认关闭。不会改变聊天背景或其他壁纸插件。', bannerText: '横幅文字', bannerDefault: '留一片空间，给下一个好想法。', bannerImage: '导入横幅图像', bannerImageHint: 'PNG、JPEG、WebP 或 GIF，最大 2 MB。图像保存在当前浏览器。', bannerBlur: '图像模糊', bannerShade: '图像遮罩', imageRemove: '移除图像', imageReady: '图像已导入', imageLoading: '正在读取图像…', imageTypeError: '请选择 PNG、JPEG、WebP 或 GIF 图像。', imageSizeError: '图像超过 2 MB，请选择较小的文件。', imageReadError: '图像读取失败，请重新选择。', imageQuotaError: '浏览器存储空间不足，图像仅在当前页面生效。', bannerEdit: '调整聊天横幅', unitPx: '像素', imageEmpty: '当前使用内置极光画面',
      },
      en: {
        reset: 'Reset to defaults',
        mediaToggle: 'Use dragon-girl backdrop', mediaNote: 'The intro uses the bundled "White Dragon Girl" composite backdrop by default (see attribution in the repo). Override with media.local.json or row config mediaPath; turning the switch off falls back to the built-in celestial illustration.', mediaReady: 'Backdrop loaded', mediaMissing: 'No backdrop found, using built-in art', mediaOff: 'Dragon-girl backdrop off, using built-in art', mediaReduced: 'Reduced motion is on, using static built-in art',
        starGreeting:'The stars are waiting', starVoyage:'Into the stars', celestial: 'Celestial blue', celestialNote: 'Original silver-blue character art, a star field and flowing light ribbons.', ocean: 'Big fish ocean', oceanNote: 'Keep the original blue fish, bubbles and ocean scene.',
        login:'Confirm login', fish:'Your big blue fish is waiting', firstName:'First visit · Choose a nickname', localOnly:'Local intro only. Edit your nickname in Personalize.', sea:'Blue ocean',
        exitHint: 'Press Esc to return to the workspace',
        interactive: 'Confirm login', interactiveNote: 'After initial setup, confirm once or turn off for automatic playback.',
        title: 'dsh-xlnv', launcher: 'dsh-xlnv · Personalize', preferences: 'Intro and chat banner', settingsIntro: 'Six original, silent scenes for your next idea.', close: 'Close', replay: 'Replay intro', introSection: 'Intro animation', bannerSection: 'Chat banner', template: 'Scene template', terminal: 'Starship terminal', aurora: 'Aurora passage', terminalNote: 'Precision grids, console cards and orbital scans.', auroraNote: 'Soft light, star trails and atmospheric depth.', nickname: 'Display name', nicknameHint: 'Used in the greeting. Up to 24 characters.', message: 'Welcome message', welcome: 'Welcome back', messagePlaceholder: 'Leave empty for the default greeting', duration: 'Automatic sequence duration', duration8: 'Quick · 8 seconds', duration12: 'Balanced · 12 seconds', duration20: 'Immersive · 20 seconds', durationNote: 'Applies to the last four scenes. Press Esc to skip any time.', frequency: 'Playback frequency', daily: 'Once a day', always: 'Every page load', manual: 'Manual replay only', palette: 'Art palette', violet: 'Nebula violet', mint: 'Glacier mint', amber: 'Solar amber', saved: 'Preferences save in this browser only and do not sync.', error: 'Browser storage is unavailable. Changes apply to this page only.', motion: 'Respects reduced motion with static artwork and automatic scene changes.', skip: 'Skip', esc: 'Esc', enter: 'Enter workspace', continue: 'Confirm connection', confirmIdentity: 'Begin as this identity', change: 'Edit settings', brand: 'PERSONAL WORKSPACE', silent: 'ORIGINAL · SILENT', chapter: 'SCENE', waiting: 'Waiting for confirmation', automatic: 'Automatic sequence', progress: 'Presentation progress', progressNote: 'Animation playback only. This does not indicate system loading.', scene0: 'A signal has arrived', scene1: 'Confirm your explorer identity', scene2: 'Put inspiration into orbit', scene3: 'Connect the possibilities', scene4: 'A new perspective unfolds', scene5: 'Your workspace awaits', detail0: 'A new idea is ready to connect with you.', detail1: 'Every departure starts with your own name.', detail2: 'Leave a little space for your next discovery.', detail3: 'Weave scattered thoughts into a clear direction.', detail4: 'Stay curious. The next chapter is yours.', detail5: 'Let your next line become an idea.', log0: 'Receive a new frequency', log1: 'Recognize your identity', log2: 'Map inspiration coordinates', log3: 'Connect a creative constellation', log4: 'Illuminate the horizon', log5: 'Open your personal workspace', tag0: 'SIGNAL', tag1: 'IDENTITY', tag2: 'ORBIT', tag3: 'CONNECTION', tag4: 'HORIZON', tag5: 'DEPARTURE', ready: 'Presented', active: 'Presenting', pending: 'Upcoming', identity: 'EXPLORER', settingsLabel: 'Intro and chat banner settings',
        bannerEnabled: 'Show chat banner', bannerNote: 'A separate area above the input, off by default. Leaves chat backgrounds and other wallpaper plugins unchanged.', bannerText: 'Banner text', bannerDefault: 'A little space for your next good idea.', bannerImage: 'Import banner image', bannerImageHint: 'PNG, JPEG, WebP or GIF, up to 2 MB. Stored in this browser.', bannerBlur: 'Image blur', bannerShade: 'Image overlay', imageRemove: 'Remove image', imageReady: 'Image imported', imageLoading: 'Reading image…', imageTypeError: 'Choose a PNG, JPEG, WebP or GIF image.', imageSizeError: 'Image exceeds 2 MB. Choose a smaller file.', imageReadError: 'Image could not be read. Choose it again.', imageQuotaError: 'Browser storage is full. The image applies to this page only.', bannerEdit: 'Edit chat banner', unitPx: 'px', imageEmpty: 'Using the built-in aurora artwork',
      },
    };
    function CelestialArt() {
      return (
    h('svg', {'className': 'xl-celestial-art', 'viewBox': '0 0 1440 900', 'preserveAspectRatio': 'xMidYMid slice', 'aria-hidden': true},
      h('defs', {},
        h('linearGradient', {'id': 'xlSky', 'x1': '0', 'y1': '0', 'x2': '0.55', 'y2': '1'},
          h('stop', {'stop-color': '#030c22'}),
          h('stop', {'offset': '0.48', 'stop-color': '#081b45'}),
          h('stop', {'offset': '0.82', 'stop-color': '#152454'}),
          h('stop', {'offset': '1', 'stop-color': '#232255'})
        ),
        h('radialGradient', {'id': 'xlHalo', 'cx': '0.5', 'cy': '0.5', 'r': '0.5'},
          h('stop', {'offset': '0', 'stop-color': '#a7c6ff', 'stop-opacity': '0.62'}),
          h('stop', {'offset': '0.45', 'stop-color': '#577bd8', 'stop-opacity': '0.25'}),
          h('stop', {'offset': '1', 'stop-color': '#3957b0', 'stop-opacity': '0'})
        ),
        h('radialGradient', {'id': 'xlNebula', 'cx': '0.5', 'cy': '0.5', 'r': '0.5'},
          h('stop', {'offset': '0', 'stop-color': '#7753c9', 'stop-opacity': '0.46'}),
          h('stop', {'offset': '1', 'stop-color': '#4e60b9', 'stop-opacity': '0'})
        ),
        h('radialGradient', {'id': 'xlBlush', 'cx': '0.5', 'cy': '0.5', 'r': '0.5'},
          h('stop', {'offset': '0', 'stop-color': '#ff99bb', 'stop-opacity': '0.58'}),
          h('stop', {'offset': '1', 'stop-color': '#ff99bb', 'stop-opacity': '0'})
        ),
        h('linearGradient', {'id': 'xlHairA', 'x1': '860', 'y1': '90', 'x2': '1120', 'y2': '830', 'gradientUnits': 'userSpaceOnUse'},
          h('stop', {'stop-color': '#f4f9ff'}),
          h('stop', {'offset': '0.18', 'stop-color': '#d3e3ff'}),
          h('stop', {'offset': '0.42', 'stop-color': '#a9c2f3'}),
          h('stop', {'offset': '0.67', 'stop-color': '#8199df'}),
          h('stop', {'offset': '0.87', 'stop-color': '#767cd1'}),
          h('stop', {'offset': '1', 'stop-color': '#5c59ae'})
        ),
        h('linearGradient', {'id': 'xlHairB', 'x1': '900', 'y1': '120', 'x2': '700', 'y2': '720', 'gradientUnits': 'userSpaceOnUse'},
          h('stop', {'stop-color': '#d3e3ff'}),
          h('stop', {'offset': '0.35', 'stop-color': '#a3bcf0'}),
          h('stop', {'offset': '0.68', 'stop-color': '#7286d4'}),
          h('stop', {'offset': '1', 'stop-color': '#444b9e'})
        ),
        h('linearGradient', {'id': 'xlHairBack', 'x1': '960', 'y1': '90', 'x2': '980', 'y2': '790', 'gradientUnits': 'userSpaceOnUse'},
          h('stop', {'stop-color': '#9ab3e8'}),
          h('stop', {'offset': '0.3', 'stop-color': '#657cc8'}),
          h('stop', {'offset': '0.65', 'stop-color': '#45509c'}),
          h('stop', {'offset': '1', 'stop-color': '#2c2f70'})
        ),
        h('linearGradient', {'id': 'xlHairLight', 'x1': '930', 'y1': '110', 'x2': '1080', 'y2': '280', 'gradientUnits': 'userSpaceOnUse'},
          h('stop', {'stop-color': '#fbfdff'}),
          h('stop', {'offset': '0.45', 'stop-color': '#dbeaff'}),
          h('stop', {'offset': '1', 'stop-color': '#b2cdf5'})
        ),
        h('linearGradient', {'id': 'xlHairShade', 'x1': '0', 'y1': '0', 'x2': '1', 'y2': '1'},
          h('stop', {'stop-color': '#465ab3'}),
          h('stop', {'offset': '1', 'stop-color': '#272f76'})
        ),
        h('linearGradient', {'id': 'xlSkin', 'x1': '920', 'y1': '200', 'x2': '1085', 'y2': '420', 'gradientUnits': 'userSpaceOnUse'},
          h('stop', {'stop-color': '#fff1ed'}),
          h('stop', {'offset': '0.55', 'stop-color': '#fbe2e2'}),
          h('stop', {'offset': '1', 'stop-color': '#e9bfd4'})
        ),
        h('linearGradient', {'id': 'xlSkinShade', 'x1': '0', 'y1': '0', 'x2': '0', 'y2': '1'},
          h('stop', {'stop-color': '#e2a9c6', 'stop-opacity': '0.72'}),
          h('stop', {'offset': '1', 'stop-color': '#f3c6d4', 'stop-opacity': '0'})
        ),
        h('linearGradient', {'id': 'xlDress', 'x1': '860', 'y1': '470', 'x2': '1080', 'y2': '900', 'gradientUnits': 'userSpaceOnUse'},
          h('stop', {'stop-color': '#a9bdf2'}),
          h('stop', {'offset': '0.25', 'stop-color': '#7589d9'}),
          h('stop', {'offset': '0.58', 'stop-color': '#4757ad'}),
          h('stop', {'offset': '1', 'stop-color': '#222b6b'})
        ),
        h('linearGradient', {'id': 'xlBodice', 'x1': '0', 'y1': '0', 'x2': '1', 'y2': '1'},
          h('stop', {'stop-color': '#3a4a9c'}),
          h('stop', {'offset': '0.55', 'stop-color': '#222c71'}),
          h('stop', {'offset': '1', 'stop-color': '#131947'})
        ),
        h('linearGradient', {'id': 'xlSleeve', 'x1': '0', 'y1': '0', 'x2': '0.6', 'y2': '1'},
          h('stop', {'stop-color': '#cadcff', 'stop-opacity': '0.88'}),
          h('stop', {'offset': '0.4', 'stop-color': '#90a6e9', 'stop-opacity': '0.72'}),
          h('stop', {'offset': '1', 'stop-color': '#4a59ad', 'stop-opacity': '0.9'})
        ),
        h('linearGradient', {'id': 'xlGlove', 'x1': '0', 'y1': '0', 'x2': '0', 'y2': '1'},
          h('stop', {'stop-color': '#eef5ff'}),
          h('stop', {'offset': '1', 'stop-color': '#9cb2ea'})
        ),
        h('linearGradient', {'id': 'xlTrim', 'x1': '0', 'y1': '0', 'x2': '1', 'y2': '1'},
          h('stop', {'stop-color': '#ffffff'}),
          h('stop', {'offset': '0.6', 'stop-color': '#c6ddff'}),
          h('stop', {'offset': '1', 'stop-color': '#8ea8e7'})
        ),
        h('linearGradient', {'id': 'xlRibbon', 'x1': '280', 'y1': '0', 'x2': '1420', 'y2': '0', 'gradientUnits': 'userSpaceOnUse'},
          h('stop', {'stop-color': '#7bdcff', 'stop-opacity': '0'}),
          h('stop', {'offset': '0.22', 'stop-color': '#8ad7ff', 'stop-opacity': '0.9'}),
          h('stop', {'offset': '0.55', 'stop-color': '#f3f7ff'}),
          h('stop', {'offset': '0.8', 'stop-color': '#c0b6ff', 'stop-opacity': '0.85'}),
          h('stop', {'offset': '1', 'stop-color': '#9aa5ff', 'stop-opacity': '0'})
        ),
        h('radialGradient', {'id': 'xlGem', 'cx': '0.4', 'cy': '0.35', 'r': '0.7'},
          h('stop', {'stop-color': '#ffffff'}),
          h('stop', {'offset': '0.35', 'stop-color': '#9ef6ff'}),
          h('stop', {'offset': '1', 'stop-color': '#3c8ee0'})
        ),
        h('radialGradient', {'id': 'xlOrb', 'cx': '0.5', 'cy': '0.5', 'r': '0.5'},
          h('stop', {'stop-color': '#ffffff'}),
          h('stop', {'offset': '0.22', 'stop-color': '#a8f5ff', 'stop-opacity': '0.9'}),
          h('stop', {'offset': '0.6', 'stop-color': '#6cb8ff', 'stop-opacity': '0.35'}),
          h('stop', {'offset': '1', 'stop-color': '#6cb8ff', 'stop-opacity': '0'})
        ),
        h('linearGradient', {'id': 'xlPetal', 'x1': '0', 'y1': '0', 'x2': '0', 'y2': '1'},
          h('stop', {'stop-color': '#ffffff'}),
          h('stop', {'offset': '0.55', 'stop-color': '#c2e2ff'}),
          h('stop', {'offset': '1', 'stop-color': '#8ea8f0'})
        ),
        h('filter', {'id': 'xlBlur', 'x': '-40%', 'y': '-40%', 'width': '180%', 'height': '180%'},
          h('feGaussianBlur', {'stdDeviation': '18'})
        ),
        h('filter', {'id': 'xlBlurSoft', 'x': '-40%', 'y': '-40%', 'width': '180%', 'height': '180%'},
          h('feGaussianBlur', {'stdDeviation': '5'})
        ),
        h('filter', {'id': 'xlGlow', 'x': '-80%', 'y': '-80%', 'width': '260%', 'height': '260%'},
          h('feGaussianBlur', {'stdDeviation': '7', 'result': 'b'}),
          h('feMerge', {},
            h('feMergeNode', {'in': 'b'}),
            h('feMergeNode', {'in': 'SourceGraphic'})
          )
        )
      ),
      h('rect', {'width': '1440', 'height': '900', 'fill': 'url(#xlSky)'}),
      h('ellipse', {'cx': '480', 'cy': '170', 'rx': '580', 'ry': '380', 'fill': 'url(#xlNebula)', 'opacity': '0.8'}),
      h('ellipse', {'cx': '1050', 'cy': '330', 'rx': '520', 'ry': '480', 'fill': 'url(#xlHalo)'}),
      h('ellipse', {'cx': '1300', 'cy': '760', 'rx': '430', 'ry': '300', 'fill': 'url(#xlNebula)', 'opacity': '0.7'}),
      h('g', {'fill': '#d2e7ff'},
        h('circle', {'cx': '82', 'cy': '132', 'r': '1.3', 'opacity': '0.7'}),
        h('circle', {'cx': '168', 'cy': '76', 'r': '1.8', 'opacity': '0.6'}),
        h('circle', {'cx': '244', 'cy': '186', 'r': '1.2', 'opacity': '0.55'}),
        h('circle', {'cx': '322', 'cy': '104', 'r': '1.5', 'opacity': '0.6'}),
        h('circle', {'cx': '398', 'cy': '244', 'r': '1.1', 'opacity': '0.5'}),
        h('circle', {'cx': '446', 'cy': '92', 'r': '1.6', 'opacity': '0.65'}),
        h('circle', {'cx': '522', 'cy': '180', 'r': '1.2', 'opacity': '0.6'}),
        h('circle', {'cx': '598', 'cy': '62', 'r': '1.4', 'opacity': '0.55'}),
        h('circle', {'cx': '662', 'cy': '226', 'r': '1.1', 'opacity': '0.5'}),
        h('circle', {'cx': '738', 'cy': '88', 'r': '1.5', 'opacity': '0.7'}),
        h('circle', {'cx': '814', 'cy': '52', 'r': '1.1', 'opacity': '0.5'}),
        h('circle', {'cx': '884', 'cy': '136', 'r': '1.4', 'opacity': '0.6'}),
        h('circle', {'cx': '1210', 'cy': '96', 'r': '1.3', 'opacity': '0.6'}),
        h('circle', {'cx': '1284', 'cy': '192', 'r': '1.5', 'opacity': '0.55'}),
        h('circle', {'cx': '1360', 'cy': '112', 'r': '1.1', 'opacity': '0.55'}),
        h('circle', {'cx': '1392', 'cy': '286', 'r': '1.6', 'opacity': '0.5'}),
        h('circle', {'cx': '78', 'cy': '466', 'r': '1.2', 'opacity': '0.5'}),
        h('circle', {'cx': '196', 'cy': '534', 'r': '1', 'opacity': '0.45'}),
        h('circle', {'cx': '304', 'cy': '484', 'r': '1.3', 'opacity': '0.5'}),
        h('circle', {'cx': '420', 'cy': '592', 'r': '1.1', 'opacity': '0.45'}),
        h('circle', {'cx': '140', 'cy': '712', 'r': '1.4', 'opacity': '0.4'}),
        h('circle', {'cx': '286', 'cy': '766', 'r': '1', 'opacity': '0.4'}),
        h('circle', {'cx': '520', 'cy': '806', 'r': '1.3', 'opacity': '0.4'}),
        h('circle', {'cx': '680', 'cy': '842', 'r': '1', 'opacity': '0.35'}),
        h('circle', {'cx': '1180', 'cy': '764', 'r': '1.4', 'opacity': '0.4'}),
        h('circle', {'cx': '1326', 'cy': '664', 'r': '1.1', 'opacity': '0.45'}),
        h('circle', {'cx': '1388', 'cy': '812', 'r': '1.3', 'opacity': '0.4'})
      ),
      h('g', {'fill': 'none', 'stroke': 'url(#xlRibbon)', 'stroke-linecap': 'round'},
        h('path', {'d': 'M-40 512 C 230 350 520 258 790 216 C 1090 170 1330 232 1500 380', 'stroke-width': '26', 'opacity': '0.16', 'filter': 'url(#xlBlur)'}),
        h('path', {'d': 'M-40 512 C 230 350 520 258 790 216 C 1090 170 1330 232 1500 380', 'stroke-width': '2.2', 'opacity': '0.48'}),
        h('path', {'d': 'M-60 760 C 180 610 420 470 700 396 C 980 322 1220 330 1490 440', 'stroke-width': '18', 'opacity': '0.13', 'filter': 'url(#xlBlur)'}),
        h('path', {'d': 'M-60 760 C 180 610 420 470 700 396 C 980 322 1220 330 1490 440', 'stroke-width': '1.4', 'opacity': '0.32'})
      ),
      h('g', {'className': 'xl-light-ribbons', 'fill': 'none', 'stroke': 'url(#xlRibbon)', 'stroke-linecap': 'round'},
        h('path', {'d': 'M300 288 C 470 108 800 62 1046 96 C 1240 122 1388 216 1366 318 C 1344 420 1180 408 1050 456 C 920 504 870 590 932 646 C 1004 710 1220 664 1418 558', 'stroke-width': '34', 'opacity': '0.15', 'filter': 'url(#xlBlur)'}),
        h('path', {'d': 'M300 288 C 470 108 800 62 1046 96 C 1240 122 1388 216 1366 318 C 1344 420 1180 408 1050 456 C 920 504 870 590 932 646 C 1004 710 1220 664 1418 558', 'stroke-width': '5.5', 'opacity': '0.9'}),
        h('path', {'d': 'M300 288 C 470 108 800 62 1046 96 C 1240 122 1388 216 1366 318 C 1344 420 1180 408 1050 456 C 920 504 870 590 932 646 C 1004 710 1220 664 1418 558', 'stroke-width': '1.1', 'stroke': '#ffffff', 'opacity': '0.8'}),
        h('path', {'d': 'M410 756 C 566 654 760 640 880 568 C 990 502 1088 462 1216 486 C 1332 508 1410 474 1470 420', 'stroke-width': '13', 'opacity': '0.3'}),
        h('path', {'d': 'M410 756 C 566 654 760 640 880 568 C 990 502 1088 462 1216 486 C 1332 508 1410 474 1470 420', 'stroke-width': '0.9', 'stroke': '#f3f7ff', 'opacity': '0.7'})
      ),
      h('g', {'className': 'xl-celestial-character'},
        h('g', {'stroke': '#2a3d84', 'stroke-opacity': '0.45', 'stroke-width': '1.2', 'stroke-linejoin': 'round'},
          h('path', {'d': 'M1004 82 C1150 70 1238 174 1214 318 C1196 430 1252 530 1338 606 C1382 650 1388 722 1336 780 L724 900 C742 764 808 640 870 530 C900 450 880 368 884 288 C892 170 930 96 1004 82Z', 'fill': 'url(#xlHairBack)'}),
          h('path', {'d': 'M922 156 C800 194 716 296 660 406 C600 518 512 570 380 584 C520 624 660 566 744 480 C808 416 860 342 930 250Z', 'fill': 'url(#xlHairB)'}),
          h('path', {'d': 'M906 250 C808 344 760 448 660 536 C572 614 468 634 330 618 C470 678 630 660 744 578 C824 518 874 438 920 344Z', 'fill': 'url(#xlHairA)'}),
          h('path', {'d': 'M894 348 C822 466 760 558 650 644 C556 712 458 744 312 738 C452 796 612 778 726 704 C832 636 878 542 912 444Z', 'fill': 'url(#xlHairB)'}),
          h('path', {'d': 'M904 302 C842 400 800 494 720 578 C642 654 542 700 416 704 C552 742 704 692 798 600 C860 540 890 470 926 386Z', 'fill': '#c0d6fb', 'opacity': '0.46', 'stroke': 'none'}),
          h('path', {'d': 'M1090 146 C1210 196 1244 320 1236 432 C1226 552 1164 650 1040 724 C1154 698 1262 610 1298 492 C1334 368 1272 212 1148 152Z', 'fill': 'url(#xlHairB)'}),
          h('path', {'d': 'M1110 246 C1212 324 1250 446 1222 562 C1192 682 1100 764 986 802 C1114 790 1224 718 1284 602 C1330 500 1300 370 1220 284Z', 'fill': 'url(#xlHairA)'}),
          h('path', {'d': 'M1160 412 C1230 514 1250 630 1198 730 C1168 790 1112 852 1024 900 L1176 900 C1284 800 1314 656 1274 524Z', 'fill': 'url(#xlHairB)'})
        ),
        h('g', {'fill': 'none', 'stroke': '#e8f3ff', 'stroke-linecap': 'round', 'opacity': '0.42'},
          h('path', {'d': 'M892 170 C778 218 690 320 632 430 C574 534 476 584 356 588', 'stroke-width': '2.2'}),
          h('path', {'d': 'M884 252 C802 336 748 448 654 530 C566 608 470 626 372 622', 'stroke-width': '1.3'}),
          h('path', {'d': 'M886 372 C812 482 742 588 628 654 C544 704 468 728 356 732', 'stroke-width': '1'}),
          h('path', {'d': 'M1116 170 C1202 228 1226 322 1224 430', 'stroke-width': '2'}),
          h('path', {'d': 'M1146 246 C1218 330 1236 450 1210 562', 'stroke-width': '1.2'}),
          h('path', {'d': 'M1204 480 C1242 582 1226 678 1154 772', 'stroke-width': '1'})
        ),
        h('g', {'fill': 'none', 'stroke': '#3c4ca3', 'stroke-linecap': 'round', 'opacity': '0.4'},
          h('path', {'d': 'M896 198 C790 266 730 354 664 432 C586 522 492 566 398 572', 'stroke-width': '1.1'}),
          h('path', {'d': 'M1098 192 C1182 264 1212 364 1216 442 C1220 556 1164 652 1054 716', 'stroke-width': '1.1'}),
          h('path', {'d': 'M880 418 C822 500 766 594 668 654', 'stroke-width': '1.2'})
        ),
        h('g', {},
          h('path', {'d': 'M1004 610 C888 616 812 720 712 900 L1300 900 C1228 776 1150 648 1004 610Z', 'fill': '#9fb9f2', 'opacity': '0.24'}),
          h('path', {'d': 'M936 600 C868 696 816 790 776 900 L1288 900 C1232 790 1150 684 1068 600Z', 'fill': 'url(#xlDress)', 'stroke': '#9cb5ef', 'stroke-opacity': '0.5'}),
          h('path', {'d': 'M956 642 C900 726 854 810 826 900', 'fill': 'none', 'stroke': '#c3d8ff', 'stroke-opacity': '0.32', 'stroke-width': '2'}),
          h('path', {'d': 'M1006 648 C954 748 926 832 906 900', 'fill': 'none', 'stroke': '#b6d1ff', 'stroke-opacity': '0.3', 'stroke-width': '1.5'}),
          h('path', {'d': 'M1052 646 C1118 738 1180 830 1226 900', 'fill': 'none', 'stroke': '#b6d1ff', 'stroke-opacity': '0.3', 'stroke-width': '1.8'}),
          h('path', {'d': 'M1028 660 C1006 742 996 820 984 900', 'fill': 'none', 'stroke': '#1b2564', 'stroke-opacity': '0.4', 'stroke-width': '2'}),
          h('path', {'d': 'M1050 704 C1150 760 1230 842 1270 900 L1190 900 C1160 836 1100 764 1046 722Z', 'fill': '#d6e4ff', 'opacity': '0.11'}),
          h('g', {'fill': '#e4f1ff'},
            h('circle', {'cx': '878', 'cy': '838', 'r': '1.8', 'opacity': '0.65'}),
            h('circle', {'cx': '962', 'cy': '792', 'r': '1.3', 'opacity': '0.5'}),
            h('circle', {'cx': '1132', 'cy': '840', 'r': '2', 'opacity': '0.6'}),
            h('circle', {'cx': '1182', 'cy': '804', 'r': '1.2', 'opacity': '0.45'}),
            h('circle', {'cx': '1086', 'cy': '878', 'r': '1.5', 'opacity': '0.5'}),
            h('circle', {'cx': '926', 'cy': '866', 'r': '1.1', 'opacity': '0.4'})
          )
        ),
        h('path', {'d': 'M884 498 C904 452 1088 448 1128 500 C1156 538 1158 600 1110 656 L910 656 C860 604 862 536 884 498Z', 'fill': 'url(#xlSkin)'}),
        h('path', {'d': 'M974 354 L1038 352 C1034 400 1042 428 1064 446 C1038 470 970 470 944 446 C968 426 976 400 974 354Z', 'fill': 'url(#xlSkin)'}),
        h('path', {'d': 'M974 354 C990 392 1022 392 1038 352 L1040 384 C1020 408 990 408 972 386Z', 'fill': 'url(#xlSkinShade)', 'opacity': '0.75'}),
        h('path', {'d': 'M930 456 C976 474 1034 474 1082 454', 'fill': 'none', 'stroke': '#e0aaca', 'stroke-opacity': '0.45', 'stroke-width': '2'}),
        h('path', {'d': 'M936 500 C968 512 986 528 1005 548 C1026 528 1048 512 1080 500 L1092 636 C1052 670 966 670 918 636Z', 'fill': 'url(#xlBodice)', 'stroke': '#9cb8f3', 'stroke-opacity': '0.55'}),
        h('path', {'d': 'M942 506 C974 518 990 534 1006 552 C1024 534 1044 518 1074 506', 'fill': 'none', 'stroke': 'url(#xlTrim)', 'stroke-width': '6', 'stroke-linecap': 'round'}),
        h('path', {'d': 'M938 602 C972 626 1044 628 1078 600', 'fill': 'none', 'stroke': 'url(#xlTrim)', 'stroke-width': '3', 'opacity': '0.8'}),
        h('path', {'d': 'M1005 552 L1034 588 L1005 632 L976 588Z', 'fill': 'url(#xlGem)', 'stroke': '#e8fbff', 'stroke-width': '1.6', 'filter': 'url(#xlGlow)'}),
        h('path', {'d': 'M976 588 H1034 M1005 552 L1006 632', 'stroke': '#ffffff', 'stroke-opacity': '0.5', 'stroke-width': '1'}),
        h('g', {'fill': 'none', 'stroke': '#c4dbff', 'stroke-opacity': '0.48', 'stroke-width': '1'},
          h('path', {'d': 'M948 556 C966 574 984 596 1005 632'}),
          h('path', {'d': 'M1062 556 C1044 574 1026 596 1005 632'}),
          h('path', {'d': 'M930 600 C954 614 976 620 1005 622 C1034 620 1058 612 1082 598'})
        ),
        h('path', {'d': 'M916 470 C850 456 786 506 762 574 C744 628 778 692 844 716 C872 724 900 706 902 678 C866 666 852 624 876 570 C888 542 910 510 916 470Z', 'fill': 'url(#xlSleeve)', 'stroke': '#d8e8ff', 'stroke-opacity': '0.55'}),
        h('path', {'d': 'M1112 470 C1182 456 1220 506 1244 576 C1260 634 1228 696 1160 718 C1132 724 1104 704 1104 678 C1140 664 1154 620 1128 568 C1116 538 1096 510 1112 470Z', 'fill': 'url(#xlSleeve)', 'stroke': '#d8e8ff', 'stroke-opacity': '0.55'}),
        h('path', {'d': 'M774 664 C808 696 858 706 898 690', 'fill': 'none', 'stroke': '#e6f3ff', 'stroke-width': '3', 'opacity': '0.7'}),
        h('path', {'d': 'M1230 664 C1198 698 1148 706 1108 690', 'fill': 'none', 'stroke': '#e6f3ff', 'stroke-width': '3', 'opacity': '0.7'}),
        h('path', {'d': 'M846 646 C874 646 916 620 954 578 L984 604 C952 638 924 682 908 722 C876 730 842 704 846 646Z', 'fill': 'url(#xlGlove)', 'stroke': '#8fa6df', 'stroke-opacity': '0.7'}),
        h('path', {'d': 'M1164 646 C1136 646 1094 620 1056 578 L1026 604 C1058 638 1086 682 1102 722 C1134 730 1168 704 1164 646Z', 'fill': 'url(#xlGlove)', 'stroke': '#8fa6df', 'stroke-opacity': '0.7'}),
        h('g', {'fill': 'url(#xlGlove)', 'stroke': '#8fa6df', 'stroke-opacity': '0.75', 'stroke-width': '1.4'},
          h('path', {'d': 'M962 566 C942 562 922 574 922 590 C922 606 938 616 956 612 C940 600 938 586 946 578 L970 582Z'}),
          h('path', {'d': 'M1048 566 C1068 562 1088 574 1088 590 C1088 606 1072 616 1054 612 C1070 600 1072 586 1064 578 L1040 582Z'}),
          h('path', {'d': 'M974 596 C966 602 964 616 972 624 C982 630 996 622 1000 610 L990 600Z'}),
          h('path', {'d': 'M1036 596 C1044 602 1046 616 1038 624 C1028 630 1014 622 1010 610 L1020 600Z'})
        ),
        h('path', {'d': 'M912 238 C908 302 930 356 970 388 C986 400 998 405 1006 405 C1016 405 1030 398 1044 384 C1082 350 1100 296 1098 238 C1096 184 1054 152 1006 152 C956 152 916 186 912 238Z', 'fill': 'url(#xlSkin)', 'stroke': '#c697ba', 'stroke-opacity': '0.5'}),
        h('ellipse', {'cx': '1006', 'cy': '402', 'rx': '34', 'ry': '14', 'fill': '#e8b7d0', 'opacity': '0.32', 'filter': 'url(#xlBlurSoft)'}),
        h('ellipse', {'cx': '948', 'cy': '342', 'rx': '30', 'ry': '15', 'fill': 'url(#xlBlush)'}),
        h('ellipse', {'cx': '1068', 'cy': '342', 'rx': '30', 'ry': '15', 'fill': 'url(#xlBlush)'}),
        h('g', {'fill': 'none', 'stroke': '#393967', 'stroke-linecap': 'round'},
          h('path', {'d': 'M938 307 C952 321 974 322 990 308', 'stroke-width': '3.6'}),
          h('path', {'d': 'M1022 308 C1038 322 1062 321 1076 307', 'stroke-width': '3.6'})
        ),
        h('g', {'fill': 'none', 'stroke': '#596096', 'stroke-linecap': 'round', 'opacity': '0.8'},
          h('path', {'d': 'M942 309 L932 304 M1070 308 L1080 302', 'stroke-width': '2'}),
          h('path', {'d': 'M954 284 C966 277 978 276 990 280 M1022 280 C1036 276 1050 279 1060 285', 'stroke-width': '1.6'})
        ),
        h('path', {'d': 'M1002 337 C1000 343 1003 347 1008 345', 'fill': 'none', 'stroke': '#c88da9', 'stroke-opacity': '0.65', 'stroke-width': '1.3', 'stroke-linecap': 'round'}),
        h('path', {'d': 'M988 363 C997 372 1014 372 1024 361', 'fill': 'none', 'stroke': '#b56888', 'stroke-width': '2.5', 'stroke-linecap': 'round'}),
        h('path', {'d': 'M997 377 C1002 379 1009 379 1014 376', 'fill': 'none', 'stroke': '#e8b3c8', 'stroke-opacity': '0.7', 'stroke-width': '1.5', 'stroke-linecap': 'round'}),
        h('g', {'stroke': '#6077c0', 'stroke-opacity': '0.35', 'stroke-width': '1.2', 'stroke-linejoin': 'round'},
          h('path', {'d': 'M1004 80 C1120 74 1192 156 1178 274 C1174 306 1166 326 1150 340 C1138 316 1128 296 1116 282 C1106 292 1096 298 1086 300 C1076 288 1066 276 1058 268 C1048 278 1038 288 1030 292 C1020 280 1012 268 1004 258 C996 270 986 284 978 292 C968 284 958 274 950 268 C940 280 930 292 922 300 C912 296 902 290 894 282 C884 300 872 322 862 340 C848 322 838 296 834 268 C824 154 894 86 1004 80Z', 'fill': 'url(#xlHairA)'}),
          h('path', {'d': 'M1000 96 C948 104 898 150 872 226 C898 210 920 202 946 200 C918 234 900 272 890 308 C934 264 962 210 982 150 C984 200 996 244 1020 276 C1024 222 1018 152 1000 96Z', 'fill': 'url(#xlHairLight)'}),
          h('path', {'d': 'M1014 94 C1038 146 1058 200 1060 252 C1058 268 1052 280 1046 292 C1070 268 1088 232 1094 194 C1104 232 1122 262 1150 286 C1132 224 1100 128 1014 94Z', 'fill': 'url(#xlHairLight)'}),
          h('path', {'d': 'M1002 92 C982 142 986 208 1006 264 C1024 206 1020 144 1002 92Z', 'fill': '#f4faff', 'opacity': '0.8'})
        ),
        h('g', {'fill': 'none', 'stroke-linecap': 'round'},
          h('path', {'d': 'M996 104 C956 128 916 172 894 216', 'stroke': '#ffffff', 'stroke-opacity': '0.7', 'stroke-width': '2.1'}),
          h('path', {'d': 'M1006 114 C1024 162 1040 210 1048 258', 'stroke': '#ffffff', 'stroke-opacity': '0.65', 'stroke-width': '1.6'}),
          h('path', {'d': 'M1022 106 C1060 132 1092 176 1112 228', 'stroke': '#ffffff', 'stroke-opacity': '0.55', 'stroke-width': '1.8'}),
          h('path', {'d': 'M1008 102 C1024 150 1014 202 998 242', 'stroke': '#7894d8', 'stroke-opacity': '0.5', 'stroke-width': '1'})
        ),
        h('g', {'stroke': '#4b60a9', 'stroke-opacity': '0.4', 'stroke-width': '1.2'},
          h('path', {'d': 'M914 186 C890 262 896 350 874 440 C862 486 842 520 814 548 C870 526 906 470 920 406 C934 344 932 268 948 196Z', 'fill': 'url(#xlHairB)'}),
          h('path', {'d': 'M1094 184 C1122 264 1114 356 1136 440 C1148 486 1172 518 1192 542 C1140 524 1104 470 1090 404 C1076 342 1078 262 1062 196Z', 'fill': 'url(#xlHairB)'})
        ),
        h('g', {'fill': 'none', 'stroke': '#eef7ff', 'stroke-linecap': 'round', 'opacity': '0.6'},
          h('path', {'d': 'M920 214 C908 286 910 360 892 436 C884 470 868 498 850 520', 'stroke-width': '1.4'}),
          h('path', {'d': 'M1088 212 C1108 288 1104 360 1120 430', 'stroke-width': '1.4'})
        ),
        h('g', {'transform': 'translate(1134 186) rotate(8)'},
          h('g', {'fill': 'url(#xlPetal)', 'stroke': '#f3faff', 'stroke-width': '1.2', 'opacity': '0.94'},
            h('path', {'d': 'M0 0 C-16 -20 -26 -48 0 -78 C26 -48 16 -20 0 0Z', 'transform': 'rotate(-64)'}),
            h('path', {'d': 'M0 0 C-16 -20 -26 -48 0 -78 C26 -48 16 -20 0 0Z', 'transform': 'rotate(-28)'}),
            h('path', {'d': 'M0 0 C-18 -18 -26 -46 0 -70 C26 -46 18 -18 0 0Z', 'transform': 'rotate(8)', 'fill': '#e4f6ff'}),
            h('path', {'d': 'M0 0 C-16 -20 -26 -48 0 -78 C26 -48 16 -20 0 0Z', 'transform': 'rotate(46)'}),
            h('path', {'d': 'M0 0 C-14 -18 -22 -44 0 -68 C22 -44 14 -18 0 0Z', 'transform': 'rotate(86)'}),
            h('path', {'d': 'M0 0 C-15 -18 -22 -42 0 -66 C22 -42 15 -18 0 0Z', 'transform': 'rotate(132)', 'fill': '#d4ebff'})
          ),
          h('circle', {'r': '10', 'fill': 'url(#xlGem)', 'stroke': '#ffffff', 'stroke-width': '1.5'}),
          h('circle', {'cx': '-3', 'cy': '-3', 'r': '2.6', 'fill': '#ffffff', 'opacity': '0.8'}),
          h('g', {'fill': '#e3f6ff'},
            h('circle', {'cx': '42', 'cy': '34', 'r': '3'}),
            h('circle', {'cx': '50', 'cy': '52', 'r': '2'}),
            h('circle', {'cx': '54', 'cy': '68', 'r': '1.6', 'opacity': '0.8'})
          )
        ),
        h('g', {'transform': 'translate(912 182)', 'fill': '#e9f7ff', 'filter': 'url(#xlGlow)'},
          h('path', {'d': 'M0 -26 L6 -6 L26 0 L6 6 L0 26 L-6 6 L-26 0 L-6 -6Z', 'opacity': '0.9'})
        ),
        h('g', {'fill': '#c2ddff', 'opacity': '0.8'},
          h('circle', {'cx': '1114', 'cy': '214', 'r': '3'}),
          h('circle', {'cx': '1104', 'cy': '228', 'r': '2'}),
          h('circle', {'cx': '1096', 'cy': '244', 'r': '1.6'})
        ),
        h('path', {'d': 'M890 186 C892 200 900 206 910 196', 'fill': 'none', 'stroke': '#bcdcff', 'stroke-opacity': '0.75', 'stroke-width': '2'}),
        h('g', {'filter': 'url(#xlGlow)'},
          h('circle', {'cx': '1005', 'cy': '580', 'r': '62', 'fill': 'url(#xlOrb)', 'opacity': '0.9'}),
          h('path', {'d': 'M1005 550 L1013 572 L1035 580 L1013 588 L1005 610 L997 588 L975 580 L997 572Z', 'fill': '#f4fdff'}),
          h('path', {'d': 'M1005 558 L1009 576 L1027 580 L1009 584 L1005 602 L1001 584 L983 580 L1001 576Z', 'fill': '#9cf4ff', 'opacity': '0.7'})
        ),
        h('ellipse', {'cx': '1005', 'cy': '580', 'rx': '52', 'ry': '18', 'fill': 'none', 'stroke': '#b8efff', 'stroke-opacity': '0.6', 'stroke-width': '1.2', 'transform': 'rotate(-18 1005 580)'}),
        h('g', {'fill': '#e6faff'},
          h('circle', {'cx': '972', 'cy': '554', 'r': '2'}),
          h('circle', {'cx': '1038', 'cy': '548', 'r': '2.4'}),
          h('circle', {'cx': '1048', 'cy': '602', 'r': '1.7'}),
          h('circle', {'cx': '964', 'cy': '606', 'r': '1.6'}),
          h('circle', {'cx': '1018', 'cy': '628', 'r': '1.8'})
        )
      ),
      h('g', {'fill': '#eaf6ff', 'filter': 'url(#xlGlow)'},
        h('path', {'className': 'xl-star', 'd': 'M742 188 L747 204 L763 209 L747 214 L742 230 L737 214 L721 209 L737 204Z', 'opacity': '0.9'}),
        h('path', {'className': 'xl-star', 'd': 'M842 106 L846 119 L859 123 L846 127 L842 140 L838 127 L825 123 L838 119Z', 'opacity': '0.85'}),
        h('path', {'className': 'xl-star', 'd': 'M1324 248 L1328 260 L1340 264 L1328 268 L1324 280 L1320 268 L1308 264 L1320 260Z', 'opacity': '0.8'}),
        h('path', {'className': 'xl-star', 'd': 'M560 364 L564 376 L576 380 L564 384 L560 396 L556 384 L544 380 L556 376Z', 'opacity': '0.7'}),
        h('path', {'className': 'xl-star', 'd': 'M1210 116 L1213 126 L1223 129 L1213 132 L1210 142 L1207 132 L1197 129 L1207 126Z', 'opacity': '0.6'}),
        h('path', {'className': 'xl-star', 'd': 'M694 584 L697 592 L705 595 L697 598 L694 606 L691 598 L683 595 L691 592Z', 'opacity': '0.55'})
      ),
      h('g', {'fill': '#d5e6ff'},
        h('circle', {'cx': '640', 'cy': '138', 'r': '2.2', 'opacity': '0.85'}),
        h('circle', {'cx': '776', 'cy': '318', 'r': '1.6', 'opacity': '0.7'}),
        h('circle', {'cx': '866', 'cy': '266', 'r': '1.8', 'opacity': '0.65'}),
        h('circle', {'cx': '1188', 'cy': '342', 'r': '2', 'opacity': '0.7'}),
        h('circle', {'cx': '1286', 'cy': '420', 'r': '1.5', 'opacity': '0.65'}),
        h('circle', {'cx': '776', 'cy': '712', 'r': '1.5', 'opacity': '0.45'}),
        h('circle', {'cx': '522', 'cy': '316', 'r': '1.8', 'opacity': '0.6'}),
        h('circle', {'cx': '458', 'cy': '456', 'r': '1.4', 'opacity': '0.5'}),
        h('circle', {'cx': '1336', 'cy': '588', 'r': '1.8', 'opacity': '0.5'})
      ),
      h('g', {'fill': '#c8d9ff', 'opacity': '0.6'},
        h('path', {'d': 'M660 252 C670 240 688 242 694 254 C680 258 668 258 660 252Z'}),
        h('path', {'d': 'M1262 386 C1274 378 1288 384 1292 396 C1278 396 1268 392 1262 386Z'}),
        h('path', {'d': 'M604 482 C612 472 626 470 634 478 C624 486 612 486 604 482Z'}),
        h('path', {'d': 'M1300 720 C1308 708 1322 706 1332 714 C1320 722 1308 724 1300 720Z'}),
        h('path', {'d': 'M718 786 C724 776 738 776 744 784 C734 790 724 790 718 786Z'})
      )
    )
      );
    }
    function FishSea() {
      const path=(d,fill,extra={})=>h('path',{d,fill,...extra});
      const dot=(cx,cy,r,fill,extra={})=>h('circle',{cx,cy,r,fill,...extra});
      const gradient=(id,a,b)=>h('linearGradient',{id,x2:'15%',y2:'100%'},h('stop',{stopColor:a}),h('stop',{offset:1,stopColor:b}));
      return h('svg',{className:'xl-sea',viewBox:'0 0 480 340',preserveAspectRatio:'xMidYMid slice','aria-hidden':true},
        h('defs',null,gradient('xl-body','#78edff','#1473eb'),gradient('xl-fin','#60d8ff','#2159d5'),gradient('xl-belly','#ffffff','#a9eaff')),
        path('M0 19Q110 0 230 22T480 15V0H0Z','#bafaff33'),
        ...[65,192,365].map((x,i)=>path('M'+x+' 0l-140 340h115l70-340Z','#bafaff0a',{key:'ray'+i})),
        ...Array.from({length:18},(_,i)=>dot(18+(i*137)%446,318,2+i%6,'#9ceaff15',{key:i,stroke:'#affaff80',className:'xl-bubble',style:{animationDelay:-(i*1.37)+'s',animationDuration:(5+i%4)+'s'}})),
        path('M0 304Q84 266 226 310T480 284V340H0Z','#034382'),path('M0 318Q100 285 222 320T480 300V340H0Z','#022c61'),
        ...[22,42,67,394,422,449].map((x,i)=>path('M'+x+' 340q-28 -46 -5 -'+(57+i%3*20)+'q-3 32 22 48l-3 50Z',i%2?'#086399':'#1198b2',{key:'kelp'+i})),
        h('g',{className:'xl-swim'},
          path('M198 100Q239 36 289 106Z','url(#xl-fin)'),
          path('M324 172C380 150 379 103 410 108Q432 132 405 178Q435 222 414 245C380 247 365 202 324 194Z','url(#xl-fin)',{className:'xl-tail'}),
          path('M91 167C101 78 240 54 316 114C394 175 335 267 219 271C123 275 77 224 91 167Z','url(#xl-body)'),
          path('M95 211C128 170 192 198 232 221Q277 247 333 218C288 283 133 295 95 211Z','url(#xl-belly)'),
          path('M225 181C262 146 306 179 298 197Q264 226 225 181Z','url(#xl-fin)',{className:'xl-fin'}),
          path('M137 119Q167 93 213 98Q173 111 137 119Z','#ccffffaa'),
          dot(151,161,17,'#092e61'),dot(146,155,6,'white'),dot(157,166,3,'#79eaff'),
          h('ellipse',{cx:172,cy:186,rx:15,ry:7,fill:'#ffadbf'}),path('M111 184q12 18 27 0','none',{stroke:'#07366c',strokeWidth:4,strokeLinecap:'round'}),
          ...[0,1,2].map(i=>dot(91,180,4+i*2,'#cfffff30',{key:'air'+i,className:'xl-air',stroke:'#adffff',style:{animationDelay:-i+'s'}}))));
    }
    const css = `
      .yg-stage.xl-blue .yg-art{background:radial-gradient(ellipse at 65% -10%,#127cab,transparent 62%),linear-gradient(#083568,#031735)}
      .xl-sea{display:block;width:100%;border-radius:28px;background:linear-gradient(#1398d4,#0562a9 55%,#032960);box-shadow:0 24px 80px #00183666}
      .xl-swim{animation:xl-swim 4.8s ease-in-out infinite}.xl-tail,.xl-fin{transform-origin:330px 182px;animation:xl-tail 1.5s ease-in-out infinite}.xl-fin{transform-origin:225px 181px;animation-duration:2.4s}.xl-air{animation:xl-air 3s ease-out infinite}.xl-bubble{animation:xl-rise 7s linear infinite}
      @keyframes xl-swim{0%,100%{transform:translate(10px,-8px)}50%{transform:translate(-9px,10px)}}@keyframes xl-tail{0%,100%{transform:rotate(-9deg) scaleX(.87)}50%{transform:rotate(10deg)}}@keyframes xl-air{0%{opacity:0}15%{opacity:1}100%{opacity:0;transform:translate(-60px,-152px)}}@keyframes xl-rise{0%,100%{opacity:0}25%,75%{opacity:.8}100%{transform:translate(15px,-320px)}}
      .xl-name{display:grid;gap:6px;margin-top:18px;color:#ceefff}.xl-name input{font:inherit;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-base);padding:10px;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;width:min(290px,90%)}.yg-stage.xl-blue .yg-art:before{display:none}.yg-stage.xl-blue .yg-main{grid-template-columns:1fr 1.15fr}.yg-stage.xl-blue .yg-wait-dots{color:#66deff}
      @media(max-width:560px){.xl-sea{order:-1;max-height:28vh;width:auto;max-width:100%;align-self:center}.yg-stage.xl-blue .yg-main{gap:10px}}
      .yg-launch{border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;padding:5px 9px;cursor:pointer;border-radius:7px}.yg-launch:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
      .yg-modal,.yg-stage{position:fixed;inset:0;pointer-events:auto;color:var(--dsw-alias-label-primary);font:14px/1.5 system-ui,sans-serif;box-sizing:border-box}.yg-modal{z-index:300;background:var(--dsw-alias-bg-overlay);display:grid;place-items:center;padding:24px}.yg-panel{box-sizing:border-box;width:min(720px,100%);max-height:90dvh;overflow:auto;padding:28px;border:1px solid var(--dsw-alias-border-l2);border-radius:20px;background:var(--dsw-alias-bg-layer-1)}.yg-panel h2{font-size:24px;letter-spacing:-.03em;margin:0}.yg-panel h3{font-size:15px;margin:22px 0 10px}.yg-panel p{color:var(--dsw-alias-label-secondary);font-size:12px}.yg-settings-top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}.yg-kicker{color:var(--dsw-alias-brand-primary);font:10px ui-monospace,monospace;letter-spacing:.16em;margin-bottom:8px}.yg-settings-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 20px}.yg-field{display:grid;gap:7px;margin:14px 0;min-width:0}.yg-field>span,.yg-field legend{font-size:12px;font-weight:600}.yg-field small{color:var(--dsw-alias-label-secondary);font-size:11px;font-weight:400}.yg-field input:not([type=checkbox]):not([type=range]),.yg-field select,.yg-button{box-sizing:border-box;font:inherit;border:1px solid var(--dsw-alias-border-l2);border-radius:9px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);padding:10px 12px;width:100%;min-width:0}.yg-field input[type=range]{width:100%;accent-color:var(--dsw-alias-brand-primary)}.yg-fieldset{border:0;padding:0;margin:16px 0 8px}.yg-fieldset legend{font-size:12px;font-weight:600;margin-bottom:10px}.yg-template-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.yg-template{display:grid;text-align:left;gap:8px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);border-radius:12px;padding:12px;cursor:pointer;font:inherit}.yg-template[aria-pressed=true]{border-color:var(--dsw-alias-brand-primary);box-shadow:inset 0 0 0 1px var(--dsw-alias-brand-primary)}.yg-template small{color:var(--dsw-alias-label-secondary);font-size:11px}.yg-template strong{font-size:13px}.yg-swatch-art{height:64px;overflow:hidden;position:relative;border-radius:7px;background:repeating-linear-gradient(0deg,transparent 0 11px,#69caff14 12px 13px),linear-gradient(120deg,#25365f,#09121f);display:grid;place-items:center;color:#99dfff;font:24px ui-monospace,monospace}.yg-swatch-aurora{background:radial-gradient(ellipse at 30% 90%,#6376eaba,transparent 70%),radial-gradient(ellipse at 80% 10%,#3cccbf85,transparent 65%),#0a1024}.yg-actions{display:flex;justify-content:flex-end;gap:10px;margin-top:22px;padding-top:18px;border-top:1px solid var(--dsw-alias-border-l1)}.yg-button{cursor:pointer;width:auto}.yg-button-primary{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary)}.yg-icon-close{border:0;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);border-radius:8px;width:32px;height:32px;font-size:20px;cursor:pointer;flex-shrink:0}.yg-divider{border:0;border-top:1px solid var(--dsw-alias-border-l1);margin:20px 0}.yg-switch-row{display:flex;align-items:center;justify-content:space-between;gap:16px;font-size:13px}.yg-switch-row input{width:18px;height:18px;accent-color:var(--dsw-alias-brand-primary)}.yg-inline{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.yg-panel :focus-visible,.yg-launch:focus-visible,.yg-stage :focus-visible,.yg-banner :focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:4px}.yg-error{color:var(--dsw-alias-state-error-primary)!important}
      .yg-stage{z-index:301;display:flex;flex-direction:column;background:var(--dsw-alias-bg-base);overflow:auto;isolation:isolate}.yg-art{position:absolute;inset:0;overflow:hidden;z-index:-1;background:#060b14;--yg-a:#8f8aff;--yg-b:#76d3ff;pointer-events:none}.yg-mint .yg-art{--yg-a:#54d5ad;--yg-b:#80dfff}.yg-amber .yg-art{--yg-a:#ffbd72;--yg-b:#f6dd9c}.yg-art::before{content:'';position:absolute;inset:-35%;background:radial-gradient(ellipse at 35% 45%,color-mix(in srgb,var(--yg-a) 18%,transparent),transparent 43%),radial-gradient(ellipse at 67% 55%,color-mix(in srgb,var(--yg-b) 12%,transparent),transparent 42%);animation:yg-drift 12s ease-in-out infinite alternate}.yg-grid{position:absolute;inset:0;background-image:linear-gradient(#b2d4ff09 1px,transparent 1px),linear-gradient(90deg,#b2d4ff09 1px,transparent 1px);background-size:54px 54px;mask-image:radial-gradient(ellipse,#000,transparent 80%)}.yg-aurora .yg-art::before{background:conic-gradient(from 140deg at 60% 50%,transparent 0deg,color-mix(in srgb,var(--yg-a) 40%,transparent) 60deg,transparent 110deg,color-mix(in srgb,var(--yg-b) 30%,transparent) 170deg,transparent 250deg);filter:blur(55px)}.yg-aurora .yg-grid{opacity:.25}.yg-horizon{position:absolute;width:120vw;height:50vw;left:-10vw;top:70%;border:1px solid color-mix(in srgb,var(--yg-b) 25%,transparent);border-radius:50%;box-shadow:0 -12px 70px color-mix(in srgb,var(--yg-a) 15%,transparent)}
      .yg-stage-header{display:flex;justify-content:space-between;gap:16px;align-items:center;padding:max(24px,env(safe-area-inset-top)) max(28px,env(safe-area-inset-right)) 12px;flex-shrink:0}.yg-brand{font:11px ui-monospace,monospace;letter-spacing:.17em;color:#bbcae2}.yg-brand strong{color:#f0f6ff;letter-spacing:.04em;font-size:13px}.yg-stage-meta{display:flex;align-items:center;gap:16px}.yg-silent{font:10px ui-monospace,monospace;color:#98acc8;letter-spacing:.1em}.yg-stage button{font:12px system-ui,sans-serif;cursor:pointer;border:1px solid var(--dsw-alias-border-l2);border-radius:9px;padding:9px 15px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}.yg-stage .yg-confirm{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary);padding:12px 24px;font-weight:600}.yg-stage kbd{font:10px ui-monospace,monospace;opacity:.65;margin-left:9px}.yg-main{width:min(1000px,calc(100% - 80px));margin:auto;display:grid;grid-template-columns:1.3fr 1fr;align-items:center;gap:64px;padding:26px 0;box-sizing:border-box}.yg-copy{min-width:0;animation:yg-in .6s ease both}.yg-eyebrow{font:11px ui-monospace,monospace;letter-spacing:.2em;color:#a7c8ff;display:flex;align-items:center;gap:12px;margin-bottom:24px}.yg-eyebrow::before{content:'';width:22px;height:1px;background:#a7c8ff}.yg-copy h1{font-size:clamp(28px,3.9vw,52px);line-height:1.25;font-weight:550;letter-spacing:-.04em;margin:0;color:#edf4ff;overflow-wrap:anywhere}.yg-copy p{color:#a5b7d1;font-size:14px;line-height:1.8;margin:18px 0 0;max-width:38em}.yg-identity{display:flex;align-items:center;gap:14px;margin:24px 0;padding:14px 16px;border-left:2px solid #94bcff;background:#a5c7ff09}.yg-avatar{width:42px;height:42px;border:1px solid #b4d2ff40;display:grid;place-items:center;border-radius:11px;font:18px ui-monospace,monospace;color:#e1edff;flex-shrink:0}.yg-identity small{font:9px ui-monospace,monospace;letter-spacing:.15em;color:#8da5c5}.yg-identity strong{display:block;font-size:18px;color:#e7f1ff;font-weight:500;overflow-wrap:anywhere}.yg-scene-actions{margin-top:28px;display:flex;gap:12px;flex-wrap:wrap}.yg-waiting{font:10px ui-monospace,monospace;color:#8fa6c4;letter-spacing:.05em;margin-top:16px;display:flex;align-items:center;gap:7px}.yg-waiting::before{content:'';width:5px;height:5px;background:#85bcff;border-radius:50%}
      .yg-console{border:1px solid #b4d2ff24;border-radius:15px;overflow:hidden;background:#0b1326b3;box-shadow:0 24px 100px #0003;animation:yg-in .8s ease both;min-width:0}.yg-console-bar{display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid #b4d2ff19;padding:13px 16px;font:9px ui-monospace,monospace;letter-spacing:.13em;color:#8ca8cc}.yg-lights{display:flex;gap:5px}.yg-lights i{width:5px;height:5px;background:#82a5d1;border-radius:50%;opacity:.4}.yg-console-body{padding:24px 20px}.yg-orbit{height:130px;position:relative;display:grid;place-items:center;margin-bottom:22px}.yg-orbit::before,.yg-orbit::after{content:'';position:absolute;width:130px;height:130px;border:1px solid #a4cdff25;border-radius:50%;transform:rotate(-25deg) scaleY(.6)}.yg-orbit::after{width:160px;height:160px;border-color:#a4cdff45;transform:rotate(35deg) scaleY(.65);animation:yg-orbit 18s linear infinite}.yg-core{width:67px;height:67px;border:1px solid #b6d6ff66;border-radius:18px;display:grid;place-items:center;font:30px ui-monospace,monospace;color:#c7e7ff;background:linear-gradient(140deg,#a4c5ff19,#abd9ff02);box-shadow:0 0 45px #719cff21}.yg-aurora .yg-core{border-radius:50%;box-shadow:0 0 55px #9caeff40}.yg-log{display:flex;align-items:center;gap:10px;font:10px/1.5 ui-monospace,monospace;color:#64809f;padding:7px 0}.yg-log[data-state=active]{color:#d3e7ff}.yg-log[data-state=ready]{color:#9ab5ce}.yg-log-index{font-size:9px;opacity:.7}.yg-log-label{flex:1}.yg-log-mark{font-size:9px;opacity:.7}.yg-aurora .yg-console{background:#0b132673;backdrop-filter:blur(10px)}.yg-footer{flex-shrink:0;width:min(1000px,calc(100% - 80px));margin:0 auto;padding:12px 0 max(26px,env(safe-area-inset-bottom));box-sizing:border-box}.yg-progress-head{display:flex;justify-content:space-between;gap:12px;font:10px ui-monospace,monospace;color:#a2b8d2;margin-bottom:10px}.yg-progress{height:3px;background:#b2d4ff1a;overflow:hidden;border-radius:2px}.yg-progress-fill{height:100%;background:linear-gradient(90deg,#8d9eff,#95dded);transition:width .1s linear}.yg-progress-bottom{display:flex;justify-content:space-between;gap:24px;margin-top:10px;font-size:10px;color:#7891b0}.yg-chapters{display:flex;gap:6px}.yg-chapters i{width:15px;height:2px;background:#738cad40}.yg-chapters i[data-on=true]{background:#b7d8ff}.yg-progress-note{margin:0;max-width:75%}
      .yg-banner{width:100%;box-sizing:border-box;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;overflow:hidden;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);display:flex;min-height:88px;margin:4px 0 10px}.yg-banner-art{position:relative;width:34%;min-width:90px;overflow:hidden;background:radial-gradient(ellipse at 20% 100%,#7660dfaa,transparent 75%),radial-gradient(ellipse at 90% 0%,#48cdbf88,transparent 75%),#0c1529;flex-shrink:0}.yg-banner-image{position:absolute;inset:-18px;background-size:cover;background-position:center}.yg-banner-shade{position:absolute;inset:0;background:#000;pointer-events:none}.yg-banner-art-symbol{position:absolute;inset:0;display:grid;place-items:center;color:#c9e5ff;font:32px ui-monospace,monospace}.yg-banner-copy{padding:14px 16px;min-width:0;display:flex;flex-direction:column;justify-content:center;flex:1}.yg-banner-copy small{color:var(--dsw-alias-label-secondary);font:9px ui-monospace,monospace;letter-spacing:.1em}.yg-banner-copy p{font:13px/1.6 system-ui,sans-serif;margin:5px 0 0;overflow-wrap:anywhere}.yg-banner-edit{align-self:flex-start;margin:8px;border:0;border-radius:6px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);padding:4px 7px;cursor:pointer;font-size:12px}.yg-banner-preview{margin-top:12px}.yg-banner-preview .yg-banner{margin-bottom:0}
      .yg-wait-dots{display:inline-flex;gap:4px;margin-left:9px;vertical-align:middle}.yg-wait-dots i{width:3px;height:3px;border-radius:50%;background:currentColor;opacity:.35;animation:yg-wait-dot 2.1s ease-in-out infinite}.yg-wait-dots i:nth-child(2){animation-delay:.25s}.yg-wait-dots i:nth-child(3){animation-delay:.5s}.yg-exit-hint{margin:10px 0 0;font:10px/1.5 ui-monospace,monospace;color:#8fa6c7}
      @keyframes yg-wait-dot{0%,100%{opacity:.3}50%{opacity:1}}
      @keyframes yg-in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}@keyframes yg-drift{to{transform:translate(4%,2%) rotate(10deg)}}@keyframes yg-orbit{to{transform:rotate(395deg) scaleY(.65)}}
      @media(max-width:760px){.yg-main{gap:24px;width:calc(100% - 40px);grid-template-columns:1.2fr 1fr}.yg-stage-header{padding:20px}.yg-footer{width:calc(100% - 40px)}.yg-copy h1{font-size:30px}.yg-console-body{padding:18px 14px}.yg-silent{display:none}.yg-brand{font-size:9px}.yg-brand strong{font-size:11px}.yg-log-mark{display:none}.yg-stage-meta{gap:8px}}@media(max-width:560px){.yg-modal{padding:12px}.yg-panel{padding:22px 18px}.yg-settings-grid{grid-template-columns:1fr}.yg-template-grid{gap:8px}.yg-template{padding:10px}.yg-template small{line-height:1.5}.yg-main{display:flex;flex-direction:column;align-items:stretch;margin:auto;gap:20px;padding:16px 0}.yg-copy h1{font-size:30px}.yg-eyebrow{margin-bottom:14px}.yg-copy p{font-size:12px;margin-top:12px}.yg-console{display:none}.yg-brand>span{display:none}.yg-stage-header{padding:16px 20px}.yg-scene-actions{margin-top:22px}.yg-progress-note{max-width:100%}.yg-progress-bottom{gap:12px}.yg-chapters{display:none}.yg-identity{margin:18px 0}.yg-footer{padding-bottom:20px}.yg-actions{position:sticky;bottom:-22px;background:var(--dsw-alias-bg-layer-1);padding-bottom:12px}.yg-actions .yg-button{flex:1}.yg-swatch-art{height:56px}.yg-banner-art{width:25%;min-width:68px}.yg-banner-copy{padding:12px}.yg-banner-copy p{font-size:12px}}@media(max-height:620px) and (min-width:561px){.yg-main{padding:8px 0;gap:32px}.yg-console-body{padding:10px 16px}.yg-orbit{height:80px;margin-bottom:10px}.yg-orbit::before{width:90px;height:90px}.yg-orbit::after{width:110px;height:110px}.yg-core{width:50px;height:50px}.yg-log{padding:4px 0}.yg-copy h1{font-size:32px}.yg-identity{margin:14px 0;padding:10px}.yg-eyebrow{margin-bottom:14px}.yg-scene-actions{margin-top:16px}.yg-stage-header{padding-top:16px}.yg-footer{padding-bottom:16px}}@media(prefers-reduced-motion:reduce){.yg-stage *,.yg-stage *::before,.yg-stage *::after{animation:none!important;transition:none!important}.yg-art::before{animation:none!important}}
    `;
    const sceneCss = `
      .xl-celestial .yg-art{background:#071329;z-index:-1}.xl-celestial .yg-art::before,.xl-celestial .yg-grid,.xl-celestial .yg-horizon{display:none}
      .xl-celestial-art{position:absolute;inset:0;width:100%;height:100%}.xl-media{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 30%;transform-origin:62% 38%;animation:xl-kenburns 40s ease-in-out infinite alternate}@keyframes xl-kenburns{from{transform:scale(1)}to{transform:scale(1.09) translate(-1.2%,0.8%)}}.xl-transition{position:absolute;inset:0;pointer-events:none;z-index:3;overflow:hidden}.xl-wipe-band{position:absolute;top:-10%;bottom:-10%;left:-35%;width:34%;transform:skewX(-12deg);background:linear-gradient(90deg,transparent,rgba(190,225,255,.14) 42%,rgba(255,255,255,.26) 50%,rgba(190,225,255,.14) 58%,transparent);animation:xl-wipe .85s cubic-bezier(.55,.06,.25,.99) forwards}.xl-wipe-line{position:absolute;top:0;bottom:0;left:-8%;width:2px;background:linear-gradient(180deg,transparent,#bfe6ff 28%,#ffffff 50%,#bfe6ff 72%,transparent);box-shadow:0 0 18px 4px rgba(150,210,255,.5);animation:xl-wipe-line .85s cubic-bezier(.55,.06,.25,.99) forwards}.xl-flash{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(160,200,255,.16),transparent 65%);opacity:0;animation:xl-flash .7s ease-out forwards}.xl-act-in{animation:xl-act-in .6s cubic-bezier(.2,.7,.2,1) both}@keyframes xl-wipe{from{left:-35%}to{left:112%}}@keyframes xl-wipe-line{from{left:-8%}to{left:106%}}@keyframes xl-flash{0%{opacity:0}22%{opacity:1}100%{opacity:0}}@keyframes xl-act-in{from{opacity:0;transform:translateY(16px);filter:blur(8px);text-shadow:3px 0 rgba(255,90,140,.45),-3px 0 rgba(90,220,255,.45)}to{opacity:1;transform:none;filter:blur(0);text-shadow:0 0 rgba(0,0,0,0)}}.xl-transition>i{display:none;position:absolute}.xl-tr-sweep .xl-wipe-band,.xl-tr-sweep .xl-wipe-line,.xl-tr-sweep .xl-flash{display:block}.xl-tr-glitch .xl-glitch-a,.xl-tr-glitch .xl-glitch-b,.xl-tr-glitch .xl-glitch-c,.xl-tr-glitch .xl-flash{display:block}.xl-tr-iris .xl-iris,.xl-tr-iris .xl-flash{display:block}.xl-tr-scan .xl-scanband,.xl-tr-scan .xl-scanlines{display:block}.xl-tr-burst .xl-burst,.xl-tr-burst .xl-flash{display:block}.xl-tr-push .xl-curtain-l,.xl-tr-push .xl-curtain-r{display:block}.xl-glitch-a{left:0;right:0;top:18%;height:10%;background:rgba(120,220,255,.14);mix-blend-mode:screen;animation:xl-gl-a .5s steps(6,end) forwards}.xl-glitch-b{left:0;right:0;top:46%;height:7%;background:rgba(255,120,200,.12);mix-blend-mode:screen;animation:xl-gl-b .5s steps(5,end) forwards}.xl-glitch-c{left:0;right:0;top:70%;height:12%;background:rgba(160,255,220,.10);mix-blend-mode:screen;animation:xl-gl-c .5s steps(7,end) forwards}@keyframes xl-gl-a{0%{transform:translateX(-6%);opacity:0}20%{opacity:1;transform:translateX(4%)}60%{transform:translateX(-3%)}100%{transform:translateX(0);opacity:0}}@keyframes xl-gl-b{0%{transform:translateX(5%);opacity:0}25%{opacity:1;transform:translateX(-4%)}70%{transform:translateX(2%)}100%{transform:translateX(0);opacity:0}}@keyframes xl-gl-c{0%{transform:translateX(-4%);opacity:0}30%{opacity:1;transform:translateX(3%)}65%{transform:translateX(-2%)}100%{transform:translateX(0);opacity:0}}.xl-iris{left:50%;top:50%;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;border:2px solid rgba(190,230,255,.8);box-shadow:0 0 30px 8px rgba(140,200,255,.45),inset 0 0 20px rgba(190,230,255,.5);animation:xl-iris .8s cubic-bezier(.2,.7,.2,1) forwards}@keyframes xl-iris{0%{transform:scale(.2);opacity:0}25%{opacity:1}100%{transform:scale(30);opacity:0}}.xl-scanband{left:0;right:0;top:-20%;height:18%;background:linear-gradient(180deg,transparent,rgba(170,220,255,.16) 45%,rgba(255,255,255,.22) 50%,rgba(170,220,255,.16) 55%,transparent);animation:xl-scan .8s cubic-bezier(.5,.05,.3,1) forwards}@keyframes xl-scan{from{top:-20%}to{top:110%}}.xl-scanlines{inset:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.05) 0 1px,transparent 1px 4px);opacity:0;animation:xl-scanlines .7s ease-out forwards}@keyframes xl-scanlines{0%{opacity:0}30%{opacity:1}100%{opacity:0}}.xl-burst{left:50%;top:45%;width:60vmax;height:60vmax;margin:-30vmax 0 0 -30vmax;border-radius:50%;background:conic-gradient(from 0deg,transparent 0 14deg,rgba(190,225,255,.10) 14deg 16deg,transparent 16deg 30deg,rgba(190,225,255,.08) 30deg 32deg,transparent 32deg 45deg,rgba(190,225,255,.10) 45deg 47deg,transparent 47deg 60deg,rgba(190,225,255,.08) 60deg 62deg,transparent 62deg 90deg,rgba(190,225,255,.10) 90deg 92deg,transparent 92deg 120deg,rgba(190,225,255,.08) 120deg 122deg,transparent 122deg 150deg,rgba(190,225,255,.10) 150deg 152deg,transparent 152deg 180deg,rgba(190,225,255,.08) 180deg 182deg,transparent 182deg 210deg,rgba(190,225,255,.10) 210deg 212deg,transparent 212deg 240deg,rgba(190,225,255,.08) 240deg 242deg,transparent 242deg 270deg,rgba(190,225,255,.10) 270deg 272deg,transparent 272deg 300deg,rgba(190,225,255,.08) 300deg 302deg,transparent 302deg 330deg,rgba(190,225,255,.10) 330deg 332deg,transparent 332deg 360deg);animation:xl-burst .9s cubic-bezier(.2,.7,.2,1) forwards}@keyframes xl-burst{0%{transform:scale(.1) rotate(0deg);opacity:0}30%{opacity:1}100%{transform:scale(1.6) rotate(40deg);opacity:0}}.xl-curtain-l{top:0;bottom:0;left:0;width:52%;background:linear-gradient(90deg,rgba(6,14,34,.92),rgba(6,14,34,.55) 80%,transparent);animation:xl-cur-l .8s cubic-bezier(.6,.05,.25,1) forwards}.xl-curtain-r{top:0;bottom:0;right:0;width:52%;background:linear-gradient(270deg,rgba(6,14,34,.92),rgba(6,14,34,.55) 80%,transparent);animation:xl-cur-r .8s cubic-bezier(.6,.05,.25,1) forwards}@keyframes xl-cur-l{0%{transform:translateX(-100%)}45%{transform:translateX(0)}55%{transform:translateX(0)}100%{transform:translateX(-100%)}}@keyframes xl-cur-r{0%{transform:translateX(100%)}45%{transform:translateX(0)}55%{transform:translateX(0)}100%{transform:translateX(100%)}}.xl-act-stamp{position:absolute;right:6%;top:10%;z-index:1;font:700 22vh/1 ui-monospace,Consolas,monospace;color:transparent;-webkit-text-stroke:1px rgba(190,225,255,.22);opacity:0;pointer-events:none;animation:xl-stamp 1.1s cubic-bezier(.2,.7,.2,1) forwards}@keyframes xl-stamp{0%{opacity:0;transform:scale(1.25)}30%{opacity:1}100%{opacity:0;transform:scale(1)}}.xl-act-tint{position:absolute;inset:0;pointer-events:none;z-index:1;opacity:0;animation:xl-tint 1.2s ease-out forwards}.xl-tint-0{background:radial-gradient(ellipse at 70% 30%,rgba(122,118,255,.14),transparent 60%)}.xl-tint-1{background:radial-gradient(ellipse at 30% 60%,rgba(80,200,255,.12),transparent 60%)}.xl-tint-2{background:radial-gradient(ellipse at 60% 70%,rgba(255,190,120,.10),transparent 60%)}@keyframes xl-tint{0%{opacity:0}35%{opacity:1}100%{opacity:0}}.xl-ambient{position:absolute;inset:0;pointer-events:none;z-index:2;overflow:hidden}.xl-aurora{position:absolute;inset:-20%;background:radial-gradient(38% 30% at 30% 35%,rgba(122,118,255,.20),transparent 70%),radial-gradient(30% 26% at 72% 60%,rgba(80,200,255,.16),transparent 70%),radial-gradient(26% 22% at 55% 25%,rgba(255,150,200,.10),transparent 70%);mix-blend-mode:screen;animation:xl-aurora 26s ease-in-out infinite alternate}@keyframes xl-aurora{0%{transform:translate(-3%,-2%) rotate(-2deg);filter:hue-rotate(0deg)}50%{transform:translate(3%,2%) rotate(2deg);filter:hue-rotate(24deg)}100%{transform:translate(-2%,3%) rotate(-1deg);filter:hue-rotate(-14deg)}}.xl-grain{position:absolute;inset:0;opacity:.05;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E")}.xl-vignette{position:absolute;inset:0;background:radial-gradient(120% 90% at 50% 45%,transparent 55%,rgba(2,6,18,.55) 100%)}.xl-ambient b{position:absolute;width:4px;height:4px;border-radius:50%;background:#cfe8ff;box-shadow:0 0 8px 2px rgba(150,210,255,.5);opacity:0;animation:xl-float 12s linear infinite}.xl-ambient b.xl-p1{width:3px;height:3px;background:#ffd9e8;box-shadow:0 0 8px 2px rgba(255,170,210,.45)}.xl-ambient b.xl-p2{width:6px;height:6px;border-radius:60% 40% 55% 45%;background:rgba(255,190,220,.75);box-shadow:none;animation-name:xl-petal}.xl-ambient b.xl-p3{width:2px;height:2px;background:#e8f6ff;box-shadow:0 0 6px 1px rgba(190,230,255,.6)}@keyframes xl-float{0%{transform:translateY(12vh);opacity:0}12%{opacity:.9}50%{opacity:.5}88%{opacity:.8}100%{transform:translateY(-110vh);opacity:0}}@keyframes xl-petal{0%{transform:translate(0,-10vh) rotate(0deg);opacity:0}10%{opacity:.8}100%{transform:translate(-18vw,110vh) rotate(540deg);opacity:0}}.xl-streak{position:absolute;top:12%;left:-12%;width:34vmax;height:2px;background:linear-gradient(90deg,transparent,#dff4ff 60%,#fff);border-radius:2px;filter:drop-shadow(0 0 6px rgba(170,220,255,.8));transform:rotate(16deg);opacity:0;animation:xl-streak 9s ease-in 2s infinite}.xl-streak-b{top:34%;animation-duration:13s;animation-delay:6s;transform:rotate(12deg)}@keyframes xl-streak{0%{opacity:0;transform:rotate(16deg) translateX(0)}6%{opacity:1}16%{opacity:0;transform:rotate(16deg) translateX(120vw)}100%{opacity:0;transform:rotate(16deg) translateX(120vw)}}.yg-art{transform:translate3d(var(--xl-px,0px),var(--xl-py,0px),0) scale(1.045);transition:transform .25s ease-out}.yg-copy h1.xl-act-in{background:linear-gradient(100deg,#f2f5ff 30%,#9fd8ff 45%,#ffffff 50%,#9fd8ff 55%,#f2f5ff 70%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:xl-act-in .6s cubic-bezier(.2,.7,.2,1) both,xl-shine 5.5s linear .6s infinite}@keyframes xl-shine{from{background-position:120% 0}to{background-position:-120% 0}}.yg-progress-fill{position:relative}.yg-progress-fill::after{content:'';position:absolute;right:-3px;top:50%;width:8px;height:8px;margin-top:-4px;border-radius:50%;background:#eaf7ff;box-shadow:0 0 12px 4px rgba(150,210,255,.75)}.yg-panel{background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 78%,transparent);backdrop-filter:blur(16px) saturate(1.2)}.yg-launch{position:relative;padding:5px 12px 5px 22px;border-radius:999px;border:1px solid color-mix(in srgb,var(--dsw-alias-brand-primary) 35%,transparent);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,transparent);transition:box-shadow .2s ease,transform .2s ease}.yg-launch::before{content:'';position:absolute;left:9px;top:50%;width:6px;height:6px;margin-top:-3px;border-radius:50%;background:var(--dsw-alias-brand-primary);box-shadow:0 0 8px 2px color-mix(in srgb,var(--dsw-alias-brand-primary) 55%,transparent);animation:xl-dot 2.4s ease-in-out infinite}.yg-launch:hover{transform:translateY(-1px);box-shadow:0 4px 14px color-mix(in srgb,var(--dsw-alias-brand-primary) 22%,transparent);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 16%,transparent);color:var(--dsw-alias-label-primary)}@keyframes xl-dot{0%,100%{opacity:.5}50%{opacity:1}}.yg-panel{border-radius:22px;box-shadow:0 24px 70px rgba(0,0,0,.38)}.yg-panel h3{position:relative;padding-left:12px}.yg-panel h3::before{content:'';position:absolute;left:0;top:50%;transform:translateY(-50%);width:3px;height:14px;border-radius:2px;background:linear-gradient(180deg,var(--dsw-alias-brand-primary),color-mix(in srgb,var(--dsw-alias-brand-primary) 30%,transparent))}.yg-field input:not([type=checkbox]):not([type=range]):focus,.yg-field select:focus{outline:none;border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary) 22%,transparent)}.yg-template{transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease}.yg-template:hover{transform:translateY(-2px);box-shadow:0 8px 22px rgba(0,0,0,.25)}.yg-template[aria-pressed=true]{box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary) 25%,transparent),0 8px 22px rgba(0,0,0,.25)}.yg-switch-row{background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 65%,transparent);border:1px solid var(--dsw-alias-border-l1);border-radius:12px;padding:10px 12px;margin:10px 0}.yg-button-primary{background:linear-gradient(135deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 22%,transparent),color-mix(in srgb,var(--dsw-alias-brand-primary) 8%,transparent));border-color:var(--dsw-alias-brand-primary);transition:box-shadow .2s ease,transform .2s ease}.yg-button-primary:hover{box-shadow:0 6px 18px color-mix(in srgb,var(--dsw-alias-brand-primary) 30%,transparent);transform:translateY(-1px)}.yg-progress{height:4px;border-radius:3px}.yg-progress-fill{box-shadow:0 0 10px 1px color-mix(in srgb,var(--dsw-alias-brand-primary) 55%,transparent)}.yg-chapters i[data-on="true"]{box-shadow:0 0 8px 1px color-mix(in srgb,var(--dsw-alias-brand-primary) 60%,transparent)}.yg-brand strong::before{content:'';display:inline-block;width:12px;height:12px;margin-right:8px;vertical-align:-1px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4Z' fill='%239fc6ff'/%3E%3C/svg%3E") center/contain no-repeat}.yg-banner-preview .yg-banner{border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.28)}.yg-console{box-shadow:0 24px 100px #0003,inset 0 1px 0 #ffffff12}.yg-swatch-art{border-radius:10px}@media(prefers-reduced-motion:reduce){.yg-launch::before{animation:none}}.xl-media{animation:none}.yg-launch::before{animation:none}.yg-copy,.yg-console{animation:none}.yg-orbit::after{animation:none}.xl-celestial-character,.xl-light-ribbons,.xl-star{animation:none}.xl-swim,.xl-tail,.xl-fin,.xl-air,.xl-bubble{animation:none}.xl-wait-dots i{animation:none}`;
    const cardCss = `
.yg-card-stage{background:linear-gradient(180deg,#e2f8fa 0%,#bfeef2 45%,#8fd8e0 100%);display:grid;place-items:center;padding:24px}
.xl-sea-bg{position:absolute;inset:0;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 900' preserveAspectRatio='xMidYMid slice'%3E%3Cdefs%3E%3ClinearGradient id='s' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop stop-color='%23eafcff'/%3E%3Cstop offset='.5' stop-color='%23c4eff3'/%3E%3Cstop offset='1' stop-color='%2393d9e1'/%3E%3C/linearGradient%3E%3Cpath id='f' d='M0 0q16-9 32 0q-16 9-32 0Z M32 0l11-7v14Z'/%3E%3C/defs%3E%3Crect width='1440' height='900' fill='url(%23s)'/%3E%3Cg fill='%23ffffff' opacity='.30'%3E%3Cpath d='M210 0l150 900h-95L140 0Z'/%3E%3Cpath d='M720 0l120 900h-70L650 0Z'/%3E%3Cpath d='M1120 0l150 900h-90L1030 0Z'/%3E%3C/g%3E%3Cg fill='%232e7f8f' opacity='.42'%3E%3Cuse href='%23f' transform='translate(120 120) scale(1.4)'/%3E%3Cuse href='%23f' transform='translate(320 70) scale(1.1) rotate(8)'/%3E%3Cuse href='%23f' transform='translate(520 150) scale(1.7) rotate(-6)'/%3E%3Cuse href='%23f' transform='translate(860 60) scale(1.2) rotate(5)'/%3E%3Cuse href='%23f' transform='translate(1080 130) scale(1.5) rotate(-8)'/%3E%3Cuse href='%23f' transform='translate(1290 80) scale(1.1)'/%3E%3Cuse href='%23f' transform='translate(180 320) scale(1.2) rotate(6)'/%3E%3Cuse href='%23f' transform='translate(1240 330) scale(1.6) rotate(-5)'/%3E%3Cuse href='%23f' transform='translate(90 620) scale(1.5) rotate(4)'/%3E%3Cuse href='%23f' transform='translate(1300 620) scale(1.3) rotate(-7)'/%3E%3Cuse href='%23f' transform='translate(240 780) scale(1.2)'/%3E%3Cuse href='%23f' transform='translate(1150 800) scale(1.4) rotate(6)'/%3E%3C/g%3E%3Cg fill='%23ffffff' opacity='.5'%3E%3Cuse href='%23f' transform='translate(420 40) scale(.8)'/%3E%3Cuse href='%23f' transform='translate(980 30) scale(.7) rotate(6)'/%3E%3C/g%3E%3Cpath d='M0 840q180-42 360 0t360 0t360 0t360 0v60H0Z' fill='%236fc0cc' opacity='.55'/%3E%3Cpath d='M0 872q200-30 400 0t400 0t400 0t240 0v28H0Z' fill='%234da8b6' opacity='.5'/%3E%3C/svg%3E") center/cover no-repeat}
.yg-card{position:relative;width:min(960px,94vw);aspect-ratio:16/9;max-height:86vh;border-radius:10px;overflow:hidden;background:#0a1226;box-shadow:0 30px 80px rgba(10,40,60,.35)}
.yg-card-art{position:absolute;inset:0}
.yg-card-art .xl-celestial-art,.yg-card-art .xl-media,.yg-card-art .xl-sea{position:absolute;inset:0;width:100%;height:100%}
.yg-card-shade{position:absolute;inset:0;background:linear-gradient(0deg,rgba(5,10,24,.9) 0%,rgba(5,10,24,.55) 26%,transparent 55%)}
.yg-card-brand{position:absolute;top:14px;left:18px;right:18px;display:flex;gap:10px;align-items:center;font:10px ui-monospace,monospace;letter-spacing:.14em;color:#9fb4d4}
.yg-card-brand strong{color:#eaf2ff;font-size:12px;letter-spacing:.04em}
.yg-card-brand .yg-silent{margin-left:auto;color:#8fa3c4}
.yg-card-copy{position:absolute;left:26px;bottom:44px;right:210px;min-width:0}
.yg-card-copy .yg-eyebrow{margin-bottom:10px;font-size:10px}
.yg-card-copy h1{font-size:clamp(20px,3.2vw,34px);margin:0;color:#f0f6ff}
.yg-card-copy p{margin:8px 0 0;font-size:12px;color:#a9bcd8;max-width:46em}
.yg-card-copy .xl-name{margin-top:10px}
.yg-card-copy .yg-waiting{margin-top:8px;font-size:11px}
.yg-card-actions{position:absolute;right:18px;bottom:38px;display:flex;gap:10px;align-items:center}
.yg-card-actions .yg-confirm{padding:10px 18px}
.yg-card-skip{border:1px solid #ffffff2e;background:#ffffff10;color:#dfe9ff;border-radius:8px;padding:9px 14px;font:12px system-ui,sans-serif;cursor:pointer}
.yg-card-progress{position:absolute;left:0;right:0;bottom:0;height:3px;background:#ffffff14}
.yg-card-progress .yg-progress{height:3px;border-radius:0;margin:0}
.yg-card-progress .yg-progress-note{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.xl-aurora-card{position:absolute;inset:0;background:radial-gradient(60% 50% at 30% 30%,#7a6ff055,transparent 70%),radial-gradient(50% 40% at 70% 60%,#4fc3e855,transparent 70%),linear-gradient(160deg,#101a3a,#1b2f5e)}
@media(max-width:640px){.yg-card{aspect-ratio:auto;height:min(78vh,560px)}.yg-card-copy{right:20px;bottom:86px}.yg-card-actions{left:20px;right:auto;bottom:40px}}.xl-celestial .yg-art::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#031029ed 0%,#031029c9 30%,#04142a44 56%,transparent 80%),linear-gradient(0deg,#020b1fec,transparent 47%);pointer-events:none}
      .xl-celestial .yg-main,.xl-celestial.xl-blue .yg-main{display:block;grid-template-columns:none;width:100%;margin:auto 0 0;padding:30px 6vw 24px}.xl-celestial .yg-copy{max-width:min(540px,85vw)}.xl-celestial .yg-console,.xl-celestial .xl-sea{display:none}
      .xl-celestial .yg-stage-header{padding-top:44px}.xl-celestial .yg-copy h1{font-weight:500;font-size:clamp(30px,3.6vw,54px);text-shadow:0 3px 28px #0007}.xl-celestial .yg-eyebrow{margin-bottom:15px;font-size:10px}.xl-celestial .yg-copy p{font-size:13px;line-height:1.7}.xl-celestial .yg-scene-actions{margin-top:20px}.xl-celestial .yg-footer{width:88%;padding-bottom:24px}.xl-celestial .yg-chapters{display:none}.xl-celestial .yg-progress-note{max-width:100%}
      .xl-celestial-character{transform-origin:1000px 470px;animation:xl-character-float 9s ease-in-out infinite}.xl-light-ribbons{transform-origin:950px 430px;animation:xl-ribbon-drift 12s ease-in-out infinite}.xl-star{animation:xl-star-light 5s ease-in-out infinite;opacity:.55}.yg-aurora.xl-celestial .xl-celestial-art{filter:hue-rotate(16deg)}.yg-mint.xl-celestial .xl-celestial-art{filter:hue-rotate(-14deg)}.yg-amber.xl-celestial .xl-celestial-art{filter:hue-rotate(25deg)}
      @keyframes xl-character-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}@keyframes xl-ribbon-drift{0%,100%{transform:rotate(-1deg);opacity:.7}50%{transform:rotate(2deg);opacity:1}}@keyframes xl-star-light{0%,100%{opacity:.25}50%{opacity:.9}}
      @media(max-width:560px){.xl-celestial .yg-main{padding:20px 22px}.xl-celestial .yg-copy{max-width:100%}.xl-celestial .yg-stage-header{padding:42px 22px 10px}.xl-celestial .yg-art::after{background:linear-gradient(0deg,#031029 0%,#031029e6 42%,#03102955 75%)}.xl-celestial-art{width:170%;left:-58%;height:80%}.xl-celestial .yg-copy h1{font-size:30px}.xl-celestial .yg-footer{width:calc(100% - 44px)}}
      @media(max-height:560px){.xl-celestial .yg-main{padding-top:8px;padding-bottom:10px}.xl-celestial .yg-eyebrow{margin-bottom:8px}.xl-celestial .yg-copy h1{font-size:28px}.xl-celestial .yg-copy p{margin-top:8px}.xl-celestial .yg-scene-actions{margin-top:10px}.xl-celestial .xl-name{margin-top:8px}.xl-celestial .yg-stage-header{padding-top:36px}.xl-celestial .yg-footer{padding-bottom:14px}}
      @media(prefers-reduced-motion:reduce){.xl-celestial *,.xl-celestial *::before,.xl-celestial *::after{animation:none!important;transition:none!important}}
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
            if (raw.template === 'terminal') prefs.template = 'celestial';
            for (const name of Object.keys(allowed)) if (allowed[name].includes(String(raw[name]))) prefs[name] = String(raw[name]);
            for (const [name, length] of [['message', 48], ['nickname', 24], ['bannerText', 120]]) if (typeof raw[name] === 'string') prefs[name] = raw[name].slice(0, length);
            prefs.bannerEnabled = raw.bannerEnabled === true;
            prefs.interactive = raw.interactive !== false;
            prefs.useWorkshop = raw.useWorkshop !== false;
            prefs.named = raw.named === true || (raw.named === undefined && !!prefs.nickname.trim() && prefs.nickname.trim() !== defaults.nickname);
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
          return state.prefs.bannerEnabled ? h(React.Fragment, null, h('style', null, css + sceneCss), h(BannerView, { preferences: state.prefs })) : null;
        }
        function Surface() {
          const state = useState();
          const ref = React.useRef(null);
          const primary = React.useRef(null);
          const reader = React.useRef(null);
          const decoder = React.useRef(null);
          const importGeneration = React.useRef(0);
          const [draft,setDraft]=React.useState(prefs.nickname);
          const [phase, setPhase] = React.useState(0);
          const [elapsed, setElapsed] = React.useState(0);
          const [imageStatus, setImageStatus] = React.useState('');
          const [media, setMedia] = React.useState('pending');
          const [mediaUrl, setMediaUrl] = React.useState('');
          const [mediaInfo, setMediaInfo] = React.useState('');
          const [reduced, setReduced] = React.useState(false);
          React.useEffect(() => {
            const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
            const sync = () => setReduced(mq.matches);
            sync();
            mq.addEventListener('change', sync);
            return () => mq.removeEventListener('change', sync);
          }, []);
          React.useEffect(() => {
            if (!state.prefs.useWorkshop || reduced) { setMedia('off'); return; }
            let alive = true;
            const url = '/xlnv-media/scene?t=' + Date.now();
            const probe = new Image();
            probe.onload = () => { if (alive) { setMedia('ok'); setMediaUrl(url); setMediaInfo(probe.naturalWidth + '×' + probe.naturalHeight); } };
            probe.onerror = () => { if (alive) setMedia('error'); };
            probe.src = url;
            return () => { alive = false; probe.onload = null; probe.onerror = null; probe.src = ''; };
          }, [state.prefs.useWorkshop, reduced, state.view]);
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
            if (state.view === 'intro') { setDraft(prefs.nickname); setPhase(0); setElapsed(0); }
          }, [state.view, state.run]);
          const automatic = phase >= 2;
          const waiting = phase === 0 && (!state.prefs.named || state.prefs.interactive);
          React.useEffect(() => {
            if (state.view !== 'intro' || phase >= 2 || waiting) return;
            const timer = setTimeout(() => setPhase(current => Math.min(2, current + 1)), 1200);
            return () => clearTimeout(timer);
          }, [state.view, state.run, phase, waiting]);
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
          React.useEffect(() => { if (state.view === 'intro' && phase === 0) primary.current?.focus(); }, [state.view, state.run, phase]);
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
          if (state.view === 'closed') return h('style', null, css + sceneCss);
          const field = (label, control, hint) => h('label', { className: 'yg-field' }, h('span', null, t(label)), control, hint && h('small', null, t(hint)));
          const select = (name, values) => h('select', { value: state.prefs[name], onChange: e => save({ [name]: e.target.value }) }, ...values.map(value => h('option', { key: value, value }, t(name === 'duration' ? 'duration' + value : value))));
          const range = (name, max, unit) => field(name, h(React.Fragment, null, h('input', { type: 'range', min: 0, max, step: 1, value: state.prefs[name], 'aria-label': t(name), 'aria-valuetext': state.prefs[name] + ' ' + unit, onChange: e => save({ [name]: Number(e.target.value) }) }), h('small', null, state.prefs[name] + ' ' + unit)));
          if (state.view === 'settings') return h('div', { className: 'yg-modal', ref, role: 'dialog', tabIndex: -1, 'aria-modal': true, 'aria-labelledby': 'yg-settings-title', 'data-yg-settings-panel': 'personalization', onClick: e => { if (e.target === e.currentTarget) setView('closed'); } }, h('style', null, css + sceneCss), h('section', { className: 'yg-panel' },
            h('div', { className: 'yg-settings-top' }, h('div', null, h('div', { className: 'yg-kicker' }, t('title')), h('h2', { id: 'yg-settings-title' }, t('preferences'))), h('button', { className: 'yg-icon-close', onClick: () => setView('closed'), 'aria-label': t('close') }, '×')), h('p', null, t('settingsIntro')),
            h('h3', { id: 'yg-intro-section' }, t('introSection')), h('fieldset', { className: 'yg-fieldset' }, h('legend', null, t('template')), h('div', { className: 'yg-template-grid' }, ...Object.keys(templates).map(name => h('button', { key: name, type: 'button', className: 'yg-template', 'aria-pressed': state.prefs.template === name, onClick: () => save({ template: name }) }, h('div', { className: 'yg-swatch-art' + (name === 'aurora' ? ' yg-swatch-aurora' : ''), 'aria-hidden': true }, templates[name].glyph), h('strong', null, t(name)), h('small', null, t(name + 'Note')))))),
            h('label', { className: 'yg-switch-row' }, h('span', null, t('mediaToggle')), h('input', { type: 'checkbox', role: 'switch', checked: state.prefs.useWorkshop, 'aria-checked': state.prefs.useWorkshop, onChange: e => save({ useWorkshop: e.target.checked }) })), h('p', { role: 'status' }, t(reduced ? 'mediaReduced' : !state.prefs.useWorkshop ? 'mediaOff' : media === 'ok' ? 'mediaReady' : 'mediaMissing'), media === 'ok' && mediaInfo ? ' (' + mediaInfo + ')' : ''), h('p', null, t('mediaNote')),
            h('div', { className: 'yg-settings-grid' }, field('nickname', h('input', { value: state.prefs.nickname, maxLength: 24, placeholder: defaults.nickname, onChange: e => save({ nickname: e.target.value, named: !!e.target.value.trim() }) }), 'nicknameHint'), field('message', h('input', { value: state.prefs.message, maxLength: 48, placeholder: t('messagePlaceholder'), onChange: e => save({ message: e.target.value }) })), field('duration', select('duration', ['8', '12', '20'])), field('frequency', select('frequency', ['daily', 'always', 'manual'])), field('palette', select('palette', ['violet', 'mint', 'amber']))), h('p', null, t('durationNote')), h('label', { className: 'yg-switch-row' }, h('span', null, t('interactive')), h('input', { type: 'checkbox', role: 'switch', checked: state.prefs.interactive, 'aria-checked': state.prefs.interactive, onChange: e => save({ interactive: e.target.checked }) })), h('p', null, t('interactiveNote')), h('p', null, t('motion')), h('hr', { className: 'yg-divider' }),
            h('h3', { id: 'yg-banner-section' }, t('bannerSection')), h('label', { className: 'yg-switch-row' }, h('span', null, t('bannerEnabled')), h('input', { type: 'checkbox', role: 'switch', checked: state.prefs.bannerEnabled, 'aria-checked': state.prefs.bannerEnabled, onChange: e => save({ bannerEnabled: e.target.checked }) })), h('p', null, t('bannerNote')),
            field('bannerText', h('input', { value: state.prefs.bannerText, maxLength: 120, placeholder: t('bannerDefault'), onChange: e => save({ bannerText: e.target.value }) })), field('bannerImage', h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp,image/gif', onChange: importImage }), 'bannerImageHint'), h('div', { className: 'yg-inline' }, h('p', { role: 'status', className: /Error$/.test(imageStatus) ? 'yg-error' : undefined }, t(imageStatus || (state.prefs.bannerImage ? 'imageReady' : 'imageEmpty'))), state.prefs.bannerImage && h('button', { className: 'yg-button', onClick: () => { cancelImport(); save({ bannerImage: '' }); setImageStatus(''); } }, t('imageRemove'))),
            h('div', { className: 'yg-settings-grid' }, range('bannerBlur', 20, t('unitPx')), range('bannerShade', 85, '%')), h('div', { className: 'yg-banner-preview' }, h(BannerView, { preferences: state.prefs, preview: true })), h('hr', { className: 'yg-divider' }), h('p', { role: 'status', className: state.storageError ? 'yg-error' : undefined }, t(state.storageError ? 'error' : 'saved')), h('div', { className: 'yg-actions' }, h('button', { className: 'yg-button', onClick: () => { prefs = { ...defaults }; try { localStorage.setItem(key, JSON.stringify(prefs)); localStorage.removeItem(key + '-last'); storageError = false; } catch { storageError = true; } setDraft(defaults.nickname); emit(); } }, t('reset')), h('button', { className: 'yg-button', onClick: () => setView('closed') }, t('close')), h('button', { className: 'yg-button yg-button-primary', onClick: () => setView('intro') }, t('replay')))));
          const template = templates[state.prefs.template] || templates.celestial;
          const nickname = state.prefs.nickname.trim() || defaults.nickname;
          const greeting = state.prefs.message.trim() || t('welcome') + ', ' + nickname;
          const progress = Math.min(100, (phase < 2 ? phase : 2 + elapsed / autoDuration * 4) / 6 * 100);
          return h('div', { className: 'yg-stage yg-card-stage ' + template.className + ' yg-' + state.prefs.palette + (phase < 2 ? ' xl-blue' : ''), ref, tabIndex: -1, role: 'dialog', 'aria-modal': true, 'aria-labelledby': 'yg-scene-title', 'aria-describedby': 'yg-progress-note' }, h('style', null, css + sceneCss + cardCss),
            h('div', { className: 'xl-sea-bg', 'aria-hidden': true }),
            h('div', { className: 'yg-card' },
              h('div', { className: 'yg-card-art', 'aria-hidden': true },
                state.prefs.template === 'celestial' && media !== 'ok' && h(CelestialArt),
                state.prefs.template === 'celestial' && state.prefs.useWorkshop && !reduced && media !== 'error' && h('img', { className: 'xl-media', src: mediaUrl || '/xlnv-media/scene', alt: '' }),
                state.prefs.template === 'ocean' && h(FishSea),
                state.prefs.template === 'aurora' && h('div', { className: 'xl-aurora-card' }),
                h('div', { className: 'yg-card-shade' })),
              h('div', { className: 'yg-card-brand' }, h('strong', null, t('title')), h('span', null, ' / ' + t('brand')), h('span', { className: 'yg-silent' }, t('silent'))),
              h('div', { className: 'yg-card-copy' },
                h('div', { className: 'yg-eyebrow' }, '0' + (phase + 1) + ' / 06 · ' + (phase === 1 ? t('sea') : t('tag' + phase))),
                h('h1', { id: 'yg-scene-title', 'aria-live': 'polite' }, phase === 0 ? t(state.prefs.template === 'ocean' ? 'fish' : 'starGreeting') : phase === 1 ? nickname + ' · ' + t(state.prefs.template === 'ocean' ? 'sea' : 'starVoyage') : phase === 5 ? greeting : t('scene' + phase)),
                h('p', null, phase === 0 ? t('localOnly') : phase === 1 ? t('detail2') : t('detail' + phase)),
                waiting && !state.prefs.named && h('label', { className: 'xl-name' }, t('firstName'), h('input', { maxLength: 24, value: draft, placeholder: defaults.nickname, onChange: e => setDraft(e.target.value), onKeyDown: e => { if (e.key === 'Enter' && !e.nativeEvent.isComposing) { e.preventDefault(); primary.current?.click(); } } })),
                h('div', { className: 'yg-waiting' }, t(waiting ? 'waiting' : 'automatic'))),
              h('div', { className: 'yg-card-actions' },
                waiting ? h('button', { className: 'yg-confirm', ref: primary, onClick: () => { if (!prefs.named) save({ nickname: draft.trim() || defaults.nickname, named: true }); setPhase(1); } }, t('login')) : h('button', { onClick: () => setView('closed') }, t('enter')),
                h('button', { className: 'yg-card-skip', onClick: () => setView('closed') }, t('skip'), h('kbd', null, t('esc')))),
              h('div', { className: 'yg-card-progress' },
                h('div', { className: 'yg-progress', role: 'progressbar', 'aria-label': t('progress'), 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(progress), 'aria-valuetext': t(waiting ? 'waiting' : 'automatic') + ' ' + Math.round(progress) + '%' }, h('div', { className: 'yg-progress-fill', style: { width: progress + '%' } })),
                h('p', { className: 'yg-progress-note', id: 'yg-progress-note' }, t('progressNote')))));
        }
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({ name: 'shell.overlay', id: 'yg-startup-surface', order: 80 }, Surface));
        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({ name: 'conversation.composer.dock', id: 'yg-startup-launcher', order: 20 }, Launcher));
        ctx.slots.inject('conversation.input.dock', () => ctx.slots.register({ name: 'conversation.input.dock', id: 'xlnv-chat-banner', order: 30 }, ChatBanner));
      },
    };
  },
});
