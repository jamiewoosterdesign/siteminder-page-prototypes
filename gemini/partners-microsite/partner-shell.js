/* Shared standalone header, routing & helpers for SiteMinder Partners Microsite (/gemini/partners-microsite/) */
(function () {
  var S = window.SMUI, h = React.createElement;
  var H = window.SMUI_HELPERS, M = H.M;

  var PM_BASE = location.pathname.indexOf('/gemini/') !== -1 ? '/gemini/partners-microsite/' : '/partners-microsite/';
  var GEM_BASE = location.pathname.indexOf('/gemini/') !== -1 ? '/gemini/' : '/';

  var LOCAL = {
    '/partner/': PM_BASE,
    '/partner/ways-to-partner/': PM_BASE + 'ways-to-partner.html',
    '/partner/resources-events/': PM_BASE + 'resources-events.html',
    '/partner/apply-contact/': PM_BASE + 'apply-contact.html',
    '/downloads/': GEM_BASE + 'downloads.html',
    '/events/': GEM_BASE + 'events.html',
    '/r/': GEM_BASE + 'blog.html',
    '/case-studies/': GEM_BASE + 'case-studies.html'
  };

  S.setLinkResolver(function (path) {
    if (typeof path !== 'string' || path.charAt(0) !== '/' || path.charAt(1) === '/' || path.indexOf('/gemini/') === 0 || path.indexOf('/partners-microsite/') === 0) return path;
    return LOCAL[path] || ('https://www.siteminder.com' + path);
  });

  /* Official SiteMinder UI kit 20x20 right-facing arrow (never diagonal up-right arrows) */
  function extIcon() {
    return h('svg', { viewBox: '0 0 20 20', width: 20, height: 20, fill: 'none', 'aria-hidden': 'true' },
      h('path', { fill: 'currentColor', d: 'M9.41 3.58a.83.83 0 0 1 1.18 0l5.83 5.83a.83.83 0 0 1 0 1.18l-5.83 5.83a.83.83 0 1 1-1.18-1.18l4.41-4.41H4.17a.83.83 0 0 1 0-1.66h9.65L9.41 4.76a.83.83 0 0 1 0-1.18Z' })
    );
  }

  function chevIcon() {
    return h('svg', { width: 16, height: 16, viewBox: '0 0 20 20', fill: 'none', 'aria-hidden': 'true' },
      h('path', { d: 'M7.5 15l5-5-5-5', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' })
    );
  }

  function topicUrl(topic) {
    return PM_BASE + 'resources-events.html?topic=' + encodeURIComponent(topic) + '#browse';
  }

  function routeUrl(route) {
    return PM_BASE + 'apply-contact.html?route=' + encodeURIComponent(route);
  }

  function getParam(key) {
    try { return new URLSearchParams(location.search).get(key) || ''; } catch (e) { return ''; }
  }

  /* Inject standalone Partner header CSS once */
  if (!document.getElementById('pm-shell-css')) {
    var st = document.createElement('style');
    st.id = 'pm-shell-css';
    st.textContent = [
      '.pm-header { position: sticky; top: 0; z-index: 40; background: rgba(255, 255, 255, 0.94); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border-secondary); font-family: var(--font-body); }',
      '.pm-header-bar { max-width: 1360px; margin: 0 auto; height: 76px; padding: 0 var(--gutter, 60px); display: flex; align-items: center; justify-content: space-between; gap: 24px; box-sizing: border-box; }',
      '.pm-brand { display: inline-flex; align-items: center; gap: 12px; text-decoration: none; color: var(--text-primary); flex-shrink: 0; }',
      '.pm-brand img { height: 24px; width: auto; display: block; }',
      '.pm-brand-sep { width: 1px; height: 20px; background: var(--border-secondary); }',
      '.pm-brand-tag { display: inline-flex; align-items: center; gap: 6px; font: 600 15px/20px var(--font-display); color: var(--text-primary); letter-spacing: -0.01em; }',
      '.pm-brand-dot { width: 7px; height: 7px; border-radius: 999px; background: var(--gradient-partner, linear-gradient(115deg, #8b5cf6 0%, #e11d48 100%)); }',
      '.pm-nav { display: flex; align-items: center; gap: 6px; }',
      '.pm-nav a { padding: 8px 14px; border-radius: 8px; text-decoration: none; font: 500 15px/20px var(--font-body); color: var(--text-secondary); transition: color .15s ease, background .15s ease; white-space: nowrap; }',
      '.pm-nav a:hover { color: var(--text-primary); background: var(--bg-secondary); }',
      '.pm-nav a[aria-current="page"] { color: var(--text-brand-secondary, #006dff); background: var(--bg-brand-secondary, #f0fbff); font-weight: 600; }',
      '.pm-header-actions { display: flex; align-items: center; gap: 12px; flex-shrink: 0; }',
      '.pm-menu-btn { display: none; width: 40px; height: 40px; border-radius: 8px; border: 1px solid var(--border-secondary); background: var(--bg-primary); color: var(--text-primary); align-items: center; justify-content: center; cursor: pointer; }',
      '.pm-mobile-drawer { display: none; border-top: 1px solid var(--border-secondary); background: var(--bg-primary); padding: 16px 24px 24px; flex-direction: column; gap: 8px; }',
      '.pm-mobile-drawer.open { display: flex; }',
      '.pm-mobile-drawer a { padding: 12px 14px; border-radius: 8px; text-decoration: none; font: 500 16px/22px var(--font-body); color: var(--text-secondary); }',
      '.pm-mobile-drawer a[aria-current="page"] { color: var(--text-brand-secondary, #006dff); background: var(--bg-brand-secondary, #f0fbff); font-weight: 600; }',
      '.pm-mobile-drawer .pm-drawer-cta { margin-top: 8px; }',
      '.sm-text-link { display: inline-flex; align-items: center; gap: 4px; }',
      '.pm-event-img { width: 100%; height: auto; display: block; border-radius: var(--radius-2xl, 16px); border: 1px solid var(--border-secondary); }',
      '@media (max-width: 960px) { .pm-header-bar { padding: 0 24px; height: 68px; } .pm-nav, .pm-header-actions .sm-btn { display: none; } .pm-menu-btn { display: inline-flex; } }'
    ].join('\n');
    document.head.appendChild(st);
  }

  function PartnerHeader(props) {
    var active = (props && props.active) || 'home';
    var st = React.useState(false);
    var open = st[0], setOpen = st[1];

    var items = [
      { id: 'home', label: 'Home', href: PM_BASE },
      { id: 'ways', label: 'Ways to Partner', href: PM_BASE + 'ways-to-partner.html' },
      { id: 'resources', label: 'Resources & Events', href: PM_BASE + 'resources-events.html' },
      { id: 'apply', label: 'Apply / Contact', href: PM_BASE + 'apply-contact.html' }
    ];

    return h('header', { className: 'pm-header' },
      h('div', { className: 'pm-header-bar' },
        h('a', { className: 'pm-brand', href: PM_BASE, 'aria-label': 'SiteMinder Partners Home' },
          h('img', { src: M('logos/siteminder-logo-brand.svg'), alt: 'SiteMinder' }),
          h('span', { className: 'pm-brand-sep', 'aria-hidden': 'true' }),
          h('span', { className: 'pm-brand-tag' },
            h('span', { className: 'pm-brand-dot', 'aria-hidden': 'true' }),
            'Partners'
          )
        ),
        h('nav', { className: 'pm-nav', 'aria-label': 'SiteMinder Partners navigation' },
          items.map(function (it) {
            return h('a', {
              key: it.id,
              href: it.href,
              'aria-current': active === it.id ? 'page' : undefined
            }, it.label);
          })
        ),
        h('div', { className: 'pm-header-actions' },
          h(S.Button, {
            hierarchy: 'primary',
            size: 'sm',
            href: 'https://partnerhub.siteminder.com/',
            target: '_blank',
            rel: 'noopener noreferrer',
            iconTrailing: extIcon()
          }, 'Partner Hub'),
          h('button', {
            type: 'button',
            className: 'pm-menu-btn',
            'aria-label': open ? 'Close menu' : 'Open menu',
            'aria-expanded': open ? 'true' : 'false',
            onClick: function () { setOpen(!open); }
          },
            h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' },
              open
                ? [h('path', { key: 'a', d: 'M6 6l12 12' }), h('path', { key: 'b', d: 'M18 6L6 18' })]
                : [h('path', { key: 'a', d: 'M4 7h16' }), h('path', { key: 'b', d: 'M4 12h16' }), h('path', { key: 'c', d: 'M4 17h16' })]
            )
          )
        )
      ),
      h('div', { className: 'pm-mobile-drawer' + (open ? ' open' : '') },
        items.map(function (it) {
          return h('a', {
            key: it.id,
            href: it.href,
            'aria-current': active === it.id ? 'page' : undefined
          }, it.label);
        }),
        h('div', { className: 'pm-drawer-cta' },
          h(S.Button, {
            hierarchy: 'primary',
            size: 'md',
            href: 'https://partnerhub.siteminder.com/',
            target: '_blank',
            rel: 'noopener noreferrer',
            iconTrailing: extIcon()
          }, 'Partner Hub (Sign in)')
        )
      )
    );
  }

  /* Replace any kit-internal Unicode text arrows inside .sm-text-link with crisp SVG chevrons */
  function upgradeKitArrows() {
    document.querySelectorAll('.sm-text-link span[aria-hidden="true"]').forEach(function (sp) {
      if (/[→↗←↓↑]/.test(sp.textContent || '')) {
        sp.innerHTML = '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true" style="display:block"><path d="M7.5 15l5-5-5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      }
    });
  }
  if (typeof MutationObserver !== 'undefined') {
    var mo = new MutationObserver(upgradeKitArrows);
    mo.observe(document.documentElement, { childList: true, subtree: true });
  }
  if (document.readyState !== 'loading') upgradeKitArrows();
  else document.addEventListener('DOMContentLoaded', upgradeKitArrows);

  window.PM_SHELL = {
    PM_BASE: PM_BASE,
    GEM_BASE: GEM_BASE,
    PartnerHeader: PartnerHeader,
    extIcon: extIcon,
    chevIcon: chevIcon,
    topicUrl: topicUrl,
    routeUrl: routeUrl,
    getParam: getParam
  };
})();
