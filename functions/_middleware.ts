// Cloudflare Pages Edge Middleware for Krisala Aventis
// Enterprise-Grade Canonical Normalization & 301 Redirect Engine:
// - Single-Hop Apex Canonical (Strip 'www.' → 'krisalaventis.in')
// - Single-Hop HTTPS Enforcement (http: → https:)
// - Single-Hop Path Lowercasing (/Pricing, /Floor-Plans → /pricing, /floor-plans)
// - Single-Hop .html Extension Stripping (/pricing.html → /pricing)
// - Single-Hop Trailing Slash Normalization (/pricing/ → /pricing, root '/' preserved)
// - Duplicate Route Collapse (/index, /home → /)
// - 5,400+ Pruned Doorway Page Wildcard (/market/*) → Core Authority Pillars
// - Full preservation of query parameters (e.g. UTM tags)

// Legacy exact-match redirects
const REDIRECT_MAP: Record<string, string> = {
  '/krisala-aventis-tathawade-brochure-download': '/#contact',
  '/krisala-aventis-tathawade-price-list': '/pricing',
  '/krisala-aventis-tathawade-flats-near-hinjewadi': '/near',
  '/krisala-aventis-tathawade-construction-status': '/feature',
  '/krisala-aventis-tathawade-2-bhk-flats': '/floor-plans',
  '/krisala-aventis-tathawade-3-bhk-luxury-apartments': '/floor-plans',
  '/krisala-aventis-tathawade-market-growth-calculator': '/market',
  '/krisala-aventis-tathawade-investment-roi': '/invest',
  '/krisala-aventis-tathawade-connectivity-it-hubs': '/location',
  '/krisala-aventis-tathawade-educational-hubs': '/location',
  '/krisala-aventis-tathawade-amenities-lifestyle': '/amenities',
  '/krisala-aventis-tathawade-public-transport': '/location',
  '/krisala-aventis-tathawade-developer-legacy': '/#legacy',
  '/krisala-aventis-tathawade-real-estate-glossary': '/guide',
  '/krisala-aventis-tathawade-competitor-comparison': '/compare',
  '/krisala-aventis-tathawade-vastu-compliance': '/feature',
  '/krisala-aventis-tathawade-home-loan-emi-calculator': '/pricing',
  '/krisala-aventis-tathawade-privacy-policy': '/privacy-policy',
  '/krisala-aventis-tathawade-terms-conditions': '/terms-and-conditions',
  '/krisala-aventis-tathawade-disclaimer': '/disclaimer',
  '/sitemap': '/sitemap.xml',
  '/sitemap.html': '/sitemap.xml',
  '/nri-investor-hub': '/invest',
  '/krisala-aventis-tathawade-site-visit-book': '/#contact',
  '/krisala-aventis-tathawade-aluform-technology': '/feature',
  '/how-to-buy-flat-in-west-pune-guide-2026': '/guide',
  '/krisala-aventis-tathawade-local-pune-review-hindi-marathi': '/market',
  '/tathawade-real-estate-investment-guide': '/guide',
  '/wakad-vs-tathawade-property-analysis': '/tathawade-vs-wakad',
  '/tathawade-vs-baner-property-2026': '/compare',
  '/krisala-aventis-premium-living-review': '/#overview',
  '/pcmc-luxury-apartments-tathawade-2026': '/market',
  '/krisala-aventis-vs-godrej-tathawade': '/compare',
  '/krisala-aventis-vs-kolte-patil-tathawade': '/compare',
  '/best-3-bhk-under-1-5-crore-pune-2026': '/pricing',
  '/residential-flats-near-hinjewadi-phase-3': '/near',
  '/syndication-feed.xml': '/feed.xml',
  '/krisala-riverside-wakad': '/blog/krisala-riverside-wakad',
  '/krisala-riverside': '/blog/krisala-riverside-wakad',
  '/riverside-wakad': '/blog/krisala-riverside-wakad',
  '/krisala-wakad': '/blog/krisala-riverside-wakad'
};

