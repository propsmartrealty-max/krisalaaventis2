import { Metadata } from "next";
import Link from "next/link";

const PAGE_URL = "https://krisalaventis.in/krisala-pune-projects";

export const metadata: Metadata = {
  title:
    "Krisala Developers Pune Projects & West Pune Real Estate Guide 2026 | Aventis, 41 Luxovert, 41 Cosmo NXT",
  description:
    "Complete Google Helpful Content guide to Krisala Developers Pune projects — Krisala Aventis (P52100080336), 41 Luxovert (P52100055641), 41 Cosmo NXT, and Krisala Riverside Wakad across 43 Pune & PCMC micro-markets.",
  alternates: {
    canonical: PAGE_URL,
  },
  keywords: [
    "Krisala Pune projects",
    "Krisala Aventis Tathawade",
    "Krisala 41 Luxovert",
    "Krisala 41 Cosmo NXT",
    "Krisala Riverside Wakad",
    "West Pune real estate 2026",
    "PCMC luxury flats",
    "flats near Hinjawadi IT Park",
    "Tathawade Wakad Punawale Ravet Baner Balewadi",
    "MahaRERA verified projects Pune",
  ],
  openGraph: {
    type: "article",
    title:
      "Krisala Developers Pune Projects & West Pune Real Estate Guide 2026",
    description:
      "Compare Krisala Aventis, 41 Luxovert, 41 Cosmo NXT & Riverside Wakad across 43 Pune & PCMC micro-markets with verified MahaRERA IDs, carpet areas & ROI.",
    url: PAGE_URL,
    images: ["https://krisalaventis.in/assets/images/hero.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Krisala Pune Projects & 43-Micro-Market Real Estate Guide 2026",
    description:
      "Verified MahaRERA, carpet areas, pricing & connectivity across Tathawade, Wakad, Hinjawadi, Punawale, Ravet, Baner & PCMC.",
    images: ["https://krisalaventis.in/assets/images/hero.webp"],
  },
};

const CORRIDORS = [
  {
    name: "1. Tathawade, Jeevan Nagar & Wakad Expressway Core",
    summary:
      "Primary high-velocity residential belt anchoring Krisala Aventis, 41 Luxovert, 41 Cosmo NXT, and Krisala Riverside Wakad with direct Mumbai–Pune Highway and BRTS access.",
    priceBand: "₹6,900 – ₹15,800 / sq.ft",
    markets: [
      { name: "Tathawade", note: "Flagship hub for Krisala Aventis & 41 Luxovert; 20–25% larger carpet per rupee than Wakad" },
      { name: "Jeevan Nagar", note: "Established residential pocket hosting Krisala 41 Cosmo NXT near JSPM & D.Y. Patil" },
      { name: "Wakad", note: "Prime West Pune pin 411057; home to Krisala Riverside & mature social infrastructure" },
      { name: "Wakad Chowk", note: "Central junction linking Hinjawadi Phase 1, Kaspate Wasti & Phoenix Mall" },
      { name: "Bhumkar Chowk", note: "Key highway interchange connecting Tathawade & Wakad to Hinjawadi IT Park" },
      { name: "Dange Chowk", note: "High-demand retail & transit node bridging Thergaon, Tathawade & Chinchwad" },
      { name: "Mumbai Pune Highway", note: "Zero-latency expressway frontage for Mumbai & Pune-CBD commuters" },
      { name: "Aundh Ravet BRTS Road", note: "Dedicated rapid transit spine connecting Aundh, Wakad, Tathawade & Ravet" },
    ],
  },
  {
    name: "2. Hinjewadi IT Park & North Tech Corridor",
    summary:
      "Employment engine for 400,000+ IT professionals driving 95%+ rental occupancy and consistent 2.25 & 3.25 BHK leasing demand.",
    priceBand: "₹6,500 – ₹9,200 / sq.ft",
    markets: [
      { name: "Hinjawadi", note: "Rajiv Gandhi Infotech Park core; 7–15 mins from Krisala Tathawade projects" },
      { name: "Hinjawadi Phase 1", note: "Nearest tech campus (7–10 mins from Shakai Circle via Wakad bypass)" },
      { name: "Hinjawadi Phase 2", note: "Major campus zone (Wipro, Infosys, Tech Mahindra); 12–15 mins commute" },
      { name: "Hinjawadi Phase 3", note: "Metro Line 3 terminus & SEZ corridor; 15–18 mins drive" },
      { name: "North Hinjawadi", note: "Emerging township belt with larger integrated master plans" },
      { name: "Marunji", note: "Direct back-road access to Hinjawadi Phase 1 & 2" },
      { name: "Maan", note: "Expanding IT-adjacent residential zone near Phase 3" },
      { name: "Jambe", note: "High-appreciation micro-market bordering Marunji and Punawale" },
      { name: "Darumbre", note: "Green hillside corridor hosting Krisala–Hiranandani township developments" },
    ],
  },
  {
    name: "3. PCMC Expressway & BRTS Growth Belt",
    summary:
      "Pimpri-Chinchwad Municipal Corporation corridors offering planned wide roads, lower municipal taxes, and strong family-housing appreciation.",
    priceBand: "₹6,200 – ₹9,400 / sq.ft",
    markets: [
      { name: "Punawale", note: "High-growth expressway suburb hosting Krisala 41 Zillenia & 41 Estera" },
      { name: "Ravet", note: "Expressway gateway hosting Krisala 41 Evok near Mukai Chowk" },
      { name: "Kiwale", note: "First Pune exit off Mumbai–Pune Expressway; rapid weekend & intercity transit" },
      { name: "Mamurdi", note: "Low-density residential belt adjacent to MCA Stadium & Expressway" },
      { name: "Mukai Chowk", note: "Major PCMC transit interchange linking Ravet, Kiwale & Wakad" },
      { name: "Akurdi", note: "Established PCMC civic, rail & educational hub" },
      { name: "Nigdi", note: "Green, well-planned PCMC sector along Old Mumbai–Pune Highway" },
      { name: "Pimpri", note: "PCMC administrative & Metro Line 1 commercial core" },
      { name: "Chinchwad", note: "Major industrial, retail & suburban railway hub" },
      { name: "Thergaon", note: "Residential enclave between Dange Chowk, Kalewadi & Wakad" },
      { name: "Pimple Saudagar", note: "Premium PCMC family neighborhood along Nashik Phata–Wakad corridor" },
      { name: "Pimple Nilakh", note: "Strategic bridge between Aundh, Baner & Pimple Saudagar" },
      { name: "Rahatani", note: "Quiet, school-centric residential pocket adjacent to Kalewadi Phata" },
      { name: "Kalewadi", note: "Central PCMC connector linking Pimpri to Wakad & Tathawade" },
      { name: "Vishal Nagar", note: "Upscale Pimple Nilakh–Wakad border neighborhood" },
      { name: "PCMC", note: "India's fastest-growing smart municipal corporation with Metro & BRTS" },
    ],
  },
  {
    name: "4. West & Central Pune Lifestyle Belt",
    summary:
      "Established luxury and heritage neighborhoods benchmarked by buyers upgrading into West Pune's newer Aluform high-rise campuses.",
    priceBand: "₹9,500 – ₹16,500 / sq.ft",
    markets: [
      { name: "Balewadi", note: "Balewadi High Street dining & sports hub; 12 mins from Tathawade" },
      { name: "Baner", note: "Prime commercial & luxury residential spine along NH-48" },
      { name: "Mahalunge", note: "Mula Riverfront Smart City corridor bordering Baner & Hinjawadi" },
      { name: "Sus", note: "Scenic hillside residential belt connecting Pashan to Hinjawadi" },
      { name: "Pashan", note: "Institutional & green residential hub near NCL & Sus Road" },
      { name: "Bavdhan", note: "Chandni Chowk flyover gateway connecting West & South Pune" },
      { name: "Aundh", note: "Heritage upscale neighborhood 15 mins from Wakad & Pimple Nilakh" },
      { name: "Kothrud", note: "Classic West Pune cultural hub connected via Chandni Chowk & Metro" },
      { name: "West Pune", note: "Combined IT, educational & expressway growth engine of Pune" },
      { name: "Pune West", note: "Highest-absorbing residential real estate zone in Maharashtra" },
    ],
  },
];

const LANDMARKS = [
  { name: "Rajiv Gandhi Infotech Park (Hinjawadi)", distance: "7–15 Mins", impact: "Sustains 95%+ IT tenant occupancy and 4.5%–5.2% gross rental yield" },
  { name: "Phoenix Mall of the Millennium, Wakad", distance: "5–8 Mins", impact: "Premier luxury retail, multiplex & F&B anchor for Tathawade & Wakad" },
  { name: "Grand Highstreet Mall, Hinjawadi", distance: "10–12 Mins", impact: "Daily lifestyle, dining & entertainment destination for IT families" },
  { name: "D.Y. Patil University & Medical Hub", distance: "4–6 Mins", impact: "Major educational & healthcare anchor driving family end-user demand" },
  { name: "JSPM Tathawade Campus", distance: "3–5 Mins", impact: "Walkable/short-drive academic corridor near Jeevan Nagar & Shakai Circle" },
  { name: "Mumbai–Pune Expressway", distance: "2–5 Mins", impact: "Seamless intercity access to Navi Mumbai, BKC & Pune Airport ring roads" },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${PAGE_URL}#article`,
      headline:
        "Krisala Developers Pune Projects & West Pune Real Estate Guide 2026",
      description:
        "People-first buyer and investor guide comparing Krisala Aventis, Krisala 41 Luxovert, Krisala 41 Cosmo NXT, and Krisala Riverside Wakad across 43 Pune & PCMC micro-markets.",
      url: PAGE_URL,
      mainEntityOfPage: PAGE_URL,
      datePublished: "2026-12-27T09:00:00+05:30",
      dateModified: "2026-12-27T23:18:00+05:30",
      image: "https://krisalaventis.in/assets/images/hero.webp",
      author: {
        "@type": "Organization",
        name: "Krisala Legacy Research Desk",
        url: "https://krisalaventis.in",
      },
      publisher: {
        "@type": "Organization",
        name: "Krisala Legacy",
        logo: {
          "@type": "ImageObject",
          url: "https://krisalaventis.in/assets/images/logo.jpg",
        },
      },
    },
    {
      "@type": "ItemList",
      "@id": `${PAGE_URL}#projects`,
      name: "Krisala Developers Flagship Projects in Pune",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Krisala Aventis Tathawade (MahaRERA P52100080336)",
          url: "https://krisalaventis.in",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Krisala 41 Luxovert Tathawade (MahaRERA P52100055641)",
          url: "https://krisalaventis.in/krisala-pune-projects#luxovert",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Krisala 41 Cosmo NXT Tathawade (MahaRERA P52100045292 / P52100047695)",
          url: "https://krisalaventis.in/krisala-pune-projects#cosmo-nxt",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Krisala Riverside Wakad",
          url: "https://krisalaventis.in/blog/krisala-riverside-wakad",
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://krisalaventis.in" },
        { "@type": "ListItem", position: 2, name: "Krisala Pune Projects", item: PAGE_URL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What are the top Krisala Developers projects in Tathawade and Wakad?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Krisala Developers' flagship residential portfolio in the Tathawade–Wakad belt includes Krisala Aventis (2.25 & 3.25 BHK Smart Study homes, MahaRERA P52100080336), Krisala 41 Luxovert (2, 3, 4 & 5 BHK luxury residences, MahaRERA P52100055641), Krisala 41 Cosmo NXT in Jeevan Nagar (2 & 2.5/2.75 BHK Neo-Cosmo homes, MahaRERA P52100045292 / P52100047695), and Krisala Riverside in Prime Wakad.",
          },
        },
        {
          "@type": "Question",
          name: "What is the difference between Krisala Aventis, 41 Luxovert, and 41 Cosmo NXT?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Krisala Aventis focuses on 2.25 BHK (839 sq.ft) and 3.25 BHK (1,116 sq.ft) Smart Study homes beside Shakai Circle on the Mumbai-Pune Highway. 41 Luxovert adds larger 4 BHK (1,326–1,569 sq.ft) and 5 BHK layouts with 3-level amenities. 41 Cosmo NXT in Jeevan Nagar offers compact, value-engineered 2 BHK (595–666 sq.ft) and 2.5/2.75 BHK (738–930 sq.ft) residences.",
          },
        },
        {
          "@type": "Question",
          name: "Which West Pune micro-markets offer the best ROI near Hinjawadi IT Park?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Tathawade, Jeevan Nagar, Wakad, Punawale, and Ravet consistently deliver 4.5%–5.2% gross rental yields and strong capital appreciation due to 7–15 minute commutes to Rajiv Gandhi Infotech Park (Hinjawadi Phases 1, 2 & 3), Phoenix Mall of the Millennium, and the Mumbai–Pune Expressway.",
          },
        },
      ],
    },
  ],
};

