;(() => {
  const h = React.createElement,
    S = window.SMUI
  const { M, MA, KI, UI, ic } = window.SMUI_HELPERS
  const site = 'https://www.siteminder.com'
  S.setLinkResolver((path) => site + path)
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
  // UI kit SVGs from CtaBand and PostCard. Keep direction indicators horizontal.
  const arrowRight = h(
    'svg',
    {
      className: 'sm-btn-arrow',
      viewBox: '0 0 20 20',
      width: 20,
      height: 20,
      fill: 'none',
      'aria-hidden': 'true',
    },
    h('path', {
      fill: 'currentColor',
      d: 'M9.41097 3.57757C9.73641 3.25214 10.2639 3.25214 10.5894 3.57757L16.4227 9.41091C16.7481 9.73635 16.7481 10.2639 16.4227 10.5893L10.5894 16.4226C10.2639 16.748 9.7364 16.748 9.41097 16.4226C9.08554 16.0972 9.08556 15.5697 9.41097 15.2442L13.8218 10.8334H4.16683C3.70661 10.8334 3.33352 10.4603 3.3335 10.0001C3.3335 9.53986 3.70659 9.16677 4.16683 9.16677H13.8218L9.41097 4.75596C9.08554 4.43053 9.08556 3.90301 9.41097 3.57757Z',
    }),
  )
  const chevronRight = h(
    'svg',
    {
      className: 'sm-postcard-chev',
      viewBox: '0 0 24 24',
      width: 20,
      height: 20,
      fill: 'currentColor',
      'aria-hidden': 'true',
      focusable: 'false',
    },
    h('path', {
      d: 'M8.29 5.29a1 1 0 0 1 1.42 0l6 6a1 1 0 0 1 0 1.42l-6 6a1 1 0 0 1-1.42-1.42L13.59 12 8.29 6.71a1 1 0 0 1 0-1.42Z',
    }),
  )
  const lock = ic(['M5 10h14v11H5z', 'M8 10V7a4 4 0 0 1 8 0v3'])
  const box = (cls, ...children) => h('div', { className: cls }, ...children)
  const photo = (file, alt = '', cls = '') => h('img', { src: M(file), alt, className: cls })
  const btn = (label, href, hierarchy = 'primary', size = 'lg') =>
    h(
      S.Button,
      {
        key: label,
        href,
        hierarchy,
        size,
        iconTrailing: href.startsWith('#') ? undefined : href.startsWith('https') ? arrowRight : chevronRight,
      },
      label,
    )
  const link = (label, href) =>
    h('a', { className: 'jump', href }, label, href.startsWith('https') ? arrowRight : chevronRight)
  const tag = (text) => h('span', { className: 'tag' }, text)
  const title = (heading, body) => box('heading', h('h2', null, heading), body && h('p', null, body))
  const block = (id, cls, ...children) =>
    h('section', { id, className: 'block ' + cls }, box('wrap', ...children))
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  function Header() {
    const [open, set] = React.useState(false)
    const toggle = React.useRef()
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
          photo('logos/siteminder-logo-brand.svg', 'SiteMinder'),
          h('span', null, 'Partners'),
        ),
        h(
          'nav',
          { 'aria-label': 'Partner pages', id: 'navigation', className: open ? 'expanded' : '' },
          nav.map(([name, href], i) =>
            h('a', { key: name, href, 'aria-current': current === i ? 'page' : undefined }, name),
          ),
        ),
        box(
          'sn-actions tools',
          h('a', { className: 'sn-start', href: hub }, 'Partner Hub', arrowRight),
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
      [20, 23],
      [78, 17],
      [88, 72],
      [39, 88],
      [11, 58],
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
                h('line', { x1: 50, y1: 50, x2: x, y2: y, pathLength: 1 }),
                h('circle', { cx: x, cy: y, r: 6 }),
              ),
            ),
          ),
          photo('logos/siteminder-logomark-brand.svg'),
        )
    const caption = isWays
      ? box(
          'routeRoll',
          ...routes.map(([name, icon], i) =>
            h('span', { key: name, style: { '--i': i } }, box('tileIcon', UI(icon, 26)), name),
          ),
        )
      : box('networkLabel', box('tileIcon', KI('users-01', 26)), 'Partner network')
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
    ['Reach', 'globe', 'Connect with hotels looking for technology and services like yours.'],
    ['Strength', 'users-01', 'Get practical guidance and training to support your customers.'],
    ['Visibility', 'Megaphone', 'Meet hoteliers and share your expertise at industry events.'],
    ['Insight', 'show_chart', 'Use traveller research to help hotels plan their next move.'],
  ]
  const topicURL = (name) => resources + '?topic=' + name + '#library'
  const routeURL = (url, name) =>
    url + '?route=' + encodeURIComponent(name) + (url === apply ? '#enquiry' : '#routes')
  const hubBand = () =>
    block(
      'hub',
      'hub',
      box(
        'band',
        box(
          'hubCopy',
          h('h2', null, 'Already a partner?'),
          h('p', null, 'Sign in to Partner Hub for training, tools and partner-only resources.'),
        ),
        btn('Go to Partner Hub', hub, 'white'),
      ),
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
  function Home() {
    return h(
      React.Fragment,
      null,
      h(S.PageHero, {
        eyebrow: 'SiteMinder Partners',
        title: 'Grow with confidence',
        className: 'opening',
        media: heroArt(),
        text: 'Big ideas go further with the right partners. Work with SiteMinder to reach more hotels and help hoteliers get more from their technology.',
        actions: [btn('Explore ways to partner', ways)],
        trust: link('Partner resources and events', resources),
      }),
      h(S.IconCards, {
        variant: 'plain',
        cols: 4,
        className: 'pillars',
        title: 'A partnership built to help you go further',
        items: topics.map(([name, icon, text]) => ({
          icon: KI(icon, 28),
          title: name,
          text,
          href: topicURL(name),
        })),
      }),
      block(
        'paths',
        'spectrum',
        title('Choose your path to growth'),
        box(
          'routeGrid',
          routes.map(([name, icon, text]) =>
            h(
              'a',
              { className: 'path', key: name, href: routeURL(ways, name) },
              UI(icon, 32),
              h('h3', null, name),
              h('p', null, text),
              box('jump', 'Explore ' + name, chevronRight),
            ),
          ),
        ),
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
        link('Explore the latest', resources + '#library'),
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
      title('Compare partner routes'),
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
              UI(symbol, 26),
              box('option', h('strong', null, route), h('span', null, summary)),
              chevronRight,
            ),
          ),
        ),
        h(
          'div',
          { id: 'details', 'aria-live': 'polite' },
          tag(name),
          h('h3', null, heading),
          h('p', null, text),
          box('actions', link(label, url), btn('Start a partnership enquiry', routeURL(apply, name))),
        ),
      ),
    )
  }
  function Ways() {
    return h(
      React.Fragment,
      null,
      h(S.PageHero, {
        eyebrow: 'Ways to partner',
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
      hubBand(),
    )
  }
  const catalog = [
    {
      name: 'Changing Traveller Report 2027',
      type: 'Report & toolkit',
      topic: 'Insight',
      image: 'hero-owner-pool.webp',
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
      photo(item.image),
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
              box('actions', ...item.links.map((pair) => link(...pair))),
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
        { className: 'filters', role: 'group', 'aria-label': 'Browse a topic' },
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
  function Resources() {
    return h(
      React.Fragment,
      null,
      h(S.PageHero, {
        layout: 'centered',
        title: 'Resources and events',
        text: 'Find practical guidance, fresh insights and opportunities to meet the people shaping hotel technology.',
        actions: [btn('Browse a topic', '#library')],
      }),
      h(Event),
      h(Library),
      hubBand(),
    )
  }
  const partnerOptions = [...routes.map(([name]) => name), 'Not sure yet']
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
      // FormCard starts its native select empty, even for a route-specific link.
      const field = panel.current.querySelector('select[name="route"]')
      if (partnerOptions.includes(selected)) field.value = selected
      if (restarting.current) {
        restarting.current = false
        field.focus()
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
            link('Return to Ways to partner', ways),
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
            variant: 'partners',
            title: 'Tell us about your business',
            text: 'Prototype only. Use sample details to preview the confirmation.',
            fields: [
              {
                name: 'route',
                label: 'Partner route',
                type: 'select',
                required: true,
                options: partnerOptions,
              },
              {
                name: 'organisation',
                label: 'Organisation name',
                required: true,
                half: true,
                autoComplete: 'organization',
              },
              {
                name: 'market',
                label: 'Country or market',
                required: true,
                half: true,
                autoComplete: 'country-name',
              },
              { name: 'contact', label: 'Contact name', required: true, half: true, autoComplete: 'name' },
              {
                name: 'email',
                label: 'Work email',
                type: 'email',
                required: true,
                half: true,
                autoComplete: 'email',
              },
              { name: 'website', label: 'Website (optional)', autoComplete: 'url' },
              {
                name: 'message',
                label: 'What would you like to explore with SiteMinder?',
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
        lockup: h(S.PartnerBadge, null, 'SiteMinder Partners'),
        title: 'Let’s explore what we could do together',
        text: 'Tell us how you’d like to work with SiteMinder. If you’re still deciding which route fits your business, choose “Not sure yet”.',
        trust: box(
          'directPaths',
          box(
            'directPath',
            h('p', null, 'Ready to connect your technology?'),
            link('Apply for an integration', application),
          ),
          box('directPath', h('p', null, 'Already a partner?'), link('Go to Partner Hub', hub)),
        ),
        media: h(Enquiry),
      }),
      block(
        'compare',
        'compare',
        title('Still exploring?'),
        box('actions', link('Compare partner routes', ways), link('Explore resources and events', resources)),
      ),
    )
  }
  function App() {
    React.useEffect(() => {
      const anchor = document.getElementById(location.hash.slice(1))
      if (anchor) document.fonts.ready.then(() => requestAnimationFrame(() => anchor.scrollIntoView()))
    }, [])
    return h(
      S.Page,
      { brand: 'product', partner: true, nav: false, className: 'partners' },
      h(Header),
      h([Home, Ways, Resources, Apply][current]),
    )
  }
  ReactDOM.createRoot(document.getElementById('root')).render(h(App))
})()
