(function () {

  const SCALE = 4;

  // color palette
  const colors = {
    red: '#ef4444', blue: '#3b82f6', green: '#22c55e',
    yellow: '#eab308', orange: '#f97316', purple: '#a855f7',
    pink: '#ec4899', gray: '#6b7280', white: '#ffffff',
    black: '#000000', transparent: 'transparent',
    slate: '#64748b', zinc: '#71717a', indigo: '#6366f1',
    teal: '#14b8a6', cyan: '#06b6d4', lime: '#84cc16',
    amber: '#f59e0b', rose: '#f43f5e',
  };

  const fontSizes = {
    xs: '12px', sm: '14px', base: '16px', md: '16px',
    lg: '18px', xl: '20px', '2xl': '24px', '3xl': '30px', '4xl': '36px',
  };

  // breakpoints for responsive utilities
  const breakpoints = { sm: 640, md: 768, lg: 1024, xl: 1280 };

  // inject keyframes once for animate-* utilities
  function injectKeyframes() {
    if (document.getElementById('chai-keyframes')) return;
    const style = document.createElement('style');
    style.id = 'chai-keyframes';
    style.textContent = `
      @keyframes chai-spin    { to { transform: rotate(360deg); } }
      @keyframes chai-ping    { 75%,100% { transform: scale(2); opacity: 0; } }
      @keyframes chai-pulse   { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }
      @keyframes chai-bounce  {
        0%,100% { transform: translateY(0); animation-timing-function: cubic-bezier(0.8,0,1,1); }
        50%     { transform: translateY(-20%); animation-timing-function: cubic-bezier(0,0,0.2,1); }
      }
      @keyframes chai-fade-in { from { opacity: 0; } to { opacity: 1; } }
      @keyframes chai-slide-up { from { transform: translateY(16px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
    `;
    document.head.appendChild(style);
  }

  function resolveColor(val) {
    if (colors[val]) return colors[val];
    // support chai-bg-[#hexcode] or chai-bg-[var(--custom)]
    if (val.startsWith('[') && val.endsWith(']')) return val.slice(1, -1);
    return val;
  }

  function pv(val) {
    const n = parseFloat(val);
    return isNaN(n) ? null : n * SCALE + 'px';
  }

  // ─── RULES MAP ───────────────────────────────────────────────
  // each key maps to a function that returns a style object
  // NOTE: chai-mx-auto is a known edge case — handled separately below
  const rules = {

    // spacing
    'p':   v => { const s = pv(v); return s ? { padding: s } : null },
    'px':  v => { const s = pv(v); return s ? { paddingLeft: s, paddingRight: s } : null },
    'py':  v => { const s = pv(v); return s ? { paddingTop: s, paddingBottom: s } : null },
    'pt':  v => { const s = pv(v); return s ? { paddingTop: s } : null },
    'pb':  v => { const s = pv(v); return s ? { paddingBottom: s } : null },
    'pl':  v => { const s = pv(v); return s ? { paddingLeft: s } : null },
    'pr':  v => { const s = pv(v); return s ? { paddingRight: s } : null },
    'm':   v => { const s = pv(v); return s ? { margin: s } : null },
    'mx':  v => {
      if (v === 'auto') return { marginLeft: 'auto', marginRight: 'auto' };
      const s = pv(v); return s ? { marginLeft: s, marginRight: s } : null;
    },
    'my':  v => { const s = pv(v); return s ? { marginTop: s, marginBottom: s } : null },
    'mt':  v => { const s = pv(v); return s ? { marginTop: s } : null },
    'mb':  v => { const s = pv(v); return s ? { marginBottom: s } : null },
    'ml':  v => v === 'auto' ? { marginLeft: 'auto' } : (pv(v) ? { marginLeft: pv(v) } : null),
    'mr':  v => v === 'auto' ? { marginRight: 'auto' } : (pv(v) ? { marginRight: pv(v) } : null),
    'gap': v => { const s = pv(v); return s ? { gap: s } : null },
    'gap-x': v => { const s = pv(v); return s ? { columnGap: s } : null },
    'gap-y': v => { const s = pv(v); return s ? { rowGap: s } : null },

    // colors
    'bg':   v => ({ backgroundColor: resolveColor(v) }),
    'text': v => {
      if (fontSizes[v]) return { fontSize: fontSizes[v] };
      return { color: resolveColor(v) };
    },
    'border-color': v => ({ borderColor: resolveColor(v) }),

    // typography
    'font': v => {
      const map = {
        bold: { fontWeight: 'bold' }, semibold: { fontWeight: '600' },
        normal: { fontWeight: 'normal' }, italic: { fontStyle: 'italic' },
        mono: { fontFamily: 'monospace' }, sans: { fontFamily: 'sans-serif' },
      };
      return map[v] || null;
    },
    'tracking': v => {
      const map = { tight: '-0.05em', normal: '0', wide: '0.05em', wider: '0.1em', widest: '0.2em' };
      return map[v] ? { letterSpacing: map[v] } : null;
    },
    'leading': v => {
      const map = { none: '1', tight: '1.25', snug: '1.375', normal: '1.5', relaxed: '1.625', loose: '2' };
      return map[v] ? { lineHeight: map[v] } : null;
    },
    'line-clamp': v => ({
      display: '-webkit-box',
      WebkitLineClamp: v,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden',
    }),

    // zero-value text align (handled via full-key match below too)
    'text-center':    () => ({ textAlign: 'center' }),
    'text-left':      () => ({ textAlign: 'left' }),
    'text-right':     () => ({ textAlign: 'right' }),
    'text-justify':   () => ({ textAlign: 'justify' }),

    // text decoration / transform
    'uppercase':    () => ({ textTransform: 'uppercase' }),
    'lowercase':    () => ({ textTransform: 'lowercase' }),
    'capitalize':   () => ({ textTransform: 'capitalize' }),
    'underline':    () => ({ textDecoration: 'underline' }),
    'line-through': () => ({ textDecoration: 'line-through' }),
    'no-underline': () => ({ textDecoration: 'none' }),
    'italic':       () => ({ fontStyle: 'italic' }),
    'not-italic':   () => ({ fontStyle: 'normal' }),
    'truncate':     () => ({ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }),
    'break-words':  () => ({ wordBreak: 'break-word' }),
    'break-all':    () => ({ wordBreak: 'break-all' }),
    'whitespace-nowrap':  () => ({ whiteSpace: 'nowrap' }),
    'whitespace-normal':  () => ({ whiteSpace: 'normal' }),

    // borders
    'border':       () => ({ border: '1px solid #d1d5db' }),
    'border-t':     () => ({ borderTop: '1px solid #d1d5db' }),
    'border-b':     () => ({ borderBottom: '1px solid #d1d5db' }),
    'border-l':     () => ({ borderLeft: '1px solid #d1d5db' }),
    'border-r':     () => ({ borderRight: '1px solid #d1d5db' }),
    'border-none':  () => ({ border: 'none' }),
    'border-2':     () => ({ border: '2px solid #d1d5db' }),
    'border-4':     () => ({ border: '4px solid #d1d5db' }),
    'rounded':      () => ({ borderRadius: '6px' }),
    'rounded-sm':   () => ({ borderRadius: '3px' }),
    'rounded-md':   () => ({ borderRadius: '8px' }),
    'rounded-lg':   () => ({ borderRadius: '12px' }),
    'rounded-xl':   () => ({ borderRadius: '16px' }),
    'rounded-2xl':  () => ({ borderRadius: '20px' }),
    'rounded-full': () => ({ borderRadius: '9999px' }),
    'rounded-none': () => ({ borderRadius: '0' }),
    'outline-none': () => ({ outline: 'none' }),
    'ring': () => ({ boxShadow: '0 0 0 3px rgba(59,130,246,0.5)' }),

    // layout / display
    'flex':          () => ({ display: 'flex' }),
    'block':         () => ({ display: 'block' }),
    'inline':        () => ({ display: 'inline' }),
    'inline-flex':   () => ({ display: 'inline-flex' }),
    'inline-block':  () => ({ display: 'inline-block' }),
    'grid':          () => ({ display: 'grid' }),
    'hidden':        () => ({ display: 'none' }),
    'flex-col':      () => ({ flexDirection: 'column' }),
    'flex-row':      () => ({ flexDirection: 'row' }),
    'flex-wrap':     () => ({ flexWrap: 'wrap' }),
    'flex-nowrap':   () => ({ flexWrap: 'nowrap' }),
    'flex-1':        () => ({ flex: '1 1 0%' }),
    'flex-auto':     () => ({ flex: '1 1 auto' }),
    'flex-none':     () => ({ flex: 'none' }),
    'flex-shrink-0': () => ({ flexShrink: '0' }),
    'flex-grow':     () => ({ flexGrow: '1' }),
    'items-center':  () => ({ alignItems: 'center' }),
    'items-start':   () => ({ alignItems: 'flex-start' }),
    'items-end':     () => ({ alignItems: 'flex-end' }),
    'items-stretch': () => ({ alignItems: 'stretch' }),
    'self-center':   () => ({ alignSelf: 'center' }),
    'self-start':    () => ({ alignSelf: 'flex-start' }),
    'self-end':      () => ({ alignSelf: 'flex-end' }),
    'justify-center':  () => ({ justifyContent: 'center' }),
    'justify-between': () => ({ justifyContent: 'space-between' }),
    'justify-around':  () => ({ justifyContent: 'space-around' }),
    'justify-end':     () => ({ justifyContent: 'flex-end' }),
    'justify-start':   () => ({ justifyContent: 'flex-start' }),
    'grid-cols': v => ({ gridTemplateColumns: `repeat(${v}, minmax(0, 1fr))` }),
    'col-span':  v => ({ gridColumn: `span ${v} / span ${v}` }),

    // sizing
    'w':     v => v === 'full' ? { width: '100%' } : v === 'auto' ? { width: 'auto' } : v === 'screen' ? { width: '100vw' } : { width: pv(v) || v },
    'h':     v => v === 'full' ? { height: '100%' } : v === 'auto' ? { height: 'auto' } : v === 'screen' ? { height: '100vh' } : { height: pv(v) || v },
    'min-w': v => ({ minWidth: v === 'full' ? '100%' : pv(v) || v }),
    'max-w': v => ({ maxWidth: v === 'full' ? '100%' : pv(v) || v }),
    'min-h': v => ({ minHeight: v === 'full' ? '100%' : v === 'screen' ? '100vh' : pv(v) || v }),
    'max-h': v => ({ maxHeight: v === 'full' ? '100%' : v === 'screen' ? '100vh' : pv(v) || v }),

    // position
    'relative': () => ({ position: 'relative' }),
    'absolute': () => ({ position: 'absolute' }),
    'fixed':    () => ({ position: 'fixed' }),
    'sticky':   () => ({ position: 'sticky' }),
    'static':   () => ({ position: 'static' }),
    'inset-0':  () => ({ top: '0', right: '0', bottom: '0', left: '0' }),
    'top':    v => ({ top: pv(v) || v }),
    'bottom': v => ({ bottom: pv(v) || v }),
    'left':   v => ({ left: pv(v) || v }),
    'right':  v => ({ right: pv(v) || v }),
    'z':      v => ({ zIndex: v }),

    // overflow
    'overflow-hidden': () => ({ overflow: 'hidden' }),
    'overflow-auto':   () => ({ overflow: 'auto' }),
    'overflow-scroll': () => ({ overflow: 'scroll' }),
    'overflow-visible':() => ({ overflow: 'visible' }),
    'overflow-x-auto': () => ({ overflowX: 'auto' }),
    'overflow-y-auto': () => ({ overflowY: 'auto' }),

    // effects
    'shadow':    () => ({ boxShadow: '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.08)' }),
    'shadow-sm': () => ({ boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }),
    'shadow-md': () => ({ boxShadow: '0 4px 6px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.06)' }),
    'shadow-lg': () => ({ boxShadow: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)' }),
    'shadow-xl': () => ({ boxShadow: '0 20px 25px rgba(0,0,0,0.1), 0 10px 10px rgba(0,0,0,0.04)' }),
    'shadow-none': () => ({ boxShadow: 'none' }),
    'opacity': v => ({ opacity: parseFloat(v) / 100 }),

    // transitions & animations
    'transition':        () => ({ transition: 'all 0.2s ease' }),
    'transition-colors': () => ({ transition: 'color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease' }),
    'transition-transform': () => ({ transition: 'transform 0.2s ease' }),
    'duration-150': () => ({ transitionDuration: '150ms' }),
    'duration-200': () => ({ transitionDuration: '200ms' }),
    'duration-300': () => ({ transitionDuration: '300ms' }),
    'duration-500': () => ({ transitionDuration: '500ms' }),
    'ease-in':      () => ({ transitionTimingFunction: 'ease-in' }),
    'ease-out':     () => ({ transitionTimingFunction: 'ease-out' }),
    'ease-in-out':  () => ({ transitionTimingFunction: 'ease-in-out' }),
    'animate-spin':    () => ({ animation: 'chai-spin 1s linear infinite' }),
    'animate-ping':    () => ({ animation: 'chai-ping 1s cubic-bezier(0,0,0.2,1) infinite' }),
    'animate-pulse':   () => ({ animation: 'chai-pulse 2s cubic-bezier(0.4,0,0.6,1) infinite' }),
    'animate-bounce':  () => ({ animation: 'chai-bounce 1s infinite' }),
    'animate-fade-in': () => ({ animation: 'chai-fade-in 0.4s ease both' }),
    'animate-slide-up':() => ({ animation: 'chai-slide-up 0.4s ease both' }),
    'animate-none':    () => ({ animation: 'none' }),

    // transforms
    'scale':     v => ({ transform: `scale(${parseFloat(v) / 100})` }),
    'rotate':    v => ({ transform: `rotate(${v}deg)` }),
    'translate-x': v => ({ transform: `translateX(${pv(v)})` }),
    'translate-y': v => ({ transform: `translateY(${pv(v)})` }),

    // misc
    'cursor-pointer':  () => ({ cursor: 'pointer' }),
    'cursor-default':  () => ({ cursor: 'default' }),
    'cursor-not-allowed': () => ({ cursor: 'not-allowed' }),
    'select-none':     () => ({ userSelect: 'none' }),
    'select-text':     () => ({ userSelect: 'text' }),
    'pointer-events-none': () => ({ pointerEvents: 'none' }),
    'resize':          () => ({ resize: 'both' }),
    'resize-none':     () => ({ resize: 'none' }),
    'appearance-none': () => ({ appearance: 'none' }),
    'object-cover':    () => ({ objectFit: 'cover' }),
    'object-contain':  () => ({ objectFit: 'contain' }),
    'aspect-square':   () => ({ aspectRatio: '1 / 1' }),
    'aspect-video':    () => ({ aspectRatio: '16 / 9' }),
    'sr-only': () => ({
      position: 'absolute', width: '1px', height: '1px',
      padding: '0', margin: '-1px', overflow: 'hidden',
      clip: 'rect(0,0,0,0)', whiteSpace: 'nowrap', border: '0',
    }),
    'not-sr-only': () => ({
      position: 'static', width: 'auto', height: 'auto',
      padding: '0', margin: '0', overflow: 'visible',
      clip: 'auto', whiteSpace: 'normal',
    }),

    // dark mode (applied only when dark mode is active)
    'dark-bg':   v => null, // handled separately in applyDark
    'dark-text': v => null,
  };

  // ─── PARSE AND APPLY ONE CLASS ───────────────────────────────
  function applyClass(el, cls, styleOverride) {
    const target = styleOverride || el.style;
    const raw = cls.slice(5); // strip 'chai-'

    // zero-dash full-key match (e.g. chai-flex, chai-hidden, chai-truncate)
    if (rules[raw]) {
      const s = rules[raw]();
      if (s) Object.assign(target, s);
      return true;
    }

    const dash = raw.indexOf('-');
    if (dash === -1) return false;

    const prop = raw.slice(0, dash);
    const val  = raw.slice(dash + 1);

    // multi-word full-key match (e.g. chai-text-center, chai-flex-col)
    if (rules[raw]) {
      const s = rules[raw]();
      if (s) Object.assign(target, s);
      return true;
    }

    if (rules[prop]) {
      const s = rules[prop](val);
      if (s) Object.assign(target, s);
      return true;
    }

    return false;
  }

  // ─── HOVER STATES ─────────────────────────────────────────────
  // chai-hover-bg-blue applies chai-bg-blue on mouseenter
  function setupHover(el, cls) {
    const inner = cls.slice(11); // strip 'chai-hover-'
    const hoverCls = 'chai-' + inner;

    // store original values before hover
    const tempEl = document.createElement('div');
    applyClass(tempEl, hoverCls);
    const hoverProps = Object.keys(tempEl.style).filter(k => tempEl.style[k]);

    const originals = {};
    hoverProps.forEach(p => { originals[p] = el.style[p] || ''; });

    el.addEventListener('mouseenter', () => applyClass(el, hoverCls));
    el.addEventListener('mouseleave', () => {
      hoverProps.forEach(p => { el.style[p] = originals[p]; });
    });
  }

  // ─── FOCUS STATES ─────────────────────────────────────────────
  function setupFocus(el, cls) {
    const inner = cls.slice(11); // strip 'chai-focus-'
    const focusCls = 'chai-' + inner;
    const tempEl = document.createElement('div');
    applyClass(tempEl, focusCls);
    const focusProps = Object.keys(tempEl.style).filter(k => tempEl.style[k]);
    const originals = {};
    focusProps.forEach(p => { originals[p] = el.style[p] || ''; });
    el.addEventListener('focus', () => applyClass(el, focusCls));
    el.addEventListener('blur',  () => { focusProps.forEach(p => { el.style[p] = originals[p]; }); });
  }

  // ─── DARK MODE ────────────────────────────────────────────────
  const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  function applyDarkClass(el, cls) {
    // chai-dark-bg-black → apply chai-bg-black only if dark mode
    if (!isDark) return;
    const inner = cls.slice(10); // strip 'chai-dark-'
    applyClass(el, 'chai-' + inner);
  }

  // ─── RESPONSIVE ───────────────────────────────────────────────
  // chai-md-p-6 → apply chai-p-6 only when window width >= 768
  const responsiveQueue = []; // { el, bp, cls, props }

  function applyResponsive() {
    const w = window.innerWidth;

    // reset all responsive-controlled props first
    responsiveQueue.forEach(({ el, props }) => {
      if (props) props.forEach(p => { el.style[p] = ''; });
    });

    // re-apply in breakpoint order so larger bp wins
    const bpOrder = ['sm', 'md', 'lg', 'xl'];
    bpOrder.forEach(bp => {
      responsiveQueue
        .filter(item => item.bp === bp && w >= breakpoints[bp])
        .forEach(({ el, cls }) => applyClass(el, 'chai-' + cls));
    });
  }

  // ─── GROUP HOVER ──────────────────────────────────────────────
  // Called AFTER we've collected groupHoverMap in the main pass
  // groupHoverMap: Map<groupEl, Array<{child, inner, props, originals}>>
  function setupGroupHover(groupHoverMap) {
    groupHoverMap.forEach((entries, group) => {
      group.addEventListener('mouseenter', () => {
        entries.forEach(({ child, inner }) => applyClass(child, inner));
      });
      group.addEventListener('mouseleave', () => {
        entries.forEach(({ child, props, originals }) => {
          props.forEach(p => { child.style[p] = originals[p]; });
        });
      });
    });
  }

  // ─── MAIN RUN ─────────────────────────────────────────────────
  function run() {
    injectKeyframes();

    const allEls = Array.from(document.querySelectorAll('*'));

    // PASS 1 — collect group parents and group-hover children
    // We do this BEFORE removing any classes so nothing is lost
    const groupEls = allEls.filter(el => el.classList.contains('chai-group'));
    // Map<groupEl → [{child, inner, props, originals}]>
    const groupHoverMap = new Map();

    groupEls.forEach(group => {
      const entries = [];
      group.querySelectorAll('*').forEach(child => {
        // snapshot classes as array — classList is live so iterate a copy
        Array.from(child.classList).forEach(cls => {
          if (!cls.startsWith('chai-group-hover-')) return;
          const inner = 'chai-' + cls.slice(17); // e.g. 'chai-bg-blue'
          const tempEl = document.createElement('div');
          applyClass(tempEl, inner);
          const props = Array.from(tempEl.style).filter(k => tempEl.style[k]);
          const originals = {};
          props.forEach(p => { originals[p] = child.style[p] || ''; });
          entries.push({ child, inner, props, originals });
        });
      });
      groupHoverMap.set(group, entries);
    });

    // PASS 2 — process every element normally
    allEls.forEach(el => {
      const toRemove = [];

      Array.from(el.classList).forEach(cls => {
        if (!cls.startsWith('chai-')) return;

        // skip — already handled via groupHoverMap
        if (cls === 'chai-group' || cls.startsWith('chai-group-hover-')) {
          toRemove.push(cls);
          return;
        }

        // hover states
        if (cls.startsWith('chai-hover-')) {
          setupHover(el, cls);
          toRemove.push(cls);
          return;
        }

        // focus states
        if (cls.startsWith('chai-focus-')) {
          setupFocus(el, cls);
          toRemove.push(cls);
          return;
        }

        // dark mode
        if (cls.startsWith('chai-dark-')) {
          applyDarkClass(el, cls);
          toRemove.push(cls);
          return;
        }

        // responsive — chai-sm-*, chai-md-*, chai-lg-*, chai-xl-*
        const bpMatch = cls.match(/^chai-(sm|md|lg|xl)-(.+)$/);
        if (bpMatch) {
          // resolve which CSS props this class touches so we can reset them later
          const tempEl = document.createElement('div');
          applyClass(tempEl, 'chai-' + bpMatch[2]);
          const props = Array.from(tempEl.style).filter(k => tempEl.style[k]);
          responsiveQueue.push({ el, bp: bpMatch[1], cls: bpMatch[2], props });
          toRemove.push(cls);
          return;
        }

        // normal utility class
        applyClass(el, cls);
        toRemove.push(cls);
      });

      toRemove.forEach(c => el.classList.remove(c));
    });

    // PASS 3 — wire up group hover listeners
    setupGroupHover(groupHoverMap);

    // responsive — apply once on load + recalculate on resize
    applyResponsive();
    window.addEventListener('resize', applyResponsive);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }

})();
