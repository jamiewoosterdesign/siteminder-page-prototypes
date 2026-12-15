/* SiteMinder Partner Microsite: shared shell, data and the five reusable patterns (window.PM).
   Built only from the SiteMinder UI kit (window.SMUI + window.SMUI_HELPERS) and its tokens. Load it after smui.js:
     <script src="/claude/partners-microsite/shared.js"></script>
   Pages wrap their sections in h(S.Page, { brand: 'corporate', announcement: PM.Announcement() }, PM.Nav({ active }), ...).

   BRAND (round 3, Dec 2026): the page base is plain Corporate (white sections, the kit page-top fade, neutral-50 tint bands, blue/navy
   bands). The page is NOT put under the kit's Partners switch, because that turns every icon tile, eyebrow and panel pale violet/pink.
   The partner brand appears in more than one area per page, in a set ratio (as the Figma partner page does), always through the kit's own
   partner tokens (--gradient-partner, --partner-red-*, PartnerBadge). Never pale pink / violet fills:
     PM.Pill      small partner-red pill eyebrow on MOST section headings (short, factual labels: "Partner routes", "Events", "Latest",
                  "Resources", "Technical", "Partner Hub", "Next step"; no claims). PM.Head({ pill: true }), or className 'pm-pilled' on a
                  kit section that takes an eyebrow prop (TabbedSplit, NavyBand, LogoStrip) to show its eyebrow as the same pill.
     Bold moments, roughly one every 2 to 3 sections, with blue panels / photos / white in between:
       PM.Band      the full-strength partner-gradient band (white cards on it), one per page
       PM.Visual    animated master visuals on a partner-gradient art panel
       PM.HeroArt   the layered hero: partner-gradient panel + animated photo card + a glass chip
       ContentCard  art: 'partner' = a partner-gradient art area with a white kit pictograph (breaks a run of 3+ sections with none)
     PartnerBadge in the hero lock-up, and FormCard variant 'partners' (pass it explicitly now there's no switch).
   Copy and URLs come from the Partner Marketing brief only.

   LANGUAGE (Dec 2026): English only. Spanish is PARKED until the English designs are approved: there is no language switch, and PM.lang()
   always returns 'en' (?lang= and localStorage 'pm-lang' are ignored). The Spanish (es) strings in this file and in the page dictionaries
   are kept, unused, for later. They are a DRAFT translation that has not been reviewed by a translator or by Partner Marketing. */
