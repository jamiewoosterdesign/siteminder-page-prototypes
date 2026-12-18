;(() => {
  const h = React.createElement,
    S = window.SMUI
  const { M, MA, KI, UI, ic } = window.SMUI_HELPERS
  const site = 'https://www.siteminder.com'
  S.setLinkResolver((path) => new URL(path, site).href)
  const base = '/gpt/partners-microsite/'
  const [home, ways, resources, apply] = [
    base,
    ...['ways-to-partner', 'resources-events', 'apply-contact'].map((name) => base + name + '.html'),
  ]
  const nav = [
    ['Home', home],
    ['Ways to partner', ways],
    ['Resources & events', resources],
    ['Apply / Contact', apply],
  ]
  const current = Math.max(
    0,
    nav.findIndex(([, url]) => location.pathname.replace(/\.html$/, '') === url.replace(/\.html$/, '')),
  )
  const hub = 'https://partnerhub.siteminder.com/'
  const guide = site + '/developer-guide/'
  const integration = site + '/integrations/'
  const application = integration + 'apply-now/#apply-now'
  const programs = site + '/partner-programs/'
  const event = site + '/events/novacancy-london-2027/'
  const story = site + '/case-studies/hotel-hirsch-1783/'
  const course =
    hub +
    'lms/courseinfo?id=00o00000000001V00cy&mode=browsecourses&retUrl=%2Flms%2Findex%2F%3Fmode%3DbrowseCourses%26section%3D%26view%3Dtile%26kw%3D%26lang%3D%26category%3DAll'
  const arrowRight = KI('arrow-right', 20)
  const chevronRight = KI('chevron-right', 20)
  const badge = h('img', {
    src: base + 'media/partners-badge.svg',
    width: 142,
    height: 27,
    alt: 'SiteMinder Partners',
  })
  const lock = ic(['M5 10h14v11H5z', 'M8 10V7a4 4 0 0 1 8 0v3'])
  const box = (cls, ...children) => h('div', { className: cls }, ...children)
  const photo = (file, alt = '', cls = '') => h('img', { src: M(file), alt, className: cls })
  const btn = (label, href, hierarchy = 'primary', size = 'lg', iconTrailing) =>
    h(
      S.Button,
      {
        key: label,
        href,
        hierarchy,
        size,
        iconTrailing,
      },
      label,
    )
  const link = (label, href, icon) =>
    h('a', { className: 'jump', href }, label, icon)
  const tag = (text) => h('span', { className: 'tag' }, text)
  const title = (heading, body) => box('heading', h('h2', null, heading), body && h('p', null, body))
  const block = (id, cls, ...children) =>
    h('section', { id, className: 'block ' + cls }, box('wrap', ...children))
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  function Header() {
    const [open, set] = React.useState(false)
    const toggle = React.useRef()
    // Animate the new marker from the previous page's link, even across full document loads.
    React.useLayoutEffect(() => {
      if (reduced || !document.referrer || !matchMedia('(min-width: 961px)').matches) return
      const from = new URL(document.referrer)
      if (from.origin !== location.origin) return
      const links = [...document.querySelectorAll('#navigation a')]
      const previous = links.find(
        (a) => a.pathname.replace(/\.html$/, '') === from.pathname.replace(/\.html$/, ''),
      )
      if (!previous || previous === links[current]) return
      const old = previous.getBoundingClientRect()
      const next = links[current].getBoundingClientRect()
      const dx = old.left - next.left
      document
        .querySelector('.navLight')
        .animate(
          [
            { transform: 'translateX(' + dx + 'px) scaleX(' + old.width / next.width + ')' },
            {
              transform:
                'translateX(' + dx * 0.45 + 'px) scaleX(' + (1 + Math.min(0.55, Math.abs(dx) / 680)) + ')',
            },
            { transform: 'none' },
          ],
          { duration: 470, easing: 'cubic-bezier(.22,.75,.28,1)' },
        )
    }, [])
    return h(
      'header',
      {
        className: 'sn-header top',
        onKeyDown: (e) => {
          if (e.key === 'Escape') {
            set(false)
            toggle.current.focus()
          }
        },
      },
      box(
        'sn-bar bar',
        h(
          'a',
          { className: 'sn-brand wordmark', href: home },
          h('picture', null,
            h('source', { media: '(max-width: 760px)', srcSet: base + 'media/siteminder-nav-mobile.svg' }),
            h('img', { src: base + 'media/siteminder-nav.svg', alt: 'SiteMinder' }),
          ),
          h('span', null, 'Partners'),
        ),
        h(
          'nav',
          { 'aria-label': 'Partner pages', id: 'navigation', className: open ? 'expanded' : '' },
          nav.map(([name, href], i) =>
            h(
              'a',
              { key: name, href, 'aria-current': current === i ? 'page' : undefined },
              name,
              current === i && h('span', { className: 'navLight', 'aria-hidden': true }),
            ),
          ),
        ),
        box(
          'sn-actions tools',
          h('a', { className: 'sn-start', href: hub }, 'Partner Hub', current === 3 ? arrowRight : chevronRight),
          h(
            'button',
            {
              className: 'sn-toggle menu',
              ref: toggle,
              'aria-label': 'Toggle navigation',
              'aria-expanded': open,
              'aria-controls': 'navigation',
              onClick: () => set(!open),
            },
            ic(open ? ['M5 5l14 14', 'M19 5L5 19'] : ['M3 6h18', 'M3 12h18', 'M3 18h18']),
          ),
        ),
      ),
    )
  }
  // The scene fades into the kit pattern independently of the full-opacity portrait.
  function heroArt(isWays = false) {
    const layer = (file, className) =>
      h('img', {
        src: base + 'media/' + file + '.webp',
        className,
        alt: '',
        width: 1254,
        height: 1254,
      })
    const nodes = [
      [50, 9],
      [89, 37],
      [74, 83],
      [26, 83],
      [11, 37],
    ]
    const graphic = isWays
      ? box(
          'appGrid',
          ...routes.map(([, icon], i) => h('span', { key: icon, style: { '--i': i } }, UI(icon, 24))),
        )
      : box(
          'constellation',
          h(
            'svg',
            { viewBox: '0 0 100 100' },
            nodes.map(([x, y], i) =>
              h(
                'g',
                { key: i, style: { '--i': i } },
                h('line', { x1: 50, y1: 50, x2: x, y2: y }),
                h('circle', { cx: x, cy: y, r: 6 }),
              ),
            ),
          ),
          h('img', { src: base + 'media/logomark-corporate.svg', alt: '', width: 128, height: 128 }),
        )
    const caption = isWays
      ? box(
          'pathWidget',
          box(
            'routeRoll',
            ...routes.map(([name, icon], i) =>
              h('span', { key: name, style: { '--i': i } }, box('tileIcon', UI(icon, 20)), name),
            ),
          ),
          box('routeTrack', ...routes.map(([name], i) => h('i', { key: name, style: { '--i': i } }))),
        )
      : box(
          'networkLabel',
          box('networkTitle', 'Partner network'),
          box(
            'networkFlow',
            ...routes.map(([name, icon], i) =>
              h(
                'span',
                { key: name, className: 'flowStop', style: { '--i': i } },
                UI(icon, 16),
                i < routes.length - 1 && h('i'),
              ),
            ),
          ),
        )
    return h(
      'div',
      { className: 'heroArt ' + (isWays ? 'pathsArt' : 'homeArt'), 'aria-hidden': true },
      photo(isWays ? 'BGP03_lite-come-together.svg' : 'BGP01_lite-waves.svg', '', 'heroPattern'),
      layer(isWays ? 'lounge' : 'courtyard', 'heroSetting'),
      layer(isWays ? 'consultant' : 'conversation', 'portrait'),
      box('floatCard emblem', graphic),
      box('floatCard caption', caption),
    )
  }
  const routes = [
    [
      'Build',
      'atom',
      'Connect your technology to SiteMinder.',
      'Build with SiteMinder',
      'For software companies that want to connect a product to the systems hotels use. Identify the information your product needs to exchange, then check the integration process in the Developer Guide.',
      'Explore the Developer Guide',
      guide,
    ],
    [
      'Implement',
      'presentation',
      'Help hotels put new technology into practice.',
      'Implement with SiteMinder',
      'For consultants and service teams who help hotels set up and use technology. Consider which systems you support, the markets you serve and how you help hotel teams get started.',
      'Find an expert',
      integration + 'find-an-expert/',
    ],
    [
      'Refer',
      'comms',
      'Introduce hoteliers who could benefit from SiteMinder.',
      'Refer business to SiteMinder',
      'If you advise hotels, you may be able to earn a reward for an eligible referral. Check the programme terms before making an introduction.',
      'See partner programmes',
      programs,
    ],
    [
      'Resell',
      'building',
      'Offer SiteMinder solutions to your customers.',
      'Resell SiteMinder solutions',
      'For businesses looking to sell SiteMinder alongside their own services. Consider which customers you would serve and where you operate. Reseller terms and next steps are still being confirmed.',
      'See partner programmes',
      programs,
    ],
  ]
  const topics = [
    ['Reach', 'Connect with hotels looking for technology and services like yours.'],
    ['Strength', 'Get practical guidance and training to support your customers.'],
    ['Visibility', 'Meet hoteliers and share your expertise at industry events.'],
    ['Insight', 'Use traveller research to help hotels plan their next move.'],
  ]
  const topicURL = (name) => resources + '?topic=' + name + '#library'
  const routeURL = (url, name) =>
    url + '?route=' + encodeURIComponent(name) + (url === apply ? '#enquiry' : '#routes')
  const hubBand = () =>
    h('div', { id: 'hub' },
      h(S.CtaBand, {
        className: 'partnerHubCta',
        pattern: 'waves',
        title: 'Already a partner?',
        text: 'Sign in to Partner Hub for training, tools and partner-only resources.',
        actions: [btn('Go to Partner Hub', hub, 'white', 'lg', arrowRight)],
      }),
    )
  const upcoming = Date.now() < Date.parse('2027-02-26T00:00:00Z')
  function Event({ teaser = false }) {
    return h(
      'div',
      { id: 'events', className: 'event' },
      h(S.FeatureRow, {
        reverse: true,
        kicker: upcoming ? 'In person  ·  24–25 February 2027  ·  GMT' : 'Webinars & events',
        title: upcoming ? 'Meet us at NoVacancy London' : 'Learn alongside SiteMinder',
        text: upcoming
          ? 'How is technology changing the way hotels work? Meet the team at Stand E36, ExCeL London. Hotel and technology professionals can book a meeting on the event page.'
          : 'Explore upcoming conversations for hospitality professionals and technology partners.',
        media: upcoming
          ? box('skyline', photo('pages/events/novacancy-london.png', 'London skyline'))
          : box('eventArt', photo('corp-office.webp', 'SiteMinder team')),
        action: teaser
          ? btn('See upcoming events', resources + '#events')
          : box(
              'actions',
              btn(upcoming ? 'View event' : 'View events', upcoming ? event : site + '/events/'),
              upcoming && link('All events', site + '/events/'),
            ),
      }),
    )
  }
  function RouteCards() {
    const grid = React.useRef(null)
    React.useLayoutEffect(() => {
      if (reduced || !window.IntersectionObserver) return
      const cards = Array.from(grid.current.children)
      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const card = entry.target
          const column = cards.filter((other) => other.offsetTop === card.offsetTop && other.offsetLeft < card.offsetLeft).length
          card.style.setProperty('--delay', column * 85 + 'ms')
          card.classList.remove('waiting')
          observer.unobserve(card)
        }
      }, { threshold: 0.1 })
      cards.forEach((card) => {
        card.classList.add('waiting')
        observer.observe(card)
      })
      return () => observer.disconnect()
    }, [])
    return h(
      'div',
      { className: 'routeGrid', ref: grid },
      routes.map(([name, icon, text]) =>
        h(
          'article',
          { className: 'path', key: name },
          box('sm-icon-tile', UI(icon, 24)),
          h('h3', null, name),
          h('p', null, text),
          h(S.Button, { size: 'sm', hierarchy: 'primary', href: routeURL(ways, name) }, 'Explore ' + name),
        ),
      ),
    )
  }
  function HomeGreeting() {
    const key = 'partners-home-visited'
    const [returning, show] = React.useState(() => {
      try { return localStorage.getItem(key) === '1' && !sessionStorage.getItem('partners-welcome-closed') } catch { return false }
    })
    React.useEffect(() => {
      try { localStorage.setItem(key, '1') } catch { /* Storage is optional. */ }
    }, [])
    if (!returning) return null
    return h('aside', { className: 'greeting', 'aria-label': 'Returning visitors' },
      h('strong', null, 'Welcome back.'),
      h('a', { href: resources }, 'See what’s new'),
      h('button', {
        type: 'button',
        'aria-label': 'Dismiss welcome message',
        onClick: () => {
          show(false)
          try { sessionStorage.setItem('partners-welcome-closed', '1') } catch { /* Dismiss for this page. */ }
        },
      }),
    )
  }
  function Home() {
    return h(
      React.Fragment,
      null,
      h(S.PageHero, {
        lockup: badge,
        title: 'Partner with SiteMinder',
        className: 'opening',
        media: box('homeVisual', heroArt(), h(HomeGreeting)),
        text: 'Big ideas go further with the right partners. Work with SiteMinder to reach more hotels and help hoteliers get more from their technology.',
        actions: [btn('Explore ways to partner', ways, 'secondary'), btn('Apply to be a partner', apply)],
      }),
      h('section', { className: 'partnerProof' },
        h(S.PartnerBadge, { size: 'hero' }, '3000+ partners'),
        h('h2', null, 'Connect to the largest integration ecosystem'),
        h(S.Marquee, {
          label: 'Integration partners',
          fade: false,
          rows: [
            ['Expedia', 'Airbnb', 'Google', 'Trip.com', 'Agoda', 'IDeaS', 'Booking.com', 'Tripadvisor'],
            ['Cloudbeds', 'Oracle', 'Apaleo', 'RMS', 'Hotelbeds', 'Duetto', 'Mews', 'Protel'],
          ].map((row) => row.map((name) => h(S.LogoTile, window.SMUI_HELPERS.LOGO(name)))),
        }),
      ),
      h(S.IconCards, {
        variant: 'plain',
        cols: 4,
        className: 'pillars',
        align: 'center',
        title: 'Why partner with SiteMinder',
        items: topics.map(([name, text]) => ({
          pictograph: name.toLowerCase(),
          title: name,
          text,
          href: topicURL(name),
        })),
      }),
      block(
        'paths',
        'spectrum',
        title('Choose your path to growth'),
        h(RouteCards),
      ),
      block(
        'story',
        'proof',
        box(
          'storyCopy',
          tag('Partner story'),
          h('h2', null, 'How 3RPMS and SiteMinder changed the working day at Hotel Hirsch'),
          h(
            'p',
            null,
            'At this family-run hotel on Lake Constance, connecting property management with distribution gave the team a way to manage daily operations on the move.',
          ),
          link('Read the story', story),
        ),
        photo('fg/role-owner-hero.webp', '', 'storyPhoto'),
      ),
      h(Event, { teaser: true }),
      block(
        'latest',
        'latest',
        title('A fresh perspective for your next move'),
        box(
          'cards',
          catalog.slice(0, 2).map((item) => h(ResourceCard, { key: item.name, item, teaser: true })),
        ),
        link('Explore the latest', resources + '#library', chevronRight),
      ),
      hubBand(),
    )
  }
  const query = new URLSearchParams(location.search)
  function choose(key, value, id) {
    const url = new URL(location.href)
    url.searchParams.set(key, value)
    url.hash = id
    history.replaceState(null, '', url)
  }
  function Routes() {
    const [choice, set] = React.useState(
      Math.max(
        0,
        routes.findIndex(([name]) => name === query.get('route')),
      ),
    )
    const [name, , , heading, text, label, url] = routes[choice]
    return block(
      'routes',
      'selector',
      title('Explore partner routes'),
      box(
        'chooser',
        h(
          'div',
          { className: 'choices', role: 'group', 'aria-label': 'Choose a route' },
          routes.map(([route, symbol, summary], i) =>
            h(
              'button',
              {
                key: route,
                'aria-pressed': i === choice,
                'aria-controls': 'details',
                onClick: () => {
                  set(i)
                  choose('route', route, 'routes')
                },
              },
              i === choice ? box('sm-icon-tile', UI(symbol, 20)) : UI(symbol, 28),
              box('option', h('strong', null, route), h('span', null, summary)),
              chevronRight,
            ),
          ),
        ),
        h(
          'div',
          { id: 'details', 'aria-live': 'polite' },
          h(S.Badge, { color: 'brand', size: 'lg' }, name),
          h('h3', null, heading),
          h('p', null, text),
          box(
            'actions',
            h(S.Button, { href: url, hierarchy: 'secondary', size: 'md' }, label),
            btn('Start a partnership enquiry', routeURL(apply, name), 'primary', 'md', chevronRight),
          ),
        ),
      ),
    )
  }
  function Ways() {
    return h(
      React.Fragment,
      null,
      h(S.PageHero, {
        lockup: badge,
        title: 'Choose your path to growth',
        text: 'Build, implement, refer or resell. Explore how your expertise can open new opportunities for your business and help hoteliers thrive.',
        actions: [btn('Compare partner routes', '#routes')],
        media: heroArt(true),
      }),
      h(Routes),
      h(S.FeatureRow, {
        title: 'Where does your product fit?',
        kicker: 'Integrations',
        text: 'See how hotel systems work together, from updating rates to distributing availability across booking channels.',
        media: reduced
          ? photo('hotel-hero-wide-2048.webp')
          : MA('A02', { alt: 'One update across booking channels' }),
        action: box(
          'actions',
          btn('Explore integrations', integration),
          link('Browse technical resources', topicURL('Strength')),
        ),
      }),
      block(
        'ecosystem',
        'ecosystem',
        box(
          'ecosystemCopy',
          h('h2', null, 'Meet some of our technology partners'),
          h(
            'p',
            null,
            'Explore the property management systems and booking channels that hotels connect to through SiteMinder.',
          ),
          btn('Browse integrations', integration),
        ),
        box(
          'partnerLogos',
          ...[
            'Cloudbeds',
            'Oracle',
            'Mews',
            'Apaleo',
            'Protel',
            'RMS',
            'Booking.com',
            'Expedia',
            'Airbnb',
          ].map((name) => h('img', { key: name, ...window.SMUI_HELPERS.LOGO(name), loading: 'lazy' })),
        ),
      ),
      hubBand(),
    )
  }
  const catalog = [
    {
      name: 'Changing Traveller Report 2027',
      type: 'Report & toolkit',
      topic: 'Insight',
      artwork: 'ctr-2027.jpg',
      text: 'See how travellers discover and choose hotels, then use the campaign assets to share the findings with your customers.',
      links: [
        ['Read the report', site + '/changing-traveller-report/'],
        ['Get the partner toolkit', 'https://for.siteminder.com/AfPzegKDa'],
      ],
    },
    {
      name: 'The Response Gap',
      type: 'Research',
      topic: 'Insight',
      image: 'fg/about-discover-ai-in-hospitality.webp',
      text: 'Find out what stops hotels from reacting to changes in demand and how faster decisions can help them capture revenue.',
      links: [
        ['Read the research', site + '/the-response-gap/'],
        ['English PDF', 'https://downloads.siteminder.com/brand-research/brand-research-whitepaper-en.pdf'],
      ],
    },
    {
      name: 'SiteMinder Multi Property',
      type: 'Course  ·  2024  ·  45 min',
      topic: 'Strength',
      gated: true,
      image: 'coastal-resort@1x.webp',
      text: 'Learn how hotel groups and chains can manage distribution across multiple properties.',
      links: [['Open the course', course]],
    },
    {
      name: 'Developer Guide',
      type: 'Technical guidance',
      topic: 'Strength',
      image: 'corp-office.webp',
      text: 'Check the integration process and explore the APIs available for your product.',
      links: [['Explore the Developer Guide', guide]],
    },
    {
      name: 'Hotel Hirsch 1783',
      type: 'Partner story  ·  August 2025',
      topic: 'Reach',
      image: 'fg/role-owner-hero.webp',
      text: 'See how 3RPMS and SiteMinder connected hotel operations and distribution for a family business.',
      links: [['Read the story', story]],
    },
    {
      name: 'Meet the industry',
      type: 'Events',
      topic: 'Visibility',
      image: 'fg/office-london.webp',
      text: 'Find opportunities to meet the SiteMinder team and connect with hospitality professionals.',
      links: [['Browse events', site + '/events/']],
    },
    {
      name: 'SiteMinder integrations',
      type: 'Directory',
      topic: 'Reach',
      image: 'fg/siteminder-product-photo.webp',
      text: 'Explore the technology partners that hoteliers can connect to SiteMinder.',
      links: [['Explore integrations', integration]],
    },
    {
      name: 'Find an Expert',
      type: 'Directory',
      topic: 'Visibility',
      image: 'fg/about-hero-office.webp',
      text: 'See how consultants and service partners present their expertise to hotels.',
      links: [['Explore the directory', integration + 'find-an-expert/']],
    },
  ]
  function ResourceCard({ item, teaser }) {
    return h(
      'article',
      { className: 'resource', id: teaser ? undefined : item.name.split(' ')[0].toLowerCase() },
      item.artwork
        ? h('img', { src: base + 'media/' + item.artwork, alt: '', className: 'reportCover' })
        : photo(item.image),
      box(
        'cardCopy',
        box('meta', tag(item.topic), item.type),
        h('h3', null, item.name),
        h('p', null, item.text),
        teaser
          ? link(
              item === catalog[0] ? 'Explore the report and toolkit' : 'Explore the research',
              resources + '#' + item.name.split(' ')[0].toLowerCase(),
            )
          : box(
              'cardEnd',
              box(
                'access',
                item.gated ? lock : null,
                item.gated ? 'Partner Hub sign-in required' : 'Public access',
              ),
              box('actions', ...item.links.map((pair) => link(...pair, arrowRight))),
            ),
      ),
    )
  }
  function Library() {
    const filters = ['All', ...topics.map((t) => t[0])]
    const [topic, set] = React.useState(filters.includes(query.get('topic')) ? query.get('topic') : 'All')
    return block(
      'library',
      'latest',
      title('Latest from our partner ecosystem', 'Browse by topic to find research, tools and training.'),
      h(
        'div',
        { id: 'partner-library', className: 'filters', role: 'group', 'aria-label': 'Browse a topic' },
        filters.map((t) =>
          h(
            'button',
            {
              key: t,
              'aria-pressed': topic === t,
              onClick: () => {
                set(t)
                choose('topic', t, 'library')
              },
            },
            t,
          ),
        ),
      ),
      h(
        'div',
        { className: 'cards', 'aria-live': 'polite' },
        catalog
          .filter((item) => topic === 'All' || item.topic === topic)
          .map((item) => h(ResourceCard, { key: item.name, item })),
      ),
    )
  }
  // Organiser listings are industry dates, not claims about SiteMinder attendance.
  function Calendar() {
    const dates = [
      [
        '2027-01-24T23:00:00Z',
        '20–24 January',
        'Madrid, Spain',
        'FITUR',
        'https://www.ifema.es/en/fitur/faqs',
      ],
      ['2027-02-26T00:00:00Z', '24–25 February', 'London, UK', 'NoVacancy London', event],
      [
        '2027-03-18T23:00:00Z',
        '16–18 March',
        'Berlin, Germany',
        'ITB Berlin',
        'https://www.itb.com/en/besuchen',
      ],
    ].filter(([end]) => Date.now() < Date.parse(end))
    if (!dates.length) return null
    return block(
      'calendar',
      'calendar',
      box(
        'calendarIntro',
        h('h2', null, 'Upcoming industry events'),
        link('All SiteMinder events', site + '/events/', arrowRight),
      ),
      box(
        'eventList',
        ...dates.map(([, date, city, name, url]) =>
          h(
            'a',
            { key: name, href: url },
            box('eventInfo', h('span', null, date + ' 2027 · ' + city), h('h3', null, name)),
            arrowRight,
          ),
        ),
      ),
    )
  }
  function Webinars() {
    const recordings = [
      ['Bookings and revenue automation', 'bookings-revenue-automation-webinar'],
      ['Managing hotel reviews', 'manage-hotel-reviews-webinar'],
    ]
    return block('webinars', 'calendar',
      box('calendarIntro', h('h2', null, 'Webinars')),
      box('eventList', ...recordings.map(([name, slug]) =>
        h('a', { key: slug, href: site + '/downloads/' + slug + '/' },
          box('eventInfo', h('span', null, 'On demand'), h('h3', null, name)), arrowRight))),
    )
  }
  function Resources() {
    return h(
      React.Fragment,
      null,
      h(S.SubNav, {
        title: 'Resources & events',
        href: location.origin + resources,
        mobileLabel: 'Go to section',
        items: [
          { label: 'Events', href: '#events' },
          { label: 'Webinars', href: '#webinars' },
          { label: 'Latest from the ecosystem', href: '#library' },
          { label: 'Partner library', href: '#partner-library' },
        ],
      }),
      h(S.PageHero, {
        layout: 'centered',
        lockup: badge,
        title: 'Resources and events',
        text: 'Find practical guidance, fresh insights and opportunities to meet the people shaping hotel technology.',
        actions: [btn('Browse resources', '#library')],
      }),
      h(Event),
      h(Calendar),
      h(Webinars),
      h(Library),
      hubBand(),
    )
  }
  const partnerOptions = [...routes.map(([name]) => name), 'Not sure yet']
  function RouteChoice({ initial }) {
    const [choice, setChoice] = React.useState(initial)
    const summary = routes.find(([name]) => name === choice)?.[2]
    const hint = summary
      ? choice + ': ' + summary[0].toLowerCase() + summary.slice(1)
      : choice === 'Not sure yet'
        ? 'Tell us about your goals and we’ll help you choose a route.'
        : 'Choose a route to see how we can work together.'
    return h(
      'span',
      { className: 'routeChoice', role: 'radiogroup', 'aria-labelledby': 'route-label', 'aria-required': true },
      h('span', { id: 'route-label' }, 'Partner route', h('span', { className: 'sm-enq-req', 'aria-hidden': true }, '*')),
      h(
        'span',
        { className: 'sm-enq-room-options' },
        partnerOptions.map((option) =>
          h(
            'label',
            { key: option, className: choice === option ? 'is-selected' : undefined },
            h('input', {
              type: 'radio',
              name: 'route',
              value: option,
              required: true,
              checked: choice === option,
              onChange: () => setChoice(option),
            }),
            option,
          ),
        ),
      ),
      h('span', { className: 'routeHint', role: 'status' }, hint),
    )
  }
  function Enquiry() {
    const [submitted, setSubmitted] = React.useState(false)
    const panel = React.useRef(null)
    const selected = query.get('route')
    const restarting = React.useRef(false)
    React.useLayoutEffect(() => {
      if (submitted) {
        panel.current.querySelector('[role="status"]').focus()
        return
      }
      if (restarting.current) {
        restarting.current = false
        const form = panel.current
        const field = form.querySelector('input[name="route"]:checked') || form.querySelector('input[name="route"]')
        field?.focus()
      }
    }, [submitted, selected])

    return h(
      'div',
      { id: 'enquiry', ref: panel },
      submitted
        ? h(
            'div',
            { className: 'enquiryDone', role: 'status', tabIndex: -1 },
            h(S.PartnerBadge, null, 'Confirmation preview'),
            h('h2', null, 'Thanks for getting in touch'),
            h('p', null, 'Our team will review your enquiry and contact you about the next step.'),
            h('p', { className: 'previewNote' }, 'This is a prototype. No enquiry was sent.'),
            link('Return to Ways to partner', ways, chevronRight),
            h(
              S.Button,
              {
                hierarchy: 'link-color',
                size: 'md',
                onClick: () => {
                  restarting.current = true
                  setSubmitted(false)
                },
              },
              'Start another enquiry',
            ),
          )
        : h(S.FormCard, {
            // Use FormCard's external labels with the Partners card styling.
            variant: 'white',
            className: 'sm-formcard-partners sm-formcard-accent',
            title: 'Tell us about your business',
            text: h(RouteChoice, { initial: selected }),
            fields: [
              {
                name: 'organisation',
                label: 'Organisation name',
                placeholder: 'Organisation name',
                required: true,
                autoComplete: 'organization',
              },
              { name: 'contact', label: 'Contact name', placeholder: 'Full name', required: true, autoComplete: 'name' },
              {
                name: 'market',
                label: 'Country or market',
                placeholder: 'Country or market',
                required: true,
                autoComplete: 'country-name',
              },
              {
                name: 'email',
                label: 'Work email',
                placeholder: 'name@company.com',
                type: 'email',
                required: true,
                autoComplete: 'email',
              },
              { name: 'website', label: 'Website (optional)', placeholder: 'https://', autoComplete: 'url' },
              {
                name: 'message',
                label: 'What would you like to explore with SiteMinder?',
                placeholder: 'Tell us about your plans',
                type: 'textarea',
                required: true,
              },
            ],
            submitLabel: 'Send partnership enquiry',
            onSubmit: () => setSubmitted(true),
          }),
    )
  }
  function Apply() {
    return h(
      React.Fragment,
      null,
      h(S.PageHero, {
        layout: 'split',
        className: 'enquiryHero',
        lockup: badge,
        title: 'Let’s explore what we could do together',
        text: 'Tell us how you’d like to work with SiteMinder. If you’re still deciding which route fits your business, choose “Not sure yet”.',
        trust: link('Other ways to connect', '#compare', chevronRight),
        media: h(Enquiry),
      }),
      block(
        'compare',
        'contactOptions',
        box(
          'contactOption integrationOption',
          box('optionIcon', UI('atom', 26)),
          h('h2', null, 'Ready to integrate your technology?'),
          h(
            'p',
            null,
            'Check the technical requirements in our Developer Guide or start your application to connect your product to SiteMinder.',
          ),
          btn('Apply for an integration', application, 'primary', 'lg', arrowRight),
          link('Read the Developer Guide', guide, arrowRight),
        ),
        box(
          'contactOption hubOption',
          box('optionIcon', KI('users-01', 26)),
          h('h2', null, 'Already a SiteMinder partner?'),
          h(
            'p',
            null,
            'Sign in to Partner Hub for training, tools and resources for your team. You can also browse public research and upcoming events.',
          ),
          btn('Sign in to Partner Hub', hub, 'white', 'lg', arrowRight),
          link('Browse resources and events', resources, chevronRight),
        ),
      ),
      box('compareNote', 'Still deciding?', link('Compare partner routes', ways, chevronRight)),
    )
  }
  // The kit renders footer and CTA anchors internally. Include links added by filters and route changes.
  function externalLinks(root) {
    const update = (anchor) => {
      if (!(anchor instanceof HTMLAnchorElement)) return
      const internal = anchor.origin === location.origin &&
        (anchor.pathname === base.slice(0, -1) || anchor.pathname.startsWith(base))
      if (!internal && ['http:', 'https:'].includes(anchor.protocol)) {
        anchor.target = '_blank'
        anchor.relList.add('noopener')
        anchor.dataset.externalLink = ''
      } else if (anchor.hasAttribute('data-external-link')) {
        anchor.removeAttribute('target')
        anchor.relList.remove('noopener')
        delete anchor.dataset.externalLink
      }
    }
    const scan = (node) => {
      if (node.nodeType !== 1) return
      if (node.matches('a[href]')) update(node)
      node.querySelectorAll('a[href]').forEach(update)
    }
    scan(root)
    const observer = new MutationObserver((changes) => {
      for (const change of changes) {
        if (change.type === 'attributes') update(change.target)
        else change.addedNodes.forEach(scan)
      }
    })
    observer.observe(root, { childList: true, subtree: true, attributeFilter: ['href'] })
    return () => observer.disconnect()
  }
  function App() {
    React.useLayoutEffect(() => externalLinks(document.getElementById('root')), [])
    React.useLayoutEffect(() => {
      const hash = location.hash
      const anchor = document.getElementById(hash.slice(1))
      if (!anchor || performance.getEntriesByType('navigation')[0]?.type === 'back_forward') return
      // Defer cross-page anchors until kit fonts and media have laid out.
      history.replaceState(history.state, '', location.pathname + location.search)
      document.fonts.ready.then(() =>
        requestAnimationFrame(() => {
          if (location.hash) return
          history.replaceState(history.state, '', hash)
          anchor.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' })
        }),
      )
    }, [])
    return h(
      S.Page,
      { brand: 'partners', nav: false, className: 'partners' },
      h(S.AnnouncementBar, {
        id: 'partners-dashboard',
        link: { label: 'Check out the new dashboard.', href: hub },
      }, h('strong', null, h('img', { src: base + 'media/check-verified-02.svg', width: 20, height: 20, alt: '' }), 'We’ve just launched a new feature!')),
      h(Header),
      h([Home, Ways, Resources, Apply][current]),
    )
  }
  ReactDOM.createRoot(document.getElementById('root')).render(h(App))
})()
