// Text shared by every page: the header, footer, docs sidebar, and the components that appear on
// many pages. Each page's own text is in the page itself (src/pages/<lang>/…).
//
// Every other language has a file like this one (de.ts, ja.ts, …) with the same keys. Anything
// a translation leaves out falls back to this English text; `npm run i18n:check` lists gaps.
//
// Mock app UI (appMock, inspector, miniMonitor) should use the app's own wording in each language,
// from App/Localizable.xcstrings in the app repo, so the drawings match what people will see.

const en = {
  // Shown in the language menu, and as the link text in the "available in your language" bar.
  languageMenuLabel: 'Language',
  // Title of the link to the page's Markdown copy (for AI tools).
  markdownVersion: 'Markdown version',
  languageBanner: { text: 'This page is also available in English.', link: 'Read it in English', dismiss: 'Dismiss' },

  site: {
    tagline: 'Slow down one app, not your whole Mac.',
    // For the home page's share card, without the full stop.
    shareCardTitle: 'Slow down one app, not your whole Mac',
    description:
      'Lagsmith slows down and breaks the network for one app at a time on your Mac, including apps in the iOS Simulator, while everything else stays at full speed.',
    minMacOS: 'macOS 13 Ventura or later',
    betaPromise: 'When paid plans start, everyone who used Lagsmith during the beta keeps Pro for free.',
    betaSupporters: 'If you used Lagsmith during the free beta, Pro is yours for free on that Mac. Update to the latest version and everything stays unlocked, with no licence key.',
    launchReason: 'Launch price for early supporters.',
  },

  // Who processes payments (merchant of record), for the legal pages and /buy.
  reseller: {
    stripe: {
      intro: 'Our orders are processed by Stripe through its Managed Payments service. Stripe, through Link, is the merchant of record for all our orders: your purchase is “Sold through Link”, and Link’s terms apply to the payment.',
      handles: 'Stripe calculates and collects any sales tax or VAT, and handles payment questions and refund requests for your order.',
      refundSiteLabel: 'Link support',
    },
    paddle: {
      intro: 'Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders, and Paddle’s buyer terms apply to your purchase.',
      handles: 'Paddle calculates and collects any sales tax or VAT, provides all customer service inquiries and handles returns.',
      refundSiteLabel: 'paddle.net',
    },
  },

  // Structured data for search engines.
  schema: {
    betaOffer: 'Lagsmith beta',
    betaOfferDescription: 'Free during the beta, with everything unlocked',
    freeOffer: 'Free',
    freeOfferDescription: 'Free version, and a 14-day Pro trial that starts with your email',
    proOfferDescription: 'One-time purchase with a year of updates',
    operatingSystem: 'macOS 13 or later',
  },

  nav: {
    skipToContent: 'Skip to content',
    home: 'Home',
    vsNlc: 'vs. NLC',
    aiAgents: 'AI agents',
    docs: 'Docs',
    pricing: 'Pricing',
    download: 'Download',
    mainLabel: 'Main',
    breadcrumbLabel: 'Breadcrumb',
  },

  footer: {
    product: 'Product',
    download: 'Download',
    pricing: 'Pricing',
    changelog: 'Changelog',
    docs: 'Docs',
    useCases: 'Use cases',
    throttleSimulator: 'Throttle the iOS Simulator',
    airplaneMode: 'Airplane Mode in the Simulator',
    throttleMacApp: 'Throttle one Mac app',
    throttleChrome: 'Throttle Chrome',
    throttlePython: 'Throttle a Python script',
    slowNetwork: 'Simulate a slow network',
    mockApi: 'Mock an API endpoint',
    aiAgents: 'AI agents and MCP',
    compare: 'Compare',
    nlcAlternative: 'Network Link Conditioner alternative',
    nlcGuide: 'Network Link Conditioner guide',
    vsCharles: 'Lagsmith vs. Charles Proxy',
    vsProxyman: 'Lagsmith vs. Proxyman',
    charlesAlternatives: 'Charles Proxy alternatives',
    bandwidthSoftware: 'Bandwidth throttling software for Mac',
    help: 'Help',
    support: 'Support',
    lostKey: 'Lost your key?',
    privacy: 'Privacy',
    terms: 'Terms',
    refunds: 'Refund policy',
    legal: (year: number, company: string) =>
      `© ${year} ${company}. Apple, Mac, macOS, Xcode and iOS are trademarks of Apple Inc. Lagsmith is not affiliated with Apple.`,
  },

  docs: {
    // Added to each docs page's title: "Getting started · Docs".
    titleSuffix: 'Docs',
    navLabel: 'Docs',
    overview: 'Overview',
    gettingStarted: 'Getting started',
    conditions: 'Presets and custom conditions',
    failures: 'Failure modes',
    monitoring: 'Request monitoring',
    automation: 'Automation',
    mcp: 'MCP for AI agents',
    faq: 'FAQ',
    troubleshooting: 'Troubleshooting',
    vsNlc: 'Lagsmith vs. Network Link Conditioner',
  },

  // Shown on translated Terms, Privacy and Refunds pages.
  legalTranslationNote: 'This translation is provided for convenience. If it differs from the English version, the English version applies.',
  legalTranslationLink: 'Read the English version',

  ogAlt: {
    home: 'Lagsmith: slow down one app, not your whole Mac',
    page: (title: string) => `Lagsmith: ${title}`,
  },

  downloadButton: 'Download for Mac',
  faqTitle: 'Frequently asked questions',
  copy: 'Copy',
  copied: 'Copied',

  cta: {
    beta: (minMacOS: string) => `Free during the beta, with everything unlocked. No account, no card. ${minMacOS}.`,
    paid: (minMacOS: string) => `Free download. Try Pro free for 14 days with just your email: no account, no card. ${minMacOS}.`,
  },

  priceTag: {
    launchPrice: 'launch price',
    oneTime: 'one-time',
    launch: (reason: string, ends: string, regular: string) => `${reason} Until ${ends}, then ${regular}. One-time purchase with a year of updates.`,
    regular: 'One-time purchase. Includes a year of updates, and your version keeps working forever.',
  },

  // The drawn Lagsmith window. App names, hosts and numbers stay as they are.
  appMock: {
    macApps: 'Mac Apps',
    simulator: 'iOS Simulator',
    off: 'Off',
    status: 'Watching 1 app · 1 throttled',
    watching: 'Watching',
    noFailures: 'No Failures',
    timeouts: 'Time-outs',
    veryBadNetwork: 'Very Bad Network',
    allHosts: 'All Hosts',
    macStatus: '3G: 780 kbps down, 200 ms latency. Every other app runs at full speed.',
    simStatus: 'Very Bad Network for Pantry on this simulator only. Other simulator apps and your Mac run at full speed.',
    connections: 'Connections',
    hosts: 'Hosts',
    search: 'Search hosts, addresses and lookups',
    colHost: 'Host',
    colType: 'Type',
    colReceived: '↓ Received',
    colSent: '↑ Sent',
    colTime: 'Time',
    colStatus: 'Status',
    open: 'Open',
    closed: 'Closed',
    resolved: 'Resolved',
    timedOut: 'Timed out',
    macLabel: 'Illustration of the Lagsmith window: the Mac app Waypoint is set to 3G and being watched, with a list of its connections. Other Mac apps and simulator apps are off.',
    simLabel: 'Illustration of the Lagsmith window: Pantry on the iPhone 17 Pro simulator is set to Very Bad Network with time-outs, and two of its connections have timed out. Other simulator apps are off.',
  },

  miniMonitor: {
    label: 'Illustration: Lagsmith’s mini monitor beside an iOS Simulator running Pantry on Very Bad Network',
    screenTitle: 'Recipes',
    preset: 'Very Bad Network',
    timedOut: 'Timed out',
    // The counts are filled in by the page and change while it's open.
    requests: 'requests',
    failed: 'failed',
    clickToInspect: 'click to inspect',
  },

  inspector: {
    label: 'Illustration: Lagsmith’s request inspector showing a JSON response as a tree, with a photo preview',
    status: 'Watching 1 app · 1 throttled',
    subtitle: 'iOS Simulator · iPhone 17 Pro',
    veryBadNetwork: 'Very Bad Network',
    timeouts: 'Time-outs',
    allHosts: 'All Hosts',
    search: 'Search URLs, headers and bodies',
    requestsLabel: 'Requests',
    colPath: 'Path',
    colMethod: 'Method',
    colStatus: 'Status',
    colTime: 'Time',
    colSize: 'Size',
    notModified: '304 Not Modified',
    timedOut: 'Timed out',
    accepted: '202 Accepted',
    bytes: (n: number) => `${n} bytes`,
    time: '11:46:36 AM',
    request: 'Request',
    response: 'Response',
    body: 'Body',
    headers: 'Headers',
    tree: 'Tree',
    text: 'Text',
    key: 'Key',
    value: 'Value',
    items: (n: number) => `[ ${n} items ]`,
    keys: (n: number) => `{ ${n} keys }`,
    recipeTitle: '"Lemon orzo with peas"',
  },

  nlcTable: {
    nlc: 'Apple’s Network Link Conditioner',
    full: [
      ['What it slows', 'The whole Mac: your browser, Slack, Xcode downloads, your AI agent, everything', 'Only the apps you choose'],
      ['AI coding agents', 'Slowed down along with the app under test, and there’s no command line or API for an agent to turn it on', 'Stay at full speed. Through the built-in MCP server, Claude Code, Cursor or Codex can set the network for one app, run your tests and read the failed requests'],
      ['iOS Simulator', 'Throttles the whole Mac, so every simulator app and everything else too', 'Per simulator app, even per simulator device'],
      ['How you get it', 'Separate "Additional Tools for Xcode" download from Apple’s developer site, installed as a System Settings pane', 'A normal Mac app with a menu bar icon'],
      ['Failures', 'Packet loss and bandwidth/latency only', 'Airplane Mode, refused connections, time-outs, dropped connections, outages that come and go'],
      ['Failing one endpoint', 'No', 'Fail, delay or mock a single API endpoint while the rest works'],
      ['Seeing requests', 'No', 'Every request of a simulator app: URL, headers, bodies, timing, JSON tree, image previews'],
      ['Automation', 'No', 'UI test helper, command line, URL scheme, local HTTP API, MCP server for AI agents'],
    ],
    // ✕ and ✓ are drawn as icons; keep them as they are.
    brief: [
      ['What it slows', 'The whole Mac', 'Only the apps you pick'],
      ['Your AI agent', 'Slowed down too, and can’t control it', 'Full speed, and drives Lagsmith over MCP'],
      ['iOS Simulator', 'Every app at once', 'One app, even on one device'],
      ['Failures', 'Packet loss only', 'Airplane Mode, time-outs, dropped and refused connections'],
      ['Fail or mock one endpoint', '✕', '✓'],
      ['See requests', '✕', '✓'],
      ['UI tests and command line', '✕', '✓'],
    ],
  },

  // The Claude Code session. Only what the person and the agent say is translated; tool calls,
  // commands and their output stay as a real session would show them.
  agentTerminal: {
    replay: '↻ Replay',
    caption: 'Illustrative Claude Code session using Lagsmith’s MCP server. Your agent stays at full speed; only Pantry is on 3G.',
    fullPrompt: 'Run the checkout UI tests on 3G with the payments API returning 503s, and tell me what breaks.',
    fullFirst: 'I’ll find the app in the simulator first.',
    fullAnswer: 'Found it. On 3G the cart and coupon flows are fine, but when payments returns 503:\n\n1. PaymentService retries 3 times with no backoff (0.4 s apart), then gives up silently.\n2. The checkout screen keeps its spinner forever: there’s no error state for a failed\n   payment, so testPlaceOrder times out waiting for "Order confirmed".\n\nWant me to add exponential backoff and an error state with a "Try again" button in\nCheckoutView, then rerun the tests under the same conditions?',
    shortPrompt: 'Test checkout on 3G with the payments API returning 503s.',
    shortAnswer: 'Found it: when payments fails, checkout spins forever because there’s no error state. Want me to add one with a "Try again" button and rerun the tests?',
  },
};

export default en;
export type UI = typeof en;