(function () {
  'use strict';
  var S = window.SMUI, H = window.SMUI_HELPERS, h = React.createElement, F = React.Fragment;
  var KI = H.KI, UI = H.UI, PI = H.PI, M = H.M;

  /* ------------------------------------------------------------------ Language ------------------------------------------------------------------ */

  var LANGS = ['en', 'es']; // es is parked (unused) until the English designs are approved

  /** PM.lang(): always 'en'. Spanish is parked until the English designs are approved, so ?lang= and localStorage 'pm-lang' are ignored.
      The es dictionaries stay in the code (unused); to bring Spanish back, restore the ?lang= / localStorage lookup and the nav switch. */
  function lang() { return 'en'; }
  var LANG = lang();
  document.documentElement.lang = LANG;

  /** PM.setLang(): no-op while Spanish is parked (English only). Kept so older calls don't break. */
  function setLang() {}

  /** PM.t(dict, key, vars?): the string for the current language from a { en: {...}, es: {...} } dictionary (falls back to en, then the key).
      vars fills {name} placeholders. */
  function t(dict, key, vars) {
    var v = (dict[LANG] && dict[LANG][key] != null) ? dict[LANG][key] : (dict.en && dict.en[key] != null ? dict.en[key] : key);
    if (vars && typeof v === 'string') v = v.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
    return v;
  }

  /** PM.tx(value): picks the current language from an inline { en, es } value (used by the shared data below); plain values pass through. */
  function tx(v) { return (v && typeof v === 'object' && !React.isValidElement(v) && !Array.isArray(v) && ('en' in v)) ? (v[LANG] != null ? v[LANG] : v.en) : v; }

  /* Strings the shared shell and patterns use. */
  var STR = {
    en: {
      section: 'Partners', navLabel: 'Partner microsite',
      home: 'Home', ways: 'Ways to partner', resources: 'Resources & events', apply: 'Apply / Contact', hub: 'Partner Hub',
      hubSr: ' (Partner Hub sign-in, opens partnerhub.siteminder.com)',
      language: 'Language', english: 'English', spanish: 'Español', esNote: 'Draft translation',
      opens: 'Opens {host}', opensSr: 'Leaves the partner microsite and opens {host}',
      accessPublic: 'Public', accessExternal: 'External', accessHub: 'Partner Hub sign-in',
      date: 'Date', format: 'Format', audience: 'Audience', place: 'Where',
      announce: 'Changing Traveller Report 2027', announceLink: 'Uncover the findings',
      badge: 'SiteMinder Partners',
      dateTbc: '[Date to confirm]', source: 'Source: {name}'
    },
    es: {
      section: 'Partners', navLabel: 'Micrositio de partners',
      home: 'Inicio', ways: 'Formas de colaborar', resources: 'Recursos y eventos', apply: 'Solicitar / Contacto', hub: 'Partner Hub',
      hubSr: ' (acceso a Partner Hub, abre partnerhub.siteminder.com)',
      language: 'Idioma', english: 'English', spanish: 'Español', esNote: 'Traducción provisional',
      opens: 'Abre {host}', opensSr: 'Sale del micrositio de partners y abre {host}',
      accessPublic: 'Público', accessExternal: 'Externo', accessHub: 'Acceso a Partner Hub',
      date: 'Fecha', format: 'Formato', audience: 'Público objetivo', place: 'Lugar',
      announce: 'Changing Traveller Report 2027', announceLink: 'Descubre los resultados',
      badge: 'SiteMinder Partners',
      dateTbc: '[Fecha por confirmar]', source: 'Fuente: {name}'
    }
  };
  function s(key, vars) { return t(STR, key, vars); }

  /* ------------------------------------------------------------------ Links ------------------------------------------------------------------ */

  var BASE = '/claude/partners-microsite/';
  var LOCAL_DEV = /^(127\.0\.0\.1|localhost|\[::1\])$/.test(window.location.hostname);

  /** PM.url(path): the address to put in an href. Vercel serves clean URLs, so microsite links are written without .html; on a local static
      server (127.0.0.1 / localhost) '.html' is added so the prototype also works there. External URLs, '#' and '?' links pass through. */
  function url(path) {
    if (typeof path !== 'string') return path;
    if (path.indexOf('/claude/') === 0 && LOCAL_DEV) {
      var m = path.match(/^([^?#]*)(.*)$/), p = m[1];
      if (p.slice(-1) !== '/' && !/\.[a-z0-9]+$/i.test(p)) p += '.html';
      return p + m[2];
    }
    return path;
  }

  /** PM.page(key, hash?, query?): link to a microsite page. key: 'home' | 'ways' | 'resources' | 'apply'.
      e.g. PM.page('ways', 'build') → /claude/partners-microsite/ways-to-partner#build */
  var PAGE_SLUGS = { home: '', ways: 'ways-to-partner', resources: 'resources-events', apply: 'apply-contact' };
  function page(key, hash, query) {
    var q = query ? '?' + (typeof query === 'string' ? query : new URLSearchParams(query).toString()) : '';
    return url(BASE + (PAGE_SLUGS[key] || '') + q + (hash ? '#' + hash : ''));
  }

  /* Kit links (SiteNav, footer, Button href, PostCard...) go through the kit resolver: microsite and /claude/ paths stay local, other
     site paths go to siteminder.com, full URLs pass through. */
  S.setLinkResolver(function (path) {
    if (typeof path !== 'string') return path;
    if (path.indexOf('/claude/') === 0) return url(path);
    if (path.charAt(0) !== '/' || path.charAt(1) === '/') return path;
    return 'https://www.siteminder.com' + path;
  });

  /** PM.host(href): the host name shown in a handoff label ('www.' dropped). */
  function host(href) { try { return new URL(href, window.location.href).hostname.replace(/^www\./, ''); } catch (e) { return ''; } }
  function isExternal(href) { return /^https?:\/\//.test(href || '') && host(href) !== window.location.hostname; }

  /** PM.LINKS: the verified URLs from the brief (checked in Chrome). Never link anywhere else without adding it here first. */
  var LINKS = {
    partnerPrograms: 'https://www.siteminder.com/partner-programs/',
    partnerSignup: 'https://sm.siteminder.com/sm-partner-programs-signup-en.html',
    hub: 'https://partnerhub.siteminder.com/',
    developer: 'https://developer.siteminder.com/',
    integrations: 'https://www.siteminder.com/integrations/',
    integrationsApply: 'https://www.siteminder.com/integrations/apply-now/',
    findExpert: 'https://www.siteminder.com/integrations/find-an-expert/',
    hirsch: 'https://www.siteminder.com/case-studies/hotel-hirsch-1783/',
    ctr: 'https://www.siteminder.com/changing-traveller-report/',
    responseGap: 'https://www.siteminder.com/downloads/global-response-gaps-large-hotel-brands/',
    events: 'https://www.siteminder.com/events/',
    novacancy: 'https://www.siteminder.com/events/novacancy-london-2027/',
    fitur: '/claude/event-fitur-2027',
    ihs: 'https://www.siteminder.com/events/independent-hotel-show-amsterdam/',
    ctrGroups: 'https://www.siteminder.com/downloads/siteminder-changing-traveller-report-for-groups-and-chains/',
    aiAgents: 'https://www.siteminder.com/downloads/hoteliers-guide-ai-agents/',
    concert: 'https://www.siteminder.com/downloads/concert-events-playbook/',
    wedding: 'https://www.siteminder.com/downloads/hotel-wedding-revenue-playbook/',
    aiCheatsheet: 'https://www.siteminder.com/downloads/hotel-ai-cheatsheet/',
    roi: 'https://www.siteminder.com/downloads/hotel-roi-expert-tip-sheet/'
  };

  /* ------------------------------------------------------------------ Icons ------------------------------------------------------------------ */

  /* Kit chevron-right (the same path PostCard and the events page use): every "Read more" / link arrow. Never an → arrow. */
  var CHEV = h('svg', { viewBox: '0 0 24 24', width: 20, height: 20, fill: 'currentColor', 'aria-hidden': 'true', focusable: 'false' },
    h('path', { d: 'M8.29 5.29a1 1 0 0 1 1.42 0l6 6a1 1 0 0 1 0 1.42l-6 6a1 1 0 0 1-1.42-1.42L13.59 12 8.29 6.71a1 1 0 0 1 0-1.42Z' }));
  /* KIT GAP: the kit has no external-link or lock icon yet. These are Untitled UI "link-external-01" and "lock-01" (the line set the kit's UI()
     icons come from), drawn through the kit's own ic() helper. Listed at handover so they can be added to the kit's icon library. */
  var EXT = H.ic('M21 9V3m0 0h-6m6 0-8 8M10 5H7.8c-1.68 0-2.52 0-3.162.327a3 3 0 0 0-1.311 1.311C3 7.28 3 8.12 3 9.8v6.4c0 1.68 0 2.52.327 3.162a3 3 0 0 0 1.311 1.311C5.28 21 6.12 21 7.8 21h6.4c1.68 0 2.52 0 3.162-.327a3 3 0 0 0 1.311-1.311C19 18.72 19 17.88 19 16.2V14');
  var LOCK = H.ic('M17 11V8A5 5 0 0 0 7 8v3m1.8 10h6.4c1.68 0 2.52 0 3.162-.327a3 3 0 0 0 1.311-1.311C20 18.72 20 17.88 20 16.2v-.4c0-1.68 0-2.52-.327-3.162a3 3 0 0 0-1.311-1.311C17.72 11 16.88 11 15.2 11H8.8c-1.68 0-2.52 0-3.162.327a3 3 0 0 0-1.311 1.311C4 13.28 4 14.12 4 15.8v.4c0 1.68 0 2.52.327 3.162a3 3 0 0 0 1.311 1.311C6.28 21 7.12 21 8.8 21Z');
  function icon(node, cls) { return h('span', { className: 'pm-ic' + (cls ? ' ' + cls : ''), 'aria-hidden': 'true' }, node); }

  /** PM.ICONS: the icons the patterns use, for pages that need the same ones. */
  var ICONS = { chev: CHEV, external: EXT, lock: LOCK };

  /* ------------------------------------------------------------------ Data ------------------------------------------------------------------ */

  /** PM.PILLARS: the four value-proposition pillars (deck line + copy map card text). color = the kit Badge colour used as the pillar's cue
      (deck: Reach brand blue, Strength navy, Visibility cyan, Insight violet). */
  var PILLARS = [
    { key: 'reach', color: 'brand', icon: KI('globe'),
      title: { en: 'Reach', es: 'Alcance' },
      deck: { en: 'More hotels, new markets, real revenue. Co-selling, referral rewards and a clear commercial model.', es: 'Más hoteles, nuevos mercados, ingresos reales. Venta conjunta, recompensas por referidos y un modelo comercial claro.' },
      text: { en: 'Open doors to new opportunities and make the most of the connections you already have. Be part of an ecosystem that helps hotels around the world find the solutions they need.', es: 'Abre la puerta a nuevas oportunidades y saca el máximo partido a las conexiones que ya tienes. Forma parte de un ecosistema que ayuda a hoteles de todo el mundo a encontrar las soluciones que necesitan.' } },
    { key: 'strength', color: 'indigo', icon: UI('building'),
      title: { en: 'Strength', es: 'Solidez' },
      deck: { en: 'Connectivity with the depth and reliability to build on, from API discovery through launch and support.', es: 'Conectividad con la profundidad y la fiabilidad necesarias para construir, desde el descubrimiento de la API hasta el lanzamiento y el soporte.' },
      text: { en: 'Get the guidance, expertise and practical support to make more of your partnership. We invest in your success as well as our own.', es: 'Obtén la orientación, la experiencia y el apoyo práctico para sacar más partido a tu colaboración. Invertimos en tu éxito tanto como en el nuestro.' } },
    { key: 'visibility', color: 'sky', icon: PI('metasearch'),
      title: { en: 'Visibility', es: 'Visibilidad' },
      deck: { en: 'A clear window into SiteMinder’s product direction, partnership opportunities, research and ecosystem.', es: 'Una ventana clara a la dirección de producto de SiteMinder, las oportunidades de colaboración, la investigación y el ecosistema.' },
      text: { en: 'Stay ahead of what’s changing and find new ways to take part. Put your business in front of the people and moments that matter.', es: 'Adelántate a lo que está cambiando y encuentra nuevas formas de participar. Sitúa tu negocio frente a las personas y los momentos que importan.' } },
    { key: 'insight', color: 'purple', icon: UI('chart'),
      title: { en: 'Insight', es: 'Conocimiento' },
      deck: { en: 'Detailed release content, roadmap context, market data and what’s next in AI distribution.', es: 'Contenido detallado de lanzamientos, contexto de la hoja de ruta, datos de mercado y lo próximo en distribución con IA.' },
      text: { en: 'Turn research and learning into your next move. Spot what’s next for your business and for the hoteliers you serve.', es: 'Convierte la investigación y el aprendizaje en tu próximo paso. Descubre lo que viene para tu negocio y para los hoteleros a los que atiendes.' } }
  ];
  var PILLAR = {}; PILLARS.forEach(function (p) { PILLAR[p.key] = p; });

  /** PM.ROUTES: the four partner routes (Home "Choose your path to growth" copy; cta = the matching Ways to Partner section CTA).
      href = the matching section on Ways to Partner; enquiry = Apply / Contact with the route preserved. priority: Build and Implement lead. */
  var ROUTES = [
    { key: 'build', priority: true, icon: UI('atom'),
      title: { en: 'Build', es: 'Construir' },
      lead: { en: 'Bring your technology to hoteliers worldwide.', es: 'Lleva tu tecnología a hoteleros de todo el mundo.' },
      text: { en: 'Connect your product with SiteMinder and find the approved technical journey to get there.', es: 'Conecta tu producto con SiteMinder y descubre el recorrido técnico aprobado para conseguirlo.' },
      cta: { en: 'Explore the Build journey', es: 'Explora el recorrido Construir' } },
    { key: 'implement', priority: true, icon: UI('speed'),
      title: { en: 'Implement', es: 'Implementar' },
      lead: { en: 'Turn great technology into real results.', es: 'Convierte una gran tecnología en resultados reales.' },
      text: { en: 'Understand the implementation path and the confirmed ways you can help hotels put solutions into practice.', es: 'Conoce el camino de implementación y las formas confirmadas en que puedes ayudar a los hoteles a poner en práctica las soluciones.' },
      cta: { en: 'Explore the Implement route', es: 'Explora la vía Implementar' } },
    { key: 'refer', icon: KI('users-01'),
      title: { en: 'Refer', es: 'Referir' },
      lead: { en: 'Share what you know and be rewarded for it.', es: 'Comparte lo que sabes y obtén una recompensa por ello.' },
      text: { en: 'Explore how eligible referrals could create an earning opportunity through the relevant partner programme.', es: 'Descubre cómo los referidos que cumplan los requisitos podrían generar una oportunidad de ingresos a través del programa de partners correspondiente.' },
      cta: { en: 'Explore referral options', es: 'Explora las opciones de referidos' } },
    { key: 'resell', icon: UI('upsell'),
      title: { en: 'Resell', es: 'Revender' },
      lead: { en: 'Grow your business by bringing SiteMinder solutions to your customers.', es: 'Haz crecer tu negocio llevando las soluciones de SiteMinder a tus clientes.' },
      text: { en: 'Explore the reseller route and the potential to earn from reselling.', es: 'Explora la vía de reventa y el potencial de ingresos que ofrece.' },
      cta: { en: 'Explore the reseller route', es: 'Explora la vía de reventa' } }
  ];
  ROUTES.forEach(function (r) { r.href = page('ways', r.key); r.enquiry = page('apply', null, { route: r.key }); });
  var ROUTE = {}; ROUTES.forEach(function (r) { ROUTE[r.key] = r; });

  /** PM.TYPES: content type filters for Resources & Events (brief: webinars, technical guidance, market insight, partner enablement). */
  var TYPES = [
    { key: 'events', title: { en: 'Webinars and events', es: 'Webinars y eventos' } },
    { key: 'technical', title: { en: 'Technical guidance', es: 'Guía técnica' } },
    { key: 'insight', title: { en: 'Market insight', es: 'Información de mercado' } },
    { key: 'enablement', title: { en: 'Partner enablement', es: 'Capacitación de partners' } }
  ];

  /** PM.CONTENT: the real content items every page shares (titles, teasers and links from the brief or the live pages they link to).
      Fields: id, kind ('content' | 'event'), type (label shown on the card), filter (a PM.TYPES key), pillar (PM.PILLARS key, optional),
      title, teaser, date (only where the brief gives one; never invented), access ('public' | 'external' | 'hub'), image, imageSize, actions
      [{ label, href, external, hub }]. Events add when, timezone, format, audience, place. Strings are inline { en, es }; read them with PM.tx().
      Pillar for the six real downloads is a suggested categorisation for browsing (the brief doesn't assign one): confirm with Partner Marketing. */
  var IMG = '/claude/media/';
  var CONTENT = [
    { id: 'ctr-2027', kind: 'content', filter: 'insight', pillar: 'insight', access: 'public', latest: true,
      type: { en: 'Report', es: 'Informe' },
      title: { en: 'Changing Traveller Report 2027', es: 'Changing Traveller Report 2027' },
      /* Teaser: the live site's own CTR announcement line (kit AnnouncementBar example). */
      teaser: { en: 'Turn traveller insights into your next revenue opportunity.', es: 'Convierte la información sobre los viajeros en tu próxima oportunidad de ingresos.' },
      pattern: 'come-together',
      actions: [
        { label: { en: 'Read the report', es: 'Leer el informe' }, href: LINKS.ctr, external: true },
        /* Toolkit link to confirm: same destination for now, labelled. */
        { label: { en: 'Get the partner toolkit', es: 'Obtener el kit para partners' }, href: LINKS.ctr, external: true, note: { en: '[Toolkit link to confirm]', es: '[Enlace del kit por confirmar]' } }] },
    { id: 'response-gap', kind: 'content', filter: 'insight', pillar: 'insight', access: 'public', latest: true,
      type: { en: 'Research', es: 'Investigación' },
      title: { en: 'Comparing global ‘response gaps’: What SiteMinder’s research reveals about large hotel brands', es: 'Comparing global ‘response gaps’: What SiteMinder’s research reveals about large hotel brands' },
      teaser: { en: 'SiteMinder’s global ‘response gap’ revealed key findings about how large hotels operate and where crucial revenue opportunities exist.', es: 'La investigación global de SiteMinder sobre la ‘brecha de respuesta’ revela cómo operan los grandes hoteles y dónde existen oportunidades de ingresos clave.' },
      meta: { en: 'English PDF available', es: 'PDF disponible en inglés' },
      image: IMG + 'downloads/response-gaps.png', imageSize: [1400, 538],
      actions: [{ label: { en: 'Read the research', es: 'Leer la investigación' }, href: LINKS.responseGap, external: true }] },
    { id: 'multi-property-course', kind: 'content', filter: 'enablement', pillar: 'strength', access: 'hub', latest: true,
      type: { en: 'Training course', es: 'Curso de formación' },
      title: { en: 'SiteMinder Multi-Property (2024)', es: 'SiteMinder Multi-Property (2024)' },
      teaser: { en: 'SiteMinder Multi-Property is an innovative solution reimagining distribution management for modern groups and chains.', es: 'SiteMinder Multi-Property es una solución innovadora que reinventa la gestión de la distribución para los grupos y cadenas actuales.' },
      meta: { en: 'Course, about 45 minutes', es: 'Curso, unos 45 minutos' },
      pattern: 'be-bold',
      /* Deep link to the course after sign-in: to confirm with Ian. Lands on Partner Hub for now. */
      actions: [{ label: { en: 'Open the course', es: 'Abrir el curso' }, href: LINKS.hub, hub: true }] },
    { id: 'developer-guide', kind: 'content', teaser: { en: '[Teaser to be supplied by Partner Marketing]', es: '[Resumen por confirmar]' }, filter: 'technical', pillar: 'strength', access: 'external',
      type: { en: 'Technical guidance', es: 'Guía técnica' },
      title: { en: 'Developer Guide', es: 'Developer Guide' },
      pattern: 'create-simplicity',
      actions: [{ label: { en: 'Explore the Developer Guide', es: 'Explorar la Developer Guide' }, href: LINKS.developer, external: true }] },
    { id: 'integrations-apply', kind: 'content', teaser: { en: '[Teaser to be supplied by Partner Marketing]', es: '[Resumen por confirmar]' }, filter: 'technical', pillar: 'reach', access: 'public',
      type: { en: 'Application', es: 'Solicitud' },
      title: { en: 'Apply as a technology partner', es: 'Solicita ser partner tecnológico' },
      pattern: 'waves',
      actions: [{ label: { en: 'Apply as a technology partner', es: 'Solicita ser partner tecnológico' }, href: LINKS.integrationsApply, external: true }] },
    { id: 'hotel-hirsch', kind: 'content', teaser: { en: '[Teaser to be supplied by Partner Marketing]', es: '[Resumen por confirmar]' }, filter: 'insight', access: 'public',
      type: { en: 'Case study', es: 'Caso de éxito' },
      title: { en: 'Hotel Hirsch 1783', es: 'Hotel Hirsch 1783' },
      actions: [{ label: { en: 'Read the story', es: 'Leer la historia' }, href: LINKS.hirsch, external: true }] },
    { id: 'ctr-groups-chains', kind: 'content', filter: 'insight', pillar: 'insight', access: 'public',
      type: { en: 'Download', es: 'Descarga' },
      title: { en: 'SiteMinder’s Changing Traveller Report 2026: Key findings for Hotel Groups and Chains', es: 'SiteMinder’s Changing Traveller Report 2026: Key findings for Hotel Groups and Chains' },
      teaser: { en: 'Explore SiteMinder’s Changing Traveller Report 2026 for groups and chains and uncover the key preferences and trends that will unlock revenue.', es: 'Explora el Changing Traveller Report 2026 de SiteMinder para grupos y cadenas y descubre las preferencias y tendencias clave que generarán ingresos.' },
      image: IMG + 'downloads/ctr-groups-chains.png', imageSize: [1400, 538],
      actions: [{ label: { en: 'Read more', es: 'Leer más' }, href: LINKS.ctrGroups, external: true }] },
    { id: 'ai-agents-guide', kind: 'content', filter: 'insight', pillar: 'insight', access: 'public',
      type: { en: 'Download', es: 'Descarga' },
      title: { en: 'AI for hotels (part 2): A hotelier’s guide to AI agents', es: 'AI for hotels (part 2): A hotelier’s guide to AI agents' },
      teaser: { en: 'Download and discover how AI agents can be used within your hotel operations, helping you automate, save time, analyse performance, and more.', es: 'Descarga y descubre cómo se pueden usar los agentes de IA en las operaciones del hotel para automatizar, ahorrar tiempo, analizar el rendimiento y mucho más.' },
      image: IMG + 'downloads/ai-agents-guide.png', imageSize: [885, 340],
      actions: [{ label: { en: 'Read more', es: 'Leer más' }, href: LINKS.aiAgents, external: true }] },
    { id: 'ai-cheatsheet', kind: 'content', filter: 'insight', pillar: 'insight', access: 'public',
      type: { en: 'Download', es: 'Descarga' },
      title: { en: 'How SiteMinder helps your hotel harness the power of AI [Cheatsheet]', es: 'How SiteMinder helps your hotel harness the power of AI [Cheatsheet]' },
      teaser: { en: 'Get SiteMinder’s free AI cheatsheet and learn how to boost discoverability, price smarter, and grow revenue at your hotel.', es: 'Consigue la guía rápida de IA de SiteMinder y aprende a mejorar la visibilidad, fijar mejor los precios y aumentar los ingresos del hotel.' },
      image: IMG + 'downloads/ai-cheatsheet.png', imageSize: [885, 340],
      actions: [{ label: { en: 'Read more', es: 'Leer más' }, href: LINKS.aiCheatsheet, external: true }] },
    { id: 'concert-playbook', kind: 'content', filter: 'insight', pillar: 'visibility', access: 'public',
      type: { en: 'Download', es: 'Descarga' },
      title: { en: 'Concert events playbook: A revenue optimisation guide for hoteliers', es: 'Concert events playbook: A revenue optimisation guide for hoteliers' },
      teaser: { en: 'Download now to explore 18 key tips and strategies to capture more demand at your hotel from concerts and other revenue driving events.', es: 'Descarga ahora 18 consejos y estrategias clave para captar más demanda en tu hotel gracias a conciertos y otros eventos que generan ingresos.' },
      image: IMG + 'downloads/concert-playbook.png', imageSize: [1400, 538],
      actions: [{ label: { en: 'Read more', es: 'Leer más' }, href: LINKS.concert, external: true }] },
    { id: 'wedding-playbook', kind: 'content', filter: 'insight', pillar: 'visibility', access: 'public',
      type: { en: 'Download', es: 'Descarga' },
      title: { en: 'The 2026-27 hotel wedding revenue playbook: 10 strategies that increase conversion and average spend', es: 'The 2026-27 hotel wedding revenue playbook: 10 strategies that increase conversion and average spend' },
      teaser: { en: 'This comprehensive playbook reveals exactly how your hotel can leverage the biggest wedding trends to increase event sales conversion, boost average spend, and maximize TRevPAR, RPA, and RevPAM.', es: 'Esta guía completa muestra cómo tu hotel puede aprovechar las grandes tendencias de bodas para aumentar la conversión de ventas de eventos, el gasto medio y el TRevPAR, RPA y RevPAM.' },
      image: IMG + 'downloads/wedding-playbook.jpg', imageSize: [885, 340],
      actions: [{ label: { en: 'Read more', es: 'Leer más' }, href: LINKS.wedding, external: true }] },
    { id: 'roi-tip-sheet', kind: 'content', filter: 'enablement', pillar: 'reach', access: 'public',
      type: { en: 'Download', es: 'Descarga' },
      title: { en: 'Maximising hotel ROI: An expert tip sheet to making the most out of your business', es: 'Maximising hotel ROI: An expert tip sheet to making the most out of your business' },
      teaser: { en: 'Understanding and maximising ROI at your hotel is vital for business success, which is why we asked our expert partners all about it.', es: 'Entender y maximizar el ROI de tu hotel es vital para el éxito del negocio; por eso se lo preguntamos a nuestros partners expertos.' },
      image: IMG + 'downloads/roi-tip-sheet.png', imageSize: [1200, 460],
      actions: [{ label: { en: 'Read more', es: 'Leer más' }, href: LINKS.roi, external: true }] },

    /* Events: dates, venues and stands from the brief (siteminder.com/events). Time zone = the venue's local time on those dates. Audience is
       not in the brief: shown as a placeholder until Partner Marketing confirms it. */
    { id: 'novacancy-london-2027', kind: 'event', filter: 'events', pillar: 'visibility', access: 'public', featured: true,
      type: { en: 'Event', es: 'Evento' },
      title: { en: 'NoVacancy London', es: 'NoVacancy London' },
      when: { en: '24–25 February 2027', es: '24–25 de febrero de 2027' },
      timezone: { en: 'London time (GMT)', es: 'Hora de Londres (GMT)' },
      format: { en: 'In person', es: 'Presencial' },
      audience: { en: '[Audience to confirm]', es: '[Público por confirmar]' },
      place: { en: 'ExCeL London, Stand E36', es: 'ExCeL London, stand E36' },
      image: IMG + 'events/novacancy-london.png', imageSize: [1340, 698],
      actions: [{ label: { en: 'View event', es: 'Ver evento' }, href: LINKS.novacancy, external: true }] },
    /* FITUR: the brief says 21–25 Jan 2027, IFEMA Stand 12D14; the ported page /claude/event-fitur-2027 says January 20–22, Stand 12D16.
       The brief's values are shown here; confirm which is right before launch. */
    { id: 'fitur-2027', kind: 'event', filter: 'events', pillar: 'visibility', access: 'public',
      type: { en: 'Event', es: 'Evento' },
      title: { en: 'FITUR Madrid', es: 'FITUR Madrid' },
      when: { en: '21–25 January 2027', es: '21–25 de enero de 2027' },
      timezone: { en: 'Madrid time (CET)', es: 'Hora de Madrid (CET)' },
      format: { en: 'In person', es: 'Presencial' },
      audience: { en: '[Audience to confirm]', es: '[Público por confirmar]' },
      place: { en: 'IFEMA Madrid, Stand 12D14', es: 'IFEMA Madrid, stand 12D14' },
      image: IMG + 'events/fitur.png', imageSize: [1340, 698],
      actions: [{ label: { en: 'View event', es: 'Ver evento' }, href: LINKS.fitur }] },
    { id: 'ihs-amsterdam-2027', kind: 'event', filter: 'events', pillar: 'visibility', access: 'public',
      type: { en: 'Event', es: 'Evento' },
      title: { en: 'Independent Hotel Show Amsterdam', es: 'Independent Hotel Show Amsterdam' },
      when: { en: '2–3 March 2027', es: '2–3 de marzo de 2027' },
      timezone: { en: 'Amsterdam time (CET)', es: 'Hora de Ámsterdam (CET)' },
      format: { en: 'In person', es: 'Presencial' },
      audience: { en: '[Audience to confirm]', es: '[Público por confirmar]' },
      place: { en: 'RAI Amsterdam, Stand D31', es: 'RAI Amsterdam, stand D31' },
      image: IMG + 'events/independent-hotel-show-amsterdam.jpg', imageSize: [1340, 698],
      actions: [{ label: { en: 'View event', es: 'Ver evento' }, href: LINKS.ihs, external: true }] }
  ];
  var BY_ID = {}; CONTENT.forEach(function (c) { BY_ID[c.id] = c; });
  /** PM.item(id): one PM.CONTENT item by id. PM.items(filterFn): a filtered list. */
  function item(id) { return BY_ID[id]; }
  function items(fn) { return fn ? CONTENT.filter(fn) : CONTENT.slice(); }

  /** PM.PARTNER_LOGOS: the kit's partner logos for the proof wall (kit LOGO names). No story has been supplied for any of them yet. */
  var PARTNER_LOGOS = ['Booking.com', 'Expedia', 'Mews', 'Cloudbeds', 'Oracle', 'Apaleo', 'Protel', 'IDeaS', 'Duetto', 'Cendyn', 'HiJiffy', 'Hotelbeds'];
  /** PM.ALL_LOGOS: every partner and integration logo registered in the kit (H.LOGOS), for PM.LogoBand. */
  var ALL_LOGOS = Object.keys(H.LOGOS || {}).length ? Object.keys(H.LOGOS) : PARTNER_LOGOS;

  /* ------------------------------------------------------------------ Shell ------------------------------------------------------------------ */

  /** PM.Announcement(): the big-announcement slot above the header (kit AnnouncementBar). Today: Changing Traveller Report 2027. */
  function Announcement() {
    return h(S.AnnouncementBar, { id: 'pm-ctr-2027', text: s('announce'),
      link: { label: h(F, null, s('announceLink'), h('span', { className: 'sm-visually-hidden' }, ' (' + s('opensSr', { host: host(LINKS.ctr) }) + ')')), href: LINKS.ctr } });
  }

  /** PM.Nav({ active }): the persistent microsite nav under the kit SiteNav (kit SubNav section bar). active: 'home' | 'ways' | 'resources' | 'apply'.
      Partner Hub is external and carries the sign-in label. No language switch: English only until the English designs are approved. */
  function Nav(p) {
    var active = (p && p.active) || 'home';
    return h(S.SubNav, { title: s('section'), href: page('home'), label: s('navLabel'), mobileLabel: s(active === 'home' ? 'home' : active),
      className: 'pm-nav',
      items: [
        { label: s('home'), href: page('home'), active: active === 'home' },
        { label: s('ways'), href: page('ways'), active: active === 'ways' },
        { label: s('resources'), href: page('resources'), active: active === 'resources' },
        { label: s('apply'), href: page('apply'), active: active === 'apply' },
        { label: h('span', { className: 'pm-nav-hub' }, s('hub'), icon(LOCK, 'pm-ic-sm'), h('span', { className: 'sm-visually-hidden' }, s('hubSr'))), href: LINKS.hub }
      ] });
  }

  /** PM.Head({ eyebrow, pill, title, text, align, actions }): a section heading with the kit's section-head classes (sm-sec-head; align
      'start' = left). Use inside PM.Section for the brief's custom sections so every heading matches the kit sections. pill: true shows the
      eyebrow as the partner-red PM.Pill instead of the kit's blue label: use it on most section headings (short, factual labels). */
  function Head(p) {
    var paras = Array.isArray(p.text) ? p.text : (p.text ? [p.text] : []);
    return h('div', { className: 'sm-sec-head pm-head' + (p.align === 'start' ? ' sm-sec-head-start' : '') + (p.className ? ' ' + p.className : '') },
      p.eyebrow && (p.pill ? h(Pill, null, p.eyebrow) : h('p', { className: 'sm-sec-eyebrow' }, p.eyebrow)),
      h('h2', { id: p.id }, p.title),
      paras.map(function (x, i) { return h('p', { key: i }, x); }),
      p.actions && h('div', { className: 'pm-head-actions' }, p.actions));
  }

  /** PM.Section({ id, tint, panel, className, labelledBy, children }): a full-width band with the kit container. tint = kit sm-band-tint
      (neutral-50). panel is kept for older calls and now means the same neutral tint: the pale partner panel fill is retired. */
  function Section(p) {
    return h('section', { id: p.id, 'aria-labelledby': p.labelledBy, className: 'pm-sec' + ((p.tint || p.panel) ? ' sm-band-tint' : '') + (p.className ? ' ' + p.className : '') },
      h('div', { className: 'sm-container' }, p.children));
  }

  /* ------------------------------------------------------------------ Partner highlights ------------------------------------------------------------------ */

  /** PM.Pill({ children }): the small partner-red pill eyebrow (partner red-600 with white text, 6:1 contrast). Use it on most section
      headings, as the Figma partner page does: short, factual labels ("Partner routes", "Events", "Latest", "Resources", "Technical",
      "Partner Hub", "Next step"), the same label for the same kind of section on every page. Works on white, tint, navy and the band. */
  function Pill(p) { return h('p', { className: 'pm-pill' + (p.className ? ' ' + p.className : '') }, p.children); }

  /** PM.Band({ id, eyebrow, title, text, actions, children, labelledBy }): the bold partner-gradient band (one per page): a white section
      holding a rounded panel filled with the kit's full-strength --gradient-partner (blue-200 → violet-300 → red-400). eyebrow renders as
      PM.Pill. Put white cards in it (S.IconCards works as is: its padding and fill are reset inside the band). Headline stays text-primary. */
  function Band(p) {
    var tid = p.id ? p.id + '-title' : undefined;
    return h('section', { id: p.id, className: 'pm-sec pm-band-sec' + (p.className ? ' ' + p.className : ''), 'aria-labelledby': tid },
      h('div', { className: 'sm-container' },
        h('div', { className: 'pm-band' },
          h('div', { className: 'pm-band-head' },
            h('div', { className: 'pm-band-copy' },
              p.eyebrow && h(Pill, null, p.eyebrow),
              h('h2', { id: tid }, p.title),
              [].concat(p.text || []).map(function (x, i) { return h('p', { key: i }, x); })),
            p.actions && h('div', { className: 'pm-band-actions' }, p.actions)),
          p.children)));
  }

  /* Master animations whose background is a gradient (bgType 'Gradient': the product gradient) drop it here, so the frame shows its media
     fill instead, which <Brand partner> sets to the kit's --gradient-partner: the same swap the kit's Partners switch makes for media.
     Photo and pattern backgrounds stay as the master pairs them. */
  function anim(code) { return (window.SM_MASTER && window.SM_MASTER.anims && window.SM_MASTER.anims[code]) || null; }

  /** PM.Visual({ code, alt, ratio, className }): an animated master visual (H.MA) on a partner-gradient art panel, for feature-size slots
      (TabbedSplit media, FeatureRow media, featured cards). Use A-series codes (600×520) only; AS-series are for card slots.
      DELIBERATE EXCEPTION (requested by the user for the partner microsite, Dec 2026): the kit shows animations on Product pages only and
      MediaFrame shows its photo under Corporate unless you pass force. These visuals pass force: true on purpose. */
  function Visual(p) {
    var a = anim(p.code);
    if (!a) return null;
    return h(S.Brand, { partner: true, className: 'pm-visual' + (p.className ? ' ' + p.className : '') },
      H.MA(p.code, { force: true, alt: p.alt || a.title, ratio: p.ratio, bg: a.bgType === 'Gradient' ? null : undefined }));
  }

  /** PM.HeroArt({ code, photo, alt, chip }): photo = a kit photo in the card instead of the animation (use it where an animation would show
      figures the brief doesn't supply, e.g. C03's partner count).
       the layered hero media: a bold partner-gradient panel, an animated master card over it (default C03
      "Partner network", the master's corporate Careers card, 342×428) and an optional glass chip (chip: { icon, title, text }).
      Same deliberate force: true exception as PM.Visual. Decorative layers are aria-hidden; the card keeps the animation's alt. */
  function HeroArt(p) {
    var code = p.code || 'C03', a = anim(code) || { w: 342, h: 428 };
    return h('div', { className: 'pm-hero-art' },
      h('div', { className: 'pm-hero-art-panel', 'aria-hidden': 'true' }),
      h('div', { className: 'pm-hero-art-card' }, p.photo ? h(S.MediaFrame, { photo: p.photo, size: 'photo', ratio: '342 / 428', alt: p.alt || '' }) : H.MA(code, { force: true, alt: p.alt || a.title, ratio: a.w + ' / ' + a.h })),
      p.chip && h('div', { className: 'pm-hero-art-chip' },
        h('span', { className: 'sm-icon-tile', 'aria-hidden': 'true' }, p.chip.icon),
        h('span', { className: 'pm-hero-art-chip-copy' }, h('strong', null, p.chip.title), p.chip.text && h('span', null, p.chip.text))));
  }

  /** PM.LogoBand({ label, logos, rows, speed }): a quiet kit Marquee of kit LogoTiles (approved partner logos, H.LOGO names) under a small
      caption. Decorative scale signal only: the tiles are not links (the marquee's loop copy is aria-hidden, so it must hold nothing focusable).
      Pauses on hover; static under reduced motion (kit behaviour). */
  function LogoBand(p) {
    var names = p.logos || ALL_LOGOS, n = p.rows || 1, rows = [];
    for (var r = 0; r < n; r++) rows.push(names.filter(function (_, i) { return i % n === r; }).map(function (name) { var l = H.LOGO(name); return h(S.LogoTile, { key: name, src: l.src, alt: name }); }));
    return h('section', { className: 'pm-logoband', 'aria-label': p.label },
      p.label && h('div', { className: 'sm-container' }, h('p', { className: 'pm-logoband-label' }, p.label)),
      h(S.Marquee, { rows: rows, speed: p.speed || 60, label: p.label }));
  }

  /** PM.LinkCard({ title, items: [{ label, text, href, external, hub }] }): a white card of link rows with the kit chevron, for a NavyBand
      aside or any "jump to" list. External / Partner Hub rows show the handoff caption. */
  function LinkCard(p) {
    return h('div', { className: 'pm-linkcard' },
      p.title && h('p', { className: 'pm-linkcard-title' }, p.title),
      h('ul', null, (p.items || []).map(function (it, i) {
        var ext = it.external || it.hub || isExternal(it.href);
        var a = h('a', { className: 'pm-linkcard-row', href: it.href },
          h('span', { className: 'pm-linkcard-copy' }, h('strong', null, tx(it.label)), it.text && h('span', null, tx(it.text))),
          h('span', { className: 'pm-linkcard-chev', 'aria-hidden': 'true' }, CHEV));
        return h('li', { key: i }, ext ? h(Handoff, { href: it.href, hub: it.hub, className: 'pm-handoff-block' }, a) : a);
      })));
  }

  /* ------------------------------------------------------------------ Patterns ------------------------------------------------------------------ */

  /** PM.AccessLabel({ kind }): pattern 5. kind 'public' | 'external' | 'hub' → "Public" / "External" / "Partner Hub sign-in", a kit Badge with an icon. */
  function AccessLabel(p) {
    var k = p.kind || 'public';
    var cfg = { public: [KI('globe'), 'accessPublic', 'gray'], external: [EXT, 'accessExternal', 'gray'], hub: [LOCK, 'accessHub', 'purple'] }[k];
    return h(S.Badge, { color: cfg[2], size: 'sm', className: 'pm-access pm-access-' + k }, icon(cfg[0], 'pm-ic-xs'), s(cfg[1]));
  }

  var uid = 0;
  /** PM.Handoff({ href, hub, children, className }): pattern 2. Wraps an external link or button and shows, under it, "Opens <host>" with the
      external icon (and the Partner Hub sign-in label when hub). The caption is tied to the control with aria-describedby: the kit Button
      doesn't pass that attribute through to its <a>, so it is set on the rendered link after mount. Each label part keeps its icon on its
      own line (no orphaned icons); on phones the two parts stack. */
  function Handoff(p) {
    var id = React.useMemo(function () { return 'pm-ho-' + (++uid); }, []);
    var ref = React.useRef(null);
    React.useEffect(function () {
      var ctl = ref.current && ref.current.querySelector('a, button');
      if (ctl) ctl.setAttribute('aria-describedby', id);
    });
    return h('div', { ref: ref, className: 'pm-handoff' + (p.className ? ' ' + p.className : '') + (p.inline ? ' pm-handoff-inline' : '') + (p.onDark ? ' pm-handoff-dark' : '') },
      p.children,
      h('span', { className: 'pm-handoff-note', id: id },
        p.hub && !p.noHubLabel && h('span', { className: 'pm-handoff-part' }, icon(LOCK, 'pm-ic-xs'), h('span', null, s('accessHub'))),
        p.hub && !p.noHubLabel && h('span', { className: 'pm-handoff-sep', 'aria-hidden': 'true' }, '·'),
        h('span', { className: 'pm-handoff-part' }, icon(EXT, 'pm-ic-xs'), h('span', null, s('opens', { host: host(p.href) })))));
  }

  /** PM.Action({ label, href, external, hub, hierarchy, size, block, onDark }): one call to action. Internal links are kit Buttons (link-color
      ones get the kit chevron-right); external and Partner Hub links are wrapped in PM.Handoff automatically. hierarchy defaults to 'link-color'. */
  function Action(p) {
    var hier = p.hierarchy || 'link-color', isLink = hier === 'link-color' || hier === 'link-gray';
    var ext = p.external || p.hub || isExternal(p.href);
    var btn = h(S.Button, { hierarchy: hier, size: p.size || (isLink ? 'md' : 'cta'), href: p.href,
      className: 'pm-action' + (isLink ? ' pm-action-link' : '') + (p.block ? ' pm-action-block' : ''),
      iconLeading: p.hub && !isLink ? LOCK : undefined, iconTrailing: isLink ? CHEV : undefined }, tx(p.label));
    return ext ? h(Handoff, { href: p.href, hub: p.hub, noHubLabel: p.noHubLabel, className: p.block ? 'pm-handoff-block' : '', onDark: p.onDark }, btn) : btn;
  }

  function Meta(p) { return h('p', { className: 'pm-meta' }, p.children); }
  function PillarBadge(p) { var pl = PILLAR[p.pillar]; return pl ? h(S.Badge, { color: pl.color, size: 'sm', dot: true }, tx(pl.title)) : null; }

  /** PM.ContentCard({ title, teaser, type, pillar, date, meta, actions, image, imageSize, pattern, access, layout, headingLevel }) or
      PM.ContentCard({ item: PM.item('ctr-2027') }): pattern 3. Kit Card post frame (sm-postcard classes) with type, pillar, date, one-sentence
      teaser, one or two actions and the access label. Media: a real cover image, else a kit Pattern (decorative). layout 'horizontal' for rows.
      art: 'partner' = a bold partner-gradient art area (kit --gradient-partner, full strength) with the pattern's white kit pictograph
      (artPicto overrides it; default 'cometogether'). Decorative. Use it to give a run of 3+ sections without a partner moment one bold beat. */
  /* Pattern → its pillar pictograph (white), as in the kit's Pattern examples. 'waves' has none. */
  var PICTO = { 'be-bold': 'bebold', 'come-together': 'cometogether', 'create-simplicity': 'simplicity', 'we-hustle': 'wehustle' };
  /* Governance rule (brief): every card shows a date, source, access label and one next action. Dates are only real where the brief gives
     one; otherwise an honest "[Date to confirm]". Source = the SiteMinder property the item lives on (item.source overrides). Pass
     governance: false to leave them out. */
  function sourceName(c) {
    if (c.source) return tx(c.source);
    if (c.access === 'hub') return 'SiteMinder Partner Hub';
    var a = (c.actions || [])[0];
    return a && host(a.href) === 'developer.siteminder.com' ? 'SiteMinder Developer Guide' : 'SiteMinder';
  }
  function ContentCard(p) {
    var c = p.item ? Object.assign({}, p.item, p) : p;
    var acts = (c.actions || []).slice(0, 2);
    var gov = c.governance !== false;
    var date = c.date ? tx(c.date) : (gov ? s('dateTbc') : null);
    var meta = [gov ? s('source', { name: sourceName(c) }) : null, c.meta ? tx(c.meta) : null].filter(Boolean).join(' · ');
    var media = c.art === 'partner' ? h('div', { className: 'pm-card-art', 'aria-hidden': 'true' }, h(S.Pictograph, { name: c.artPicto || PICTO[c.pattern] || 'cometogether', colour: 'white', size: 'xl', className: 'pm-card-art-picto' }))
      : c.image ? h('img', { src: c.image, alt: '', width: c.imageSize ? c.imageSize[0] : undefined, height: c.imageSize ? c.imageSize[1] : undefined, loading: 'lazy' })
      : c.pattern ? h(S.Pattern, { name: c.pattern, pictograph: PICTO[c.pattern], className: 'pm-card-pattern' }) : null;
    var Hd = 'h' + (c.headingLevel || 3);
    return h('article', { className: 'sm-postcard sm-postcard-blog pm-card' + (c.layout === 'horizontal' ? ' sm-postcard-horizontal pm-card-h' : '') + (!media ? ' sm-postcard-noimage' : '') + (c.className ? ' ' + c.className : '') },
      media && h('div', { className: 'sm-postcard-media' }, media),
      h('div', { className: 'sm-postcard-copy' },
        h('div', { className: 'sm-postcard-text' },
          h('div', { className: 'pm-card-tags' }, c.pillar && h(PillarBadge, { pillar: c.pillar }), h('span', { className: 'pm-card-type' }, tx(c.type)), date && h(c.date ? 'time' : 'span', { className: 'pm-card-date' }, date)),
          h(Hd, { className: 'sm-postcard-title' }, tx(c.title)),
          c.teaser && h('p', { className: 'sm-postcard-excerpt' }, tx(c.teaser)),
          meta && h(Meta, null, meta)),
        h('div', { className: 'pm-card-foot' },
          h('div', { className: 'pm-card-actions' }, acts.map(function (a, i) {
            return h('div', { key: i, className: 'pm-card-action' }, h(Action, Object.assign({ noHubLabel: c.access === 'hub' }, a)), a.note && h('p', { className: 'pm-note' }, tx(a.note)));
          })),
          c.access && h(AccessLabel, { kind: c.access }))));
  }

  /** PM.EventCard({ title, when, timezone, format, audience, place, image, imageSize, actions, layout, headingLevel }) or
      PM.EventCard({ item: PM.item('novacancy-london-2027') }): pattern 4. Banner image (kit MediaFrame at the banner's own ratio, so its
      baked-in text is never cropped), title, date + time zone, format, audience, place and one registration action. layout 'featured' = side by side. */
  function EventCard(p) {
    var c = p.item ? Object.assign({}, p.item, p) : p;
    var a = (c.actions || [])[0], Hd = 'h' + (c.headingLevel || 3);
    function row(k, v, ic) { return v ? h('div', { className: 'pm-ev-row' }, h('dt', null, icon(ic, 'pm-ic-sm'), h('span', { className: 'sm-visually-hidden' }, s(k))), h('dd', null, v)) : null; }
    return h('article', { className: 'pm-event' + (c.layout === 'featured' ? ' pm-event-featured' : '') + (c.className ? ' ' + c.className : '') },
      c.image && h('div', { className: 'pm-event-media' }, h(S.MediaFrame, { size: 'card', ratio: (c.imageSize || [1340, 698]).join(' / '), photo: c.image, alt: '', className: 'pm-event-frame' })),
      h('div', { className: 'pm-event-body' },
        h('div', { className: 'pm-card-tags' }, c.pillar && h(PillarBadge, { pillar: c.pillar }), h('span', { className: 'pm-card-type' }, tx(c.type)), c.format && h('span', { className: 'pm-card-type' }, '· ' + tx(c.format))),
        h(Hd, { className: 'pm-event-title' }, tx(c.title)),
        h('dl', { className: 'pm-ev-list' },
          row('date', c.when && h(F, null, h('strong', null, tx(c.when)), c.timezone && h('span', null, ' · ' + tx(c.timezone))), UI('rooms')),
          row('place', tx(c.place), KI('globe')),
          row('audience', tx(c.audience), KI('users-01'))),
        h('div', { className: 'pm-event-foot' },
          a && h(Action, Object.assign({}, a, { hierarchy: 'primary', size: 'md' })),
          c.access && h(AccessLabel, { kind: c.access }))));
  }

  /** PM.RouteCard({ route } | { key }): pattern 1a. One partner route as a whole-card link (kit icon tile, route name, lead line, text and the
      route's CTA with the kit chevron) to its section on Ways to Partner. Pass href to override (e.g. the in-page anchor on Ways to Partner). */
  function RouteCard(p) {
    var r = p.route || ROUTE[p.key] || {};
    var href = p.href || r.href;
    return h('a', { className: 'pm-route' + (r.priority ? ' pm-route-priority' : ''), href: href },
      h('span', { className: 'sm-icon-tile' }, r.icon),
      h('h3', { className: 'pm-route-title' }, tx(p.title || r.title)),
      h('p', { className: 'pm-route-lead' }, tx(p.lead || r.lead)),
      h('p', { className: 'pm-route-text' }, tx(p.text || r.text)),
      h('span', { className: 'sm-btn sm-btn-md sm-btn-link-color pm-route-link' }, tx(p.cta || r.cta), h('span', { className: 'sm-icon' }, CHEV)));
  }

  /** PM.RouteDetail({ route|key, id, title, text, who, involves, prepare, action, aside, reverse }): pattern 1b. The in-page detail for one route on
      Ways to Partner: heading + intro, then "Who it is for" / "What it involves" (kit CheckList) and one next step (PM.Action props).
      who / involves / prepare: { title, items: [] } with copy from the brief only. aside: optional node beside the copy (e.g. a ContentCard). */
  function RouteDetail(p) {
    var r = p.route || ROUTE[p.key] || {};
    var id = p.id || r.key;
    function block(b) { return b && h('div', { className: 'pm-rd-block' }, h('h3', null, tx(b.title)), b.text && h('p', null, tx(b.text)), b.items && h(S.CheckList, { size: 'sm', items: b.items.map(tx) })); }
    return h('section', { id: id, className: 'pm-sec pm-rd' + (p.tint ? ' sm-band-tint' : '') + (p.reverse ? ' pm-rd-reverse' : ''), 'aria-labelledby': id + '-title' },
      h('div', { className: 'sm-container pm-rd-grid' + (p.aside ? '' : ' pm-rd-solo') },
        h('div', { className: 'pm-rd-copy' },
          h('div', { className: 'pm-rd-kicker' }, h('span', { className: 'sm-icon-tile' }, r.icon), h('span', { className: 'sm-sec-eyebrow' }, tx(r.title))),
          h('h2', { id: id + '-title' }, tx(p.title)),
          p.text && h('p', { className: 'pm-rd-intro' }, tx(p.text)),
          (p.who || p.involves || p.prepare) && h('div', { className: 'pm-rd-blocks' }, block(p.who), block(p.involves), block(p.prepare)),
          p.action && h('div', { className: 'pm-rd-action' }, h(Action, Object.assign({ hierarchy: 'primary' }, p.action)))),
        p.aside && h('div', { className: 'pm-rd-aside' }, p.aside)));
  }

  /* ------------------------------------------------------------------ Standalone shell (round 4) ------------------------------------------------------------------ */
  /* The microsite is standalone: its own header (no siteminder.com SiteNav, no announcement bar), the kit SiteFooter underneath.
     KIT GAP: the kit has no microsite header, so PM.Header is custom, built from kit tokens, the kit logo and the kit Button. */

  /** PM.Header({ active }): the microsite header. SiteMinder logo | "Partners" (home link), four page links (active one underlined in the
      partner gradient) and Partner Hub (external, sign-in) on the right. Under 960px the links fold into a menu button. */
  function Header(p) {
    var active = (p && p.active) || 'home';
    var open = React.useState(false), menuOpen = open[0], setOpen = open[1];
    React.useEffect(function () {
      if (!menuOpen) return;
      var onKey = function (e) { if (e.key === 'Escape') setOpen(false); };
      document.addEventListener('keydown', onKey); return function () { document.removeEventListener('keydown', onKey); };
    }, [menuOpen]);
    var links = [['home', 'home'], ['ways', 'ways'], ['resources', 'resources'], ['apply', 'apply']].map(function (l) {
      return h('a', { key: l[0], href: page(l[0]), className: 'pm-hdr-link' + (active === l[0] ? ' is-active' : ''), 'aria-current': active === l[0] ? 'page' : undefined }, s(l[1]));
    });
    var hub = h(S.Button, { hierarchy: 'primary', size: 'md', href: LINKS.hub, className: 'pm-hdr-hub', iconLeading: LOCK },
      s('hub'), h('span', { className: 'sm-visually-hidden' }, s('hubSr')));
    return h('header', { className: 'pm-hdr' + (menuOpen ? ' is-open' : '') },
      h('div', { className: 'pm-hdr-inner' },
        h('a', { className: 'pm-hdr-brand', href: page('home'), 'aria-label': 'SiteMinder Partners home' },
          h('img', { src: (S.assets && S.assets.logo) || H.M('logo.svg'), alt: 'SiteMinder', width: 132, height: 24 }),
          h('span', { className: 'pm-hdr-sep', 'aria-hidden': 'true' }),
          h('span', { className: 'pm-hdr-name' }, s('section'))),
        h('nav', { className: 'pm-hdr-nav', 'aria-label': s('navLabel') }, links),
        h('div', { className: 'pm-hdr-right' }, hub,
          h('button', { type: 'button', className: 'pm-hdr-menu', 'aria-expanded': menuOpen, 'aria-controls': 'pm-hdr-panel', onClick: function () { setOpen(!menuOpen); } },
            h('span', { className: 'sm-visually-hidden' }, menuOpen ? 'Close menu' : 'Open menu'),
            h('span', { className: 'pm-hdr-burger', 'aria-hidden': 'true' }, h('i'), h('i'), h('i'))))),
      h('div', { id: 'pm-hdr-panel', className: 'pm-hdr-panel', hidden: !menuOpen },
        h('nav', { 'aria-label': s('navLabel') }, links),
        h('div', { className: 'pm-hdr-panel-hub' }, h(Handoff, { href: LINKS.hub, hub: true, noHubLabel: true }, hub))));
  }

  /** PM.Shell({ active, children }): the page wrapper for every microsite page: kit Page (Corporate) without the siteminder.com SiteNav,
      the microsite header, the page sections, then the kit SiteFooter. */
  function Shell(p) {
    return h(S.Page, { brand: 'corporate', nav: false, className: 'pm-page' }, h(Header, { active: p.active }), p.children);
  }

  /** PM.AnnounceChip({ label, text, href }): the slot for big announcements (brief: "design a slot for it"), shown above a hero title.
      A small partner-pill label + the announcement + chevron, as one link (external ones get the handoff text for screen readers). */
  function AnnounceChip(p) {
    var ext = isExternal(p.href);
    return h('a', { className: 'pm-announce', href: p.href },
      h('span', { className: 'pm-announce-label' }, tx(p.label)),
      h('span', { className: 'pm-announce-text' }, tx(p.text)),
      ext && h('span', { className: 'sm-visually-hidden' }, ' (' + s('opensSr', { host: host(p.href) }) + ')'),
      h('span', { className: 'pm-announce-chev', 'aria-hidden': 'true' }, ext ? EXT : CHEV));
  }

  /** PM.Spotlight({ id, eyebrow, title, text, actions, media, reverse, tint, className }): a split section, copy on one side and media
      (photo, PM.Visual, a card) on the other. eyebrow renders as PM.Pill. reverse puts the media first on wide screens. */
  function Spotlight(p) {
    var tid = p.id ? p.id + '-title' : undefined;
    return h('section', { id: p.id, 'aria-labelledby': tid, className: 'pm-sec pm-spot' + (p.tint ? ' sm-band-tint' : '') + (p.reverse ? ' pm-spot-rev' : '') + (p.className ? ' ' + p.className : '') },
      h('div', { className: 'sm-container pm-spot-grid' },
        h('div', { className: 'pm-spot-copy' },
          p.eyebrow && h(Pill, null, p.eyebrow),
          h('h2', { id: tid }, p.title),
          [].concat(p.text || []).map(function (x, i) { return h('p', { key: i }, x); }),
          p.children,
          p.actions && h('div', { className: 'pm-spot-actions' }, p.actions)),
        p.media && h('div', { className: 'pm-spot-media' }, p.media)));
  }

  /** PM.SplitBand({ id, items: [{ eyebrow, title, text, actions }] }): the closing navy panel, one or two columns side by side (divider
      between), e.g. "Already a partner? There's more ahead." + "Your partner toolkit, all in one place". Actions sit on dark: pass
      onDark: true / hierarchy 'white' to PM.Action. */
  function SplitBand(p) {
    var its = p.items || [];
    return h('section', { id: p.id, className: 'pm-sec pm-splitband-sec' },
      h('div', { className: 'sm-container' },
        h('div', { className: 'pm-splitband' + (its.length > 1 ? ' pm-splitband-2' : '') },
          its.map(function (it, i) {
            var tid = (p.id || 'pm-sb') + '-' + i;
            return h('div', { key: i, className: 'pm-splitband-col', role: 'group', 'aria-labelledby': tid },
              it.eyebrow && h(Pill, null, it.eyebrow),
              h('h2', { id: tid }, it.title),
              [].concat(it.text || []).map(function (x, j) { return h('p', { key: j }, x); }),
              it.actions && h('div', { className: 'pm-splitband-actions' }, it.actions));
          }))));
  }

  /** PM.RoutePicker({ items, value, onChange, renderDetail, label, hash, idPrefix }): pattern 1, compact form. A list of routes on the left
      (kit icon tile, name, one line) and the selected route's detail on the right, in a white panel topped with the partner gradient.
      items: [{ key, icon, title, lead }]. renderDetail(key) returns the panel content. hash: true keeps the selection in the URL hash
      (#build) and selects from it, so links like ways-to-partner#build open that route. Under 900px the panel follows the list. */
  function RoutePicker(p) {
    var keys = p.items.map(function (i) { return i.key; });
    var fromHash = function () { var k = (window.location.hash || '').slice(1); return keys.indexOf(k) >= 0 ? k : null; };
    var st = React.useState((p.hash && fromHash()) || p.value || keys[0]), cur = st[0], setCur = st[1];
    var panelRef = React.useRef(null), rootRef = React.useRef(null);
    React.useEffect(function () {
      if (!p.hash) return;
      var on = function () { var k = fromHash(); if (k) { setCur(k); if (rootRef.current) rootRef.current.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } };
      window.addEventListener('hashchange', on);
      if (fromHash() && rootRef.current) setTimeout(function () { rootRef.current.scrollIntoView({ block: 'start' }); }, 300);
      return function () { window.removeEventListener('hashchange', on); };
    }, []);
    React.useEffect(function () { if (p.value && p.value !== cur && keys.indexOf(p.value) >= 0) setCur(p.value); }, [p.value]);
    function pick(k) {
      setCur(k); if (p.onChange) p.onChange(k);
      if (p.hash) { try { history.replaceState(null, '', '#' + k); } catch (e) {} }
      if (window.innerWidth < 900 && panelRef.current) panelRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    var pid = (p.idPrefix || 'pm-rp') + '-panel';
    return h('div', { ref: rootRef, className: 'pm-rp' },
      h('div', { className: 'pm-rp-list' },
        p.label && h('p', { className: 'pm-rp-label' }, p.label),
        h('ul', null, p.items.map(function (it) {
          var on = it.key === cur;
          return h('li', { key: it.key },
            h('button', { type: 'button', className: 'pm-rp-item' + (on ? ' is-on' : ''), 'aria-pressed': on, 'aria-controls': pid, onClick: function () { pick(it.key); } },
              h('span', { className: 'sm-icon-tile', 'aria-hidden': 'true' }, it.icon),
              h('span', { className: 'pm-rp-item-copy' }, h('strong', null, tx(it.title)), it.lead && h('span', null, tx(it.lead))),
              h('span', { className: 'pm-rp-chev', 'aria-hidden': 'true' }, CHEV)));
        }))),
      h('div', { ref: panelRef, id: pid, className: 'pm-rp-panel', 'aria-live': 'polite' }, p.renderDetail(cur)));
  }

  window.PM = {
    lang: function () { return LANG; }, setLang: setLang, t: t, tx: tx, str: s, STR: STR,
    url: url, page: page, host: host, isExternal: isExternal,
    LINKS: LINKS, PILLARS: PILLARS, PILLAR: PILLAR, ROUTES: ROUTES, ROUTE: ROUTE, TYPES: TYPES, CONTENT: CONTENT, PARTNER_LOGOS: PARTNER_LOGOS,
    item: item, items: items, ICONS: ICONS, icon: icon,
    ALL_LOGOS: ALL_LOGOS,
    Announcement: Announcement, Nav: Nav, Head: Head, Section: Section,
    Pill: Pill, Band: Band, Visual: Visual, HeroArt: HeroArt, LogoBand: LogoBand, LinkCard: LinkCard,
    AccessLabel: AccessLabel, Handoff: Handoff, Action: Action, PillarBadge: PillarBadge,
    ContentCard: ContentCard, EventCard: EventCard, RouteCard: RouteCard, RouteDetail: RouteDetail,
    Header: Header, Shell: Shell, AnnounceChip: AnnounceChip, Spotlight: Spotlight, SplitBand: SplitBand, RoutePicker: RoutePicker
  };
})();
