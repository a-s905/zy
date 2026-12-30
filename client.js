window.__ModuleLoader__.load({
  id: '@local/yg-dsh-plugin',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const key = 'yg-startup-preferences-v1';
    const defaults = { frequency: 'daily', message: '', palette: 'violet' };
    const dicts = {
      zh: { title: 'YG 开机动画', subtitle: '为你的下一次构想，留一个开场。', skip: '跳过动画', enter: '进入工作区', welcome: '欢迎回来，YG', first: '连接灵感', second: '让构想开始', third: '一切，由你开启', note: '原创静音开场 · 动画进度', preferences: '开场设置', close: '关闭', replay: '重播动画', frequency: '自动播放', daily: '每天一次', always: '每次打开页面', manual: '仅手动重播', message: '欢迎语', palette: '视觉配色', violet: '蓝紫极光', mint: '青绿极光', saved: '偏好自动保存在当前浏览器，不跨设备同步。', error: '浏览器未保存偏好，本次页面内仍然生效。', motion: '跟随系统的减少动态效果设置。', brand: 'YG · 个人工作空间' },
      en: { title: 'YG startup', subtitle: 'An opening for your next idea.', skip: 'Skip animation', enter: 'Enter workspace', welcome: 'Welcome back, YG', first: 'Connect inspiration', second: 'Let ideas begin', third: 'It starts with you', note: 'Original silent intro · Animation progress', preferences: 'Intro preferences', close: 'Close', replay: 'Replay intro', frequency: 'Auto playback', daily: 'Once a day', always: 'Every page load', manual: 'Manual only', message: 'Welcome message', palette: 'Color palette', violet: 'Violet aurora', mint: 'Mint aurora', saved: 'Preferences save in this browser only and do not sync.', error: 'Browser storage is unavailable. Changes apply to this page only.', motion: 'Respects your system reduced-motion preference.', brand: 'YG · PERSONAL WORKSPACE' },
    };
    const css = `
      .yg-launch{border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;padding:4px 8px;cursor:pointer;border-radius:6px}
      .yg-launch:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
      .yg-modal{position:fixed;inset:0;z-index:300;pointer-events:auto;display:grid;place-items:center;padding:24px;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary)}
      .yg-panel{box-sizing:border-box;width:min(480px,100%);max-height:90dvh;overflow:auto;padding:28px;border:1px solid var(--dsw-alias-border-l2);border-radius:20px;background:var(--dsw-alias-bg-layer-1);font:14px/1.6 system-ui,sans-serif}
      .yg-panel h2{font-size:22px;margin:0 0 6px}.yg-panel p{color:var(--dsw-alias-label-secondary);font-size:12px}.yg-field{display:grid;gap:7px;margin:18px 0}.yg-field input,.yg-field select,.yg-button{box-sizing:border-box;font:inherit;border:1px solid var(--dsw-alias-border-l2);border-radius:9px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);padding:9px 12px;width:100%}.yg-actions{display:flex;gap:10px;margin-top:24px}.yg-button{cursor:pointer;width:auto;flex:1}.yg-button-primary{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary)}
      .yg-panel :focus-visible,.yg-launch:focus-visible,.yg-stage button:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:4px}
      .yg-stage{position:fixed;inset:0;z-index:301;pointer-events:auto;overflow:hidden;background:#080c19;color:#f2f5ff;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:system-ui,sans-serif;--yg-a:#7a76ff;--yg-b:#63baff}
      .yg-stage.yg-mint{--yg-a:#49d5b3;--yg-b:#70cfee}.yg-stage::before{content:'';position:absolute;inset:-30%;background:radial-gradient(ellipse at 32% 45%,color-mix(in srgb,var(--yg-a) 20%,transparent),transparent 42%),radial-gradient(ellipse at 70% 55%,color-mix(in srgb,var(--yg-b) 13%,transparent),transparent 40%);animation:yg-drift 7s ease-in-out infinite alternate;pointer-events:none}
      .yg-grain{position:absolute;inset:0;background-image:linear-gradient(#ffffff04 1px,transparent 1px),linear-gradient(90deg,#ffffff04 1px,transparent 1px);background-size:64px 64px;mask-image:radial-gradient(ellipse,#000,transparent 70%);pointer-events:none}
      .yg-top{position:absolute;top:max(28px,env(safe-area-inset-top));left:32px;font:11px ui-monospace,monospace;letter-spacing:3px;color:#abb7d2}.yg-skip{position:absolute;right:28px;top:22px;border:1px solid #ffffff30;border-radius:24px;color:#dbe4ff;background:#ffffff09;padding:9px 18px;cursor:pointer;font:12px system-ui,sans-serif}
      .yg-orbit{position:relative;width:230px;height:230px;display:grid;place-items:center;margin-bottom:26px}.yg-orbit::before,.yg-orbit::after{content:'';position:absolute;inset:0;border:1px solid #ffffff16;border-radius:50%;transform:rotate(-25deg) scaleY(.65)}.yg-orbit::after{inset:15px;border-color:var(--yg-a);opacity:.55;transform:rotate(35deg) scaleY(.8);animation:yg-orbit 14s linear infinite}.yg-mark{font-size:86px;font-weight:750;letter-spacing:-9px;padding-right:9px;line-height:1;background:linear-gradient(135deg,#fff 25%,var(--yg-b));background-clip:text;color:transparent}
      .yg-copy{position:relative;text-align:center;max-width:min(680px,85vw)}.yg-eyebrow{font:11px ui-monospace,monospace;letter-spacing:5px;color:var(--yg-b);margin-bottom:14px}.yg-copy h1{font-size:clamp(28px,5vw,52px);font-weight:500;letter-spacing:2px;line-height:1.3;margin:0;overflow-wrap:anywhere;animation:yg-in .65s ease both}.yg-copy p{font-size:14px;color:#a1aec9;letter-spacing:2px;min-height:24px;margin:18px 0 0;animation:yg-in .8s ease both}
      .yg-bottom{position:absolute;bottom:max(34px,env(safe-area-inset-bottom));width:min(360px,75vw)}.yg-progress{height:2px;background:#ffffff16;overflow:hidden}.yg-progress span{display:block;height:100%;background:linear-gradient(90deg,var(--yg-a),var(--yg-b));transition:width .15s linear}.yg-caption{display:flex;justify-content:space-between;font:10px ui-monospace,monospace;color:#91a0c0;margin-top:12px;gap:10px}.yg-enter{margin-top:24px;padding:9px 22px;border:1px solid #ffffff35;color:#f2f5ff;background:#ffffff09;border-radius:24px;cursor:pointer}
      @keyframes yg-in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}@keyframes yg-drift{to{transform:translate(4%,3%) rotate(8deg)}}@keyframes yg-orbit{to{transform:rotate(395deg) scaleY(.8)}}
      @media(max-height:680px){.yg-orbit{width:18vh;height:18vh;margin-bottom:10px}.yg-mark{font-size:10vh;letter-spacing:-.08em}.yg-copy h1{font-size:clamp(18px,4vh,30px)}.yg-copy p,.yg-enter{margin-top:8px}.yg-bottom{bottom:12px}}
      @media(prefers-reduced-motion:reduce){.yg-stage *,.yg-stage::before,.yg-stage *::before,.yg-stage *::after{animation:none!important;transition:none!important}}
      @media(max-width:540px){.yg-top{left:20px;font-size:9px;letter-spacing:1px}.yg-skip{right:16px}.yg-orbit{width:180px;height:180px}.yg-mark{font-size:72px}.yg-modal{padding:14px}.yg-panel{padding:22px}}
    `;
    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register('ygStartup', 'zh', dicts.zh));
        ctx.effect(() => ctx.locale.register('ygStartup', 'en', dicts.en));
        const t = ctx.locale.bind('ygStartup');
        let prefs = { ...defaults };
        let storageError = false;
        try {
          const raw = JSON.parse(localStorage.getItem(key) || '{}');
          if (['daily', 'always', 'manual'].includes(raw.frequency)) prefs.frequency = raw.frequency;
          if (['violet', 'mint'].includes(raw.palette)) prefs.palette = raw.palette;
          if (typeof raw.message === 'string') prefs.message = raw.message.slice(0, 48);
        } catch { storageError = true; }
        const listeners = new Set();
        let view = 'closed';
        let snapshot = { view, prefs, storageError };
        const emit = () => { snapshot = { view, prefs, storageError }; listeners.forEach(fn => fn()); };
        const subscribe = fn => { listeners.add(fn); return () => listeners.delete(fn); };
        const setView = next => { view = next; emit(); };
        const save = delta => {
          prefs = { ...prefs, ...delta };
          try { localStorage.setItem(key, JSON.stringify(prefs)); storageError = false; } catch { storageError = true; }
          emit();
        };
        let autoConsidered = false;
        function useState() {
          React.useSyncExternalStore(fn => ctx.locale.subscribe(fn), () => ctx.locale.getSnapshot());
          return React.useSyncExternalStore(subscribe, () => snapshot);
        }
        function Launcher() {
          useState();
          return h('button', { className: 'yg-launch', onClick: () => setView('settings'), title: t('preferences') }, t('title'));
        }
        function Surface() {
          const state = useState();
          const ref = React.useRef(null);
          const [elapsed, setElapsed] = React.useState(0);
          React.useEffect(() => {
            if (autoConsidered) return;
            autoConsidered = true;
            const today = new Date().toLocaleDateString('en-CA');
            let last = '';
            try { last = localStorage.getItem(key + '-last'); } catch { /* Optional presentation state. */ }
            if (prefs.frequency === 'always' || (prefs.frequency === 'daily' && last !== today)) {
              try { localStorage.setItem(key + '-last', today); } catch { storageError = true; }
              setView('intro');
            }
          }, []);
          React.useLayoutEffect(() => {
            if (state.view !== 'intro') return;
            setElapsed(0);
            const start = performance.now();
            const timer = setInterval(() => setElapsed(Math.min(6000, performance.now() - start)), 100);
            const end = setTimeout(() => setView('closed'), 6300);
            return () => { clearInterval(timer); clearTimeout(end); };
          }, [state.view]);
          React.useEffect(() => {
            if (state.view === 'closed') return;
            const previous = document.activeElement;
            const root = ref.current;
            const controls = () => Array.from(root.querySelectorAll('button,input,select'));
            controls()[0]?.focus();
            const handleKey = event => {
              if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); setView('closed'); }
              if (event.key === 'Tab') {
                const items = controls(); const first = items[0]; const last = items[items.length - 1];
                if (!root.contains(document.activeElement) || (event.shiftKey && document.activeElement === first)) { event.preventDefault(); (event.shiftKey ? last : first)?.focus(); }
                else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
              }
            };
            document.addEventListener('keydown', handleKey, true);
            return () => { document.removeEventListener('keydown', handleKey, true); if (previous?.isConnected) previous.focus(); };
          }, [state.view]);
          if (state.view === 'closed') return h('style', null, css);
          const field = (label, control) => h('label', { className: 'yg-field' }, h('span', null, t(label)), control);
          const select = (name, values) => h('select', { value: state.prefs[name], onChange: e => save({ [name]: e.target.value }) }, ...values.map(value => h('option', { key: value, value }, t(value))));
          if (state.view === 'settings') return h('div', { className: 'yg-modal', ref, role: 'dialog', 'aria-modal': true, 'aria-labelledby': 'yg-settings-title' },
            h('style', null, css), h('section', { className: 'yg-panel' }, h('h2', { id: 'yg-settings-title' }, t('preferences')), h('p', null, t('subtitle')),
              field('message', h('input', { value: state.prefs.message, maxLength: 48, placeholder: t('welcome'), onChange: e => save({ message: e.target.value }) })),
              field('frequency', select('frequency', ['daily', 'always', 'manual'])), field('palette', select('palette', ['violet', 'mint'])),
              h('p', { role: 'status' }, t(state.storageError ? 'error' : 'saved')), h('p', null, t('motion')),
              h('div', { className: 'yg-actions' }, h('button', { className: 'yg-button', onClick: () => setView('closed') }, t('close')), h('button', { className: 'yg-button yg-button-primary', onClick: () => setView('intro') }, t('replay')))));
          const phase = Math.min(2, Math.floor(elapsed / 2000));
          const titles = [t('first'), t('second'), state.prefs.message.trim() || t('welcome')];
          return h('div', { className: 'yg-stage' + (state.prefs.palette === 'mint' ? ' yg-mint' : ''), ref, role: 'dialog', 'aria-modal': true, 'aria-label': t('title') },
            h('style', null, css), h('div', { className: 'yg-grain', 'aria-hidden': true }), h('div', { className: 'yg-top' }, t('brand')),
            h('button', { className: 'yg-skip', onClick: () => setView('closed') }, t('skip') + ' · Esc'),
            h('div', { className: 'yg-orbit', 'aria-hidden': true }, h('div', { className: 'yg-mark' }, 'YG')),
            h('div', { className: 'yg-copy', key: phase }, h('div', { className: 'yg-eyebrow' }, '0' + (phase + 1) + ' / 03'), h('h1', null, titles[phase]), h('p', null, phase === 2 ? t('third') : t('subtitle'))),
            h('button', { className: 'yg-enter', onClick: () => setView('closed') }, t('enter')),
            h('div', { className: 'yg-bottom' }, h('div', { className: 'yg-progress', role: 'progressbar', 'aria-label': t('note'), 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(elapsed / 60) }, h('span', { style: { width: (elapsed / 60) + '%' } })), h('div', { className: 'yg-caption' }, h('span', null, t('note')), h('span', null, Math.round(elapsed / 60) + '%'))));
        }
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({ name: 'shell.overlay', id: 'yg-startup-surface', order: 80 }, Surface));
        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({ name: 'conversation.composer.dock', id: 'yg-startup-launcher', order: 20 }, Launcher));
      },
    };
  },
});