// Keyword-to-pillar mapping for /market/* wildcard redirects (runs at edge, zero static files)
const MARKET_KEYWORD_MAP: Array<[string, string]> = [
  ['floor-plan',    '/floor-plans'],
  ['floorplan',     '/floor-plans'],
  ['2-bhk',         '/floor-plans'],
  ['2-25-bhk',      '/floor-plans'],
  ['3-bhk',         '/floor-plans'],
  ['3-25-bhk',      '/floor-plans'],
  ['brochure',      '/floor-plans'],
  ['layout',        '/floor-plans'],
  ['flat',          '/floor-plans'],
  ['apartment',     '/floor-plans'],
  ['luxury',        '/floor-plans'],
  ['cost-sheet',    '/pricing'],
  ['price',         '/pricing'],
  ['cost',          '/pricing'],
  ['payment',       '/pricing'],
  ['emi',           '/pricing'],
  ['connectivity',  '/location'],
  ['location',      '/location'],
  ['hinjewadi',     '/location'],
  ['wakad',         '/location'],
  ['tathawade',     '/location'],
  ['near',          '/location'],
  ['transit',       '/location'],
  ['amenities',     '/amenities'],
  ['amenity',       '/amenities'],
  ['pool',          '/amenities'],
  ['gym',           '/amenities'],
  ['possession',    '/maharera'],
  ['rera',          '/maharera'],
  ['construction',  '/maharera'],
  ['investment',    '/invest'],
  ['roi',           '/invest'],
  ['nri',           '/invest'],
  ['return',        '/invest'],
  ['compare',       '/compare'],
  ['comparison',    '/compare'],
  ['vs-',           '/compare'],
  ['guide',         '/guide'],
  ['how-to',        '/guide'],
  ['market',        '/market'],
  ['trend',         '/market'],
  ['appreciation',  '/market'],
  ['krisala',       '/'],
  ['review',        '/'],
  ['project',       '/'],
  ['builder',       '/'],
];

function marketRedirectTarget(slug: string): string {
  for (const [keyword, target] of MARKET_KEYWORD_MAP) {
    if (slug.includes(keyword)) return target;
  }
  return '/';
}

export async function onRequest(context: any) {
  const url = new URL(context.request.url);

  // Fast-path bypass for static assets and service worker
  if (
    url.pathname.startsWith('/assets/') ||
    url.pathname.startsWith('/_next/') ||
    url.pathname.startsWith('/.well-known/') ||
    url.pathname === '/sw.js' ||
    url.pathname === '/manifest.json' ||
    url.pathname === '/favicon.ico' ||
    url.pathname === '/favicon.png' ||
    url.pathname.endsWith('.webp') ||
    url.pathname.endsWith('.png') ||
    url.pathname.endsWith('.jpg') ||
    url.pathname.endsWith('.svg') ||
    url.pathname.endsWith('.css') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.xml') ||
    url.pathname.endsWith('.txt') ||
    url.pathname.endsWith('.json')
  ) {
    return context.next();
  }

  const isWww = url.hostname.startsWith('www.');
  const isHttp = url.protocol === 'http:';

  // Path normalization:
  let normalizedPath = url.pathname;

  // 1. Lowercase pathname (keep search params untouched)
  if (!normalizedPath.startsWith('/api/')) {
    normalizedPath = normalizedPath.toLowerCase();
  }

  // 2. Strip .html extension
  if (normalizedPath.endsWith('.html')) {
    normalizedPath = normalizedPath.slice(0, -5);
  }

  // 3. Strip trailing slashes on subpages (keep root '/')
  normalizedPath = normalizedPath.replace(/\/+$/, '') || '/';

  // 4. Collapse index/home variants
  if (normalizedPath === '/index' || normalizedPath === '/home') {
    normalizedPath = '/';
  }

  // 5. Match exact-match redirect map
  if (REDIRECT_MAP[normalizedPath]) {
    normalizedPath = REDIRECT_MAP[normalizedPath];
  } else if (normalizedPath.startsWith('/market/') && normalizedPath.length > 8) {
    // 6. Prune doorway /market/* slugs
    const slug = normalizedPath.slice(8);
    normalizedPath = marketRedirectTarget(slug);
  }

  // Detect whether canonical redirection is needed
  const isCanonicalHost = url.hostname === 'krisalaventis.in';
  const isCanonicalProto = url.protocol === 'https:';
  const isCanonicalPath = url.pathname === normalizedPath;

  if (!isCanonicalHost || !isCanonicalProto || !isCanonicalPath) {
    const targetUrl = `https://krisalaventis.in${normalizedPath}${url.search}`;
    return Response.redirect(targetUrl, 301);
  }

  return context.next();
}
