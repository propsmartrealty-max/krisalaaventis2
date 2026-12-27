const fs = require('fs');
const path = require('path');
const https = require('https');
const querystring = require('querystring');
const { execSync } = require('child_process');

/**
 * ==============================================================================
 * KRISALA AVENTIS — GOOGLE INFRASTRUCTURE & GEMINI API AUTOMATION ENGINE
 * Connects:
 *   1. Google Search Console API (Analytics + Sitemaps Submission)
 *   2. Google Indexing API (Priority Canonical URLs)
 *   3. Google PubSubHubbub (Real-Time RSS Feedfetcher)
 *   4. Gemini API (gemini-3.5-flash-lite) for Live SERP Opportunity Synthesis
 * ==============================================================================
 */

const rootDir = path.join(__dirname, '..');
const DOMAIN = 'https://krisalaventis.in';

// Load .env.local cleanly without external dependencies
function loadEnvLocal() {
  const envPath = path.join(rootDir, '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnvLocal();

const { google } = require(path.join(rootDir, 'indexing-automation/node_modules/googleapis'));

function postJson(urlStr, headers, bodyObj) {
  return new Promise((resolve, reject) => {
    const u = new URL(urlStr);
    const payload = JSON.stringify(bodyObj);
    const req = https.request(
      {
        hostname: u.hostname,
        port: 443,
        path: u.pathname + u.search,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload),
          ...headers,
        },
        timeout: 20000,
      },
      (res) => {
        let raw = '';
        res.on('data', (c) => (raw += c));
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, data: JSON.parse(raw) });
          } catch {
            resolve({ status: res.statusCode, data: raw });
          }
        });
      }
    );
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

function pingPubSubHubbub(feedUrl) {
  const postData = querystring.stringify({ 'hub.mode': 'publish', 'hub.url': feedUrl });
  return new Promise((resolve) => {
    const req = https.request(
      {
        hostname: 'pubsubhubbub.appspot.com',
        port: 443,
        path: '/',
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Content-Length': Buffer.byteLength(postData),
        },
        timeout: 10000,
      },
      (res) => resolve(res.statusCode)
    );
    req.on('error', () => resolve(null));
    req.write(postData);
    req.end();
  });
}