export default function KrisalaPuneProjectsPage() {
  return (
    <main suppressHydrationWarning className="editorial-pillar-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <nav className="pill-navbar" id="mainNav" role="navigation">
        <div className="nav-container">
          <Link href="/" className="logo" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <img src="/assets/images/logo.jpg" alt="Krisala Logo" width={82} height={32} style={{ height: "32px", width: "auto", mixBlendMode: "screen" }} />
            <span style={{ fontWeight: 300, letterSpacing: "2px", fontSize: "1.1rem", color: "#fff" }}>KRISALA PUNE</span>
          </Link>
          <div className="nav-links" id="navLinks">
            <Link href="/">Aventis Home</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/floor-plans">Floor Plans</Link>
            <Link href="/tathawade-vs-wakad">Tathawade vs Wakad</Link>
            <Link href="/blog/krisala-riverside-wakad">Riverside Wakad</Link>
            <Link href="/krisala-pune-projects" style={{ color: "var(--clr-gold)", fontWeight: 600 }}>All Pune Projects</Link>
            <Link href="/#contact" className="cta-pill magnetic">VIP Site Visit</Link>
          </div>
        </div>
      </nav>

      <header className="section hero-pillar" style={{ paddingTop: "140px", paddingBottom: "56px", background: "radial-gradient(circle at 50% 10%, rgba(202, 163, 80, 0.14), var(--clr-obsidian) 72%)" }}>
        <div className="container" style={{ maxWidth: "1100px" }}>
          <div className="section-tag">Google Helpful Content • Verified Pune Real Estate Architecture</div>
          <h1 style={{ fontSize: "clamp(2.1rem, 4.6vw, 3.5rem)", marginBottom: "18px", lineHeight: 1.14 }}>
            Krisala Developers Pune &amp; <span className="gold shimmer-text">43-Micro-Market Real Estate Master Guide (2026)</span>
          </h1>
          <p className="lead-text" style={{ maxWidth: "900px", color: "var(--clr-silk)", fontSize: "1.06rem", lineHeight: 1.75 }}>
            An objective, MahaRERA-verified buyer and investor handbook covering <strong>Krisala Aventis Tathawade</strong>, <strong>Krisala 41 Luxovert</strong>, <strong>Krisala 41 Cosmo NXT</strong>, and <strong>Krisala Riverside Wakad</strong> — mapped across all 43 residential and IT-corridor micro-markets of West Pune and PCMC.
          </p>
        </div>
      </header>

      {/* Section 1: Flagship Krisala Projects Matrix */}
      <section className="section" style={{ paddingTop: "24px" }}>
        <div className="container" style={{ maxWidth: "1100px" }}>
          <div className="section-header">
            <h2>1. Flagship <span className="gold shimmer-text">Krisala Pune Projects</span> Comparison</h2>
            <p>Verified configurations, RERA carpet areas, indicative budgets, and MahaRERA registration numbers to help you pick the right home.</p>
          </div>

          <div className="table-responsive glass-glow" style={{ padding: "24px", background: "var(--clr-onyx)", borderRadius: "16px" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid var(--clr-gold)", color: "var(--clr-gold)" }}>
                  <th style={{ padding: "14px" }}>Project &amp; Micro-Market</th>
                  <th style={{ padding: "14px" }}>Configurations &amp; Carpet</th>
                  <th style={{ padding: "14px" }}>Indicative Price*</th>
                  <th style={{ padding: "14px" }}>MahaRERA ID</th>
                  <th style={{ padding: "14px" }}>Best Fit</th>
                </tr>
              </thead>
              <tbody style={{ color: "var(--clr-silk)", fontSize: "0.93rem" }}>
                <tr id="aventis" style={{ borderBottom: "1px solid var(--clr-glass-border)" }}>
                  <td style={{ padding: "14px", fontWeight: 700 }}><Link href="/" style={{ color: "var(--clr-gold)", textDecoration: "underline" }}>Krisala Aventis</Link><br /><span style={{ fontSize: "0.8rem", color: "var(--clr-silver)" }}>Beside Shakai Circle, Tathawade</span></td>
                  <td style={{ padding: "14px" }}>2.25 BHK (839 sq.ft) &amp; 3.25 BHK (1,116 sq.ft) Smart Study</td>
                  <td style={{ padding: "14px", color: "var(--clr-gold)", fontWeight: 700 }}>₹85L* – ₹1.15 Cr*+</td>
                  <td style={{ padding: "14px" }}>P52100080336</td>
                  <td style={{ padding: "14px", color: "var(--clr-silver)" }}>Hybrid-work IT families &amp; high-yield investors</td>
                </tr>
                <tr id="luxovert" style={{ borderBottom: "1px solid var(--clr-glass-border)" }}>
                  <td style={{ padding: "14px", fontWeight: 700 }}>Krisala 41 Luxovert<br /><span style={{ fontSize: "0.8rem", color: "var(--clr-silver)" }}>Tathawade Luxury Belt</span></td>
                  <td style={{ padding: "14px" }}>2, 3, 4 &amp; 5 BHK (~765–1,785 sq.ft)</td>
                  <td style={{ padding: "14px", color: "var(--clr-gold)", fontWeight: 700 }}>₹80L* – ₹2.15 Cr*+</td>
                  <td style={{ padding: "14px" }}>P52100055641</td>
                  <td style={{ padding: "14px", color: "var(--clr-silver)" }}>Large 4 &amp; 5 BHK luxury upgraders, 3-level amenities</td>
                </tr>
                <tr id="cosmo-nxt" style={{ borderBottom: "1px solid var(--clr-glass-border)" }}>
                  <td style={{ padding: "14px", fontWeight: 700 }}>Krisala 41 Cosmo NXT<br /><span style={{ fontSize: "0.8rem", color: "var(--clr-silver)" }}>Jeevan Nagar, Tathawade</span></td>
                  <td style={{ padding: "14px" }}>2 BHK (~595–666 sq.ft) &amp; 2.5/2.75 BHK (~738–930 sq.ft)</td>
                  <td style={{ padding: "14px", color: "var(--clr-gold)", fontWeight: 700 }}>₹69L* – ₹1.01 Cr*</td>
                  <td style={{ padding: "14px" }}>P52100045292 / P52100047695</td>
                  <td style={{ padding: "14px", color: "var(--clr-silver)" }}>First-time buyers &amp; compact +0.25 space seekers</td>
                </tr>
                <tr>
                  <td style={{ padding: "14px", fontWeight: 700 }}><Link href="/blog/krisala-riverside-wakad" style={{ color: "var(--clr-gold)", textDecoration: "underline" }}>Krisala Riverside</Link><br /><span style={{ fontSize: "0.8rem", color: "var(--clr-silver)" }}>Kaspate Wasti / BRTS, Wakad</span></td>
                  <td style={{ padding: "14px" }}>2 BHK (~750–800), 3 BHK (~1,100–1,200) &amp; 4 BHK Jodi</td>
                  <td style={{ padding: "14px", color: "var(--clr-gold)", fontWeight: 700 }}>₹99L* – ₹1.90 Cr*</td>
                  <td style={{ padding: "14px" }}>Pre-Launch (Verify on Portal)</td>
                  <td style={{ padding: "14px", color: "var(--clr-silver)" }}>Prime Wakad 411057 &amp; Hafeez Contractor design</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 2: 43 Micro-Markets Corridor Intelligence */}
      <section className="section" style={{ background: "rgba(255,255,255,0.02)", borderTop: "1px solid var(--clr-glass-border)" }}>
        <div className="container" style={{ maxWidth: "1100px" }}>
          <div className="section-header">
            <h2>2. Complete <span className="gold shimmer-text">43-Micro-Market West Pune &amp; PCMC</span> Intelligence</h2>
            <p>How every neighborhood across West Pune and Pimpri-Chinchwad compares on commute, livability, and property appreciation.</p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            {CORRIDORS.map((corridor) => (
              <article key={corridor.name} className="glass-glow" style={{ padding: "28px", borderRadius: "18px", background: "var(--clr-onyx)" }}>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                  <h3 style={{ color: "var(--clr-gold)", fontSize: "1.3rem", margin: 0 }}>{corridor.name}</h3>
                  <span style={{ fontSize: "0.82rem", padding: "4px 12px", borderRadius: "999px", border: "1px solid rgba(202,163,80,0.4)", color: "var(--clr-gold)" }}>
                    Typical Range: {corridor.priceBand}
                  </span>
                </div>
                <p style={{ color: "var(--clr-silver)", fontSize: "0.94rem", lineHeight: 1.65, marginBottom: "18px" }}>{corridor.summary}</p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "12px" }}>
                  {corridor.markets.map((m) => (
                    <div key={m.name} style={{ padding: "12px 14px", borderRadius: "10px", background: "rgba(255,255,255,0.03)", border: "1px solid var(--clr-glass-border)" }}>
                      <strong style={{ color: "#fff", fontSize: "0.94rem", display: "block", marginBottom: "4px" }}>{m.name}</strong>
                      <span style={{ color: "var(--clr-silver)", fontSize: "0.82rem", lineHeight: 1.5 }}>{m.note}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Key Landmarks & Buyer Decision Pillars */}
      <section className="section">
        <div className="container" style={{ maxWidth: "1100px" }}>
          <div className="section-header">
            <h2>3. Anchor Landmarks &amp; <span className="gold shimmer-text">Homebuyer Due Diligence</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "18px", marginBottom: "36px" }}>
            {LANDMARKS.map((lm) => (
              <div key={lm.name} className="glass-glow" style={{ padding: "22px", borderRadius: "14px" }}>
                <div style={{ fontSize: "0.78rem", color: "var(--clr-gold)", fontWeight: 700, marginBottom: "6px" }}>{lm.distance} from Tathawade–Wakad</div>
                <h3 style={{ fontSize: "1.05rem", color: "#fff", marginBottom: "8px" }}>{lm.name}</h3>
                <p style={{ fontSize: "0.88rem", color: "var(--clr-silver)", lineHeight: 1.6, margin: 0 }}>{lm.impact}</p>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center" }}>
            <Link href="/pricing" className="btn-primary shimmer-btn">Check Aventis 2026 Cost Sheet →</Link>
            <Link href="/floor-plans" className="btn-secondary">Explore 2.25 &amp; 3.25 BHK Floor Plans</Link>
            <Link href="/maharera" className="btn-secondary">Verify MahaRERA P52100080336</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="section" role="contentinfo" style={{ background: "var(--clr-obsidian)", borderTop: "1px solid var(--clr-glass-border)", padding: "40px 0 28px" }}>
        <div className="container" style={{ maxWidth: "1100px", textAlign: "center", fontSize: "0.84rem", color: "var(--clr-silver)" }}>
          <p style={{ marginBottom: "10px" }}>
            <Link href="/" style={{ color: "var(--clr-gold)" }}>Krisala Aventis Official</Link> •{" "}
            <Link href="/tathawade-vs-wakad" style={{ color: "var(--clr-gold)" }}>Tathawade vs Wakad</Link> •{" "}
            <Link href="/blog/krisala-riverside-wakad" style={{ color: "var(--clr-gold)" }}>Krisala Riverside Wakad</Link> •{" "}
            <Link href="/privacy-policy" style={{ color: "var(--clr-gold)" }}>Privacy Policy</Link> •{" "}
            <Link href="/disclaimer" style={{ color: "var(--clr-gold)" }}>Disclaimer</Link>
          </p>
          <p style={{ color: "var(--clr-muted)", margin: 0 }}>© 2026 Krisala Legacy West Pune Intelligence Portal. Always verify project sanctions on maharera.maharashtra.gov.in.</p>
        </div>
      </footer>
    </main>
  );
}