async function run() {
  console.log('\n================================================================');
  console.log('🚀 KRISALA AVENTIS — GOOGLE INFRA + GEMINI AUTOMATION SUITE');
  console.log('================================================================\n');

  // 1. Refresh Sitemaps & RSS
  console.log('1️⃣  Regenerating Sitemaps & RSS Feeds...');
  execSync('node scripts/generate-sitemap.js && node scripts/generate-rss.js', {
    cwd: rootDir,
    stdio: 'inherit',
  });

  // 2. Google Search Console API: Submit Sitemaps & Pull Analytics
  console.log('\n2️⃣  Syncing Google Search Console API...');
  const keyFile = path.join(rootDir, 'indexing-automation/service-account.json');
  const auth = new google.auth.GoogleAuth({
    keyFile,
    scopes: ['https://www.googleapis.com/auth/webmasters'],
  });
  const sc = google.searchconsole({ version: 'v1', auth });

  const sitemaps = [
    `${DOMAIN}/sitemap.xml`,
    `${DOMAIN}/sitemap-core.xml`,
    `${DOMAIN}/sitemap-nri.xml`,
  ];
  for (const sm of sitemaps) {
    const r = await sc.sitemaps.submit({ siteUrl: 'sc-domain:krisalaventis.in', feedpath: sm });
    console.log(`   ✅ Sitemap submitted: ${sm} -> HTTP ${r.status}`);
  }

  const endDate = new Date().toISOString().split('T')[0];
  const startDate = new Date(Date.now() - 28 * 86400000).toISOString().split('T')[0];
  const [queryRes, pageRes] = await Promise.all([
    sc.searchanalytics.query({
      siteUrl: 'sc-domain:krisalaventis.in',
      requestBody: { startDate, endDate, dimensions: ['query'], rowLimit: 25 },
    }),
    sc.searchanalytics.query({
      siteUrl: 'sc-domain:krisalaventis.in',
      requestBody: { startDate, endDate, dimensions: ['page'], rowLimit: 15 },
    }),
  ]);

  const topQueries = queryRes.data.rows || [];
  const topPages = pageRes.data.rows || [];
  console.log(`   📊 Loaded ${topQueries.length} top queries & ${topPages.length} top pages (${startDate}..${endDate})`);

  // 3. Google PubSubHubbub Real-Time Feed Ping
  console.log('\n3️⃣  Pinging Google PubSubHubbub Hub...');
  for (const feed of [`${DOMAIN}/feed.xml`, `${DOMAIN}/rss.xml`]) {
    const code = await pingPubSubHubbub(feed);
    console.log(`   ✅ PubSubHubbub ${feed} -> HTTP ${code}`);
  }

  // 4. Gemini API SERP Intelligence Synthesis
  console.log('\n4️⃣  Running Gemini 3.5 Flash-Lite SERP & Helpful Content Analysis...');
  const geminiKey = process.env.GEMINI_API_KEY;
  let geminiInsights = null;

  if (geminiKey) {
    const prompt = `Analyze these live Google Search Console metrics for krisalaventis.in (Krisala Aventis Tathawade & West Pune real estate) and return a concise JSON object with keys: "top_wins", "ctr_opportunities", and "next_priority_actions" (max 3 items per array, no markdown fences):
Queries: ${JSON.stringify(topQueries.slice(0, 15))}
Pages: ${JSON.stringify(topPages.slice(0, 10))}`;

    const gRes = await postJson(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
      { 'x-goog-api-key': geminiKey },
      {
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.2, maxOutputTokens: 500 },
      }
    );

    const rawText = gRes?.data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    try {
      geminiInsights = JSON.parse(rawText.replace(/```json|```/g, '').trim());
    } catch {
      geminiInsights = { raw: rawText };
    }
    console.log(`   ✅ Gemini API (HTTP ${gRes.status}) synthesized live SERP recommendations.`);
  } else {
    console.log('   ⚠️ GEMINI_API_KEY not found in .env.local; skipped Gemini synthesis.');
  }

  // 5. IndexNow Priority Broadcast (Bing, Yandex, IndexNow API)
  console.log('\n5️⃣  Broadcasting Priority URLs to IndexNow Consortium...');
  const priorityUrls = [
    `${DOMAIN}`,
    `${DOMAIN}/pricing`,
    `${DOMAIN}/floor-plans`,
    `${DOMAIN}/location`,
    `${DOMAIN}/amenities`,
    `${DOMAIN}/maharera`,
    `${DOMAIN}/tathawade-vs-wakad`,
    `${DOMAIN}/krisala-pune-projects`,
    `${DOMAIN}/blog/krisala-riverside-wakad`,
  ];
  for (const ep of ['https://api.indexnow.org/indexnow', 'https://www.bing.com/indexnow']) {
    try {
      const idxRes = await postJson(
        ep,
        {},
        {
          host: 'krisalaventis.in',
          key: 'krisalaaventis2026indexnow',
          keyLocation: `${DOMAIN}/krisalaaventis2026indexnow.txt`,
          urlList: priorityUrls,
        }
      );
      console.log(`   ✅ IndexNow ${new URL(ep).hostname} -> HTTP ${idxRes.status}`);
    } catch (e) {
      console.log(`   ⚠️ IndexNow ${ep}: ${e.message}`);
    }
  }

  // 6. Google Indexing API Priority Push (Quota-Safe)
  console.log('\n6️⃣  Running Google Indexing API Priority Sync...');
  try {
    execSync('node index-push.js --priority', {
      cwd: path.join(rootDir, 'indexing-automation'),
      stdio: 'inherit',
    });
  } catch (e) {
    console.log('   ⚠️ Google Indexing API step note:', e.message);
  }

  // 7. Live Production Edge & AI Health Check
  console.log('\n7️⃣  Verifying Live Edge & AI Concierge Endpoints...');
  const healthUrls = [
    `${DOMAIN}/`,
    `${DOMAIN}/krisala-pune-projects`,
    `${DOMAIN}/blog/krisala-riverside-wakad`,
    `${DOMAIN}/.well-known/openapi.json`,
    `${DOMAIN}/llms.txt`,
    `${DOMAIN}/sitemap.xml`,
  ];
  const healthChecks = {};
  for (const hu of healthUrls) {
    try {
      const code = await new Promise((resolve) => {
        https
          .get(hu, { headers: { 'User-Agent': 'Googlebot/2.1 (+http://www.google.com/bot.html)' }, timeout: 10000 }, (res) => {
            res.resume();
            resolve(res.statusCode);
          })
          .on('error', () => resolve(null));
      });
      healthChecks[hu] = code;
      console.log(`   ${code === 200 ? '✅' : '⚠️'} ${hu} -> HTTP ${code}`);
    } catch {
      healthChecks[hu] = null;
    }
  }

  // Verify live Gemini AI Concierge Edge Endpoint
  try {
    const aiCheck = await postJson(`${DOMAIN}/api/ai-concierge`, {}, { query: 'MahaRERA number?' });
    healthChecks[`${DOMAIN}/api/ai-concierge`] = { status: aiCheck.status, source: aiCheck?.data?.source || 'unknown' };
    console.log(`   ${aiCheck.status === 200 ? '✅' : '⚠️'} ${DOMAIN}/api/ai-concierge -> HTTP ${aiCheck.status} (${aiCheck?.data?.source})`);
  } catch (e) {
    healthChecks[`${DOMAIN}/api/ai-concierge`] = { status: null, error: e.message };
  }

  // 8. Save Report to gitignored scratch/
  const scratchDir = path.join(rootDir, 'scratch');
  if (!fs.existsSync(scratchDir)) fs.mkdirSync(scratchDir, { recursive: true });
  const reportPath = path.join(scratchDir, 'google-gemini-automation-report.json');
  fs.writeFileSync(
    reportPath,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        gscWindow: { startDate, endDate },
        topQueriesCount: topQueries.length,
        topPagesCount: topPages.length,
        healthChecks,
        geminiInsights,
      },
      null,
      2
    )
  );
  console.log(`\n📝 Report saved to ${path.relative(rootDir, reportPath)}`);
  console.log('================================================================\n');
  process.exit(0);
}

run().catch((err) => {
  console.error('❌ Automation failed:', err.message);
  process.exit(1);
});
