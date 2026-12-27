const { google } = require('googleapis');
const fs = require('fs');
const path = require('path');

/**
 * ==============================================================================
 * KRISALA AVENTIS TATHAWADE — SOVEREIGN GOOGLE INDEXING ENGINE v3.0
 * Multi-Dataset URL Extraction | Persistent State & Quota Management
 * ==============================================================================
 */

const BASE_URL = 'https://krisalaventis.in';
const keyFile = path.join(__dirname, 'service-account.json');
const stateFile = path.join(__dirname, 'indexing-state.json');
const rootDir = path.join(__dirname, '..');

function getAllUrls() {
  const urls = new Set();
  
  // 1. Homepage & Core Pillar Pages
  urls.add(`${BASE_URL}/`);
  urls.add(`${BASE_URL}/pricing`);
  urls.add(`${BASE_URL}/floor-plans`);
  urls.add(`${BASE_URL}/location`);
  urls.add(`${BASE_URL}/amenities`);
  urls.add(`${BASE_URL}/maharera`);
  urls.add(`${BASE_URL}/tathawade-vs-wakad`);
  urls.add(`${BASE_URL}/krisala-pune-projects`);
  urls.add(`${BASE_URL}/blog/krisala-riverside-wakad`);
  urls.add(`${BASE_URL}/privacy-policy`);
  urls.add(`${BASE_URL}/terms-and-conditions`);
  urls.add(`${BASE_URL}/disclaimer`);

  // 2. 8 Topical Category Pillar Hubs
  urls.add(`${BASE_URL}/near`);
  urls.add(`${BASE_URL}/price`);
  urls.add(`${BASE_URL}/guide`);
  urls.add(`${BASE_URL}/market`);
  urls.add(`${BASE_URL}/compare`);
  urls.add(`${BASE_URL}/feature`);
  urls.add(`${BASE_URL}/blog`);
  urls.add(`${BASE_URL}/invest`);

  // Helper to load and add JSON data
  function addFromJson(relativeFilePath) {
    const fullPath = path.join(rootDir, relativeFilePath);
    if (!fs.existsSync(fullPath)) return;
    try {
      const data = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
      if (Array.isArray(data)) {
        data.forEach(item => {
          if (item && item.folder && item.url_slug) {
            const cleanSlug = item.url_slug.replace('.html', '').replace(/^\/+/, '');
            const cleanFolder = item.folder.replace(/^\/+/, '').replace(/\/+$/, '');
            urls.add(`${BASE_URL}/${cleanFolder}/${cleanSlug}`);
          } else if (item && item.slug) {
            urls.add(`${BASE_URL}/${item.slug.replace(/^\/+/, '')}`);
          }
        });
      }
    } catch (e) {
      console.warn(`[Warning] Could not parse ${relativeFilePath}:`, e.message);
    }
  }

  addFromJson('data.json');
  addFromJson('data/global-nri-seo.json');
  // NOTE: data/krisala-domination-seo.json & data/pune-market-keywords.json are intentionally
  // excluded so Google Indexing API quota is 100% focused on live 200 OK canonical pages.

  return Array.from(urls);
}

function loadState() {
  if (fs.existsSync(stateFile)) {
    try {
      return JSON.parse(fs.readFileSync(stateFile, 'utf8'));
    } catch (e) {
      // ignore
    }
  }
  return {
    lastRun: null,
    currentIndex: 0,
    totalSubmitted: 0,
    history: []
  };
}

function saveState(state) {
  fs.writeFileSync(stateFile, JSON.stringify(state, null, 2), 'utf8');
}

async function getAllJwtClients() {
  const clients = [];

  // 1. Check environment variable GCP_SA_KEY
  if (process.env.GCP_SA_KEY) {
    try {
      const credentials = JSON.parse(process.env.GCP_SA_KEY);
      const jwtClient = new google.auth.JWT(
        credentials.client_email,
        null,
        credentials.private_key,
        ['https://www.googleapis.com/auth/indexing'],
        null
      );
      await jwtClient.authorize();
      clients.push({ jwtClient, email: credentials.client_email, projectId: credentials.project_id, source: 'GCP_SA_KEY' });
    } catch (err) {
      console.warn('⚠️ Could not parse GCP_SA_KEY:', err.message);
    }
  }

  // 2. Discover all service-account*.json in indexing-automation/
  const dirFiles = fs.readdirSync(__dirname);
  const saFiles = dirFiles.filter(f => f.startsWith('service-account') && f.endsWith('.json'));

  for (const f of saFiles) {
    try {
      const full = path.join(__dirname, f);
      const credentials = JSON.parse(fs.readFileSync(full, 'utf8'));
      if (credentials && credentials.client_email && credentials.private_key) {
        if (!clients.some(c => c.email === credentials.client_email)) {
          const jwtClient = new google.auth.JWT(
            credentials.client_email,
            null,
            credentials.private_key,
            ['https://www.googleapis.com/auth/indexing'],
            null
          );
          await jwtClient.authorize();
          clients.push({ jwtClient, email: credentials.client_email, projectId: credentials.project_id, source: f });
        }
      }
    } catch (err) {
      console.warn(`⚠️ Could not authorize ${f}:`, err.message);
    }
  }

  if (clients.length === 0) {
    throw new Error('Service account key not found. Place service-account.json in indexing-automation/ or set GCP_SA_KEY.');
  }

  return clients;
}

async function run() {
  const args = process.argv.slice(2);
  const isStatus = args.includes('--status');
  const isReset = args.includes('--reset');
  const isAll = args.includes('--all');
  const isPriority = args.includes('--priority');
  const isCheck = args.includes('--check') || args.includes('--verify');
  
  let limitArg = 200; // Google default daily quota limit
  const limitIdx = args.indexOf('--limit');
  if (limitIdx !== -1 && args[limitIdx + 1]) {
    limitArg = parseInt(args[limitIdx + 1], 10) || 200;
  }

  const allUrls = isPriority ? [
    `${BASE_URL}/`,
    `${BASE_URL}/pricing`,
    `${BASE_URL}/floor-plans`,
    `${BASE_URL}/location`,
    `${BASE_URL}/amenities`,
    `${BASE_URL}/maharera`,
    `${BASE_URL}/tathawade-vs-wakad`,
    `${BASE_URL}/near`,
    `${BASE_URL}/price`,
    `${BASE_URL}/guide`,
    `${BASE_URL}/market`,
    `${BASE_URL}/compare`,
    `${BASE_URL}/feature`,
    `${BASE_URL}/blog`,
    `${BASE_URL}/invest`
  ] : getAllUrls();
  let state = loadState();

  if (isReset) {
    state = {
      lastRun: null,
      currentIndex: 0,
      totalSubmitted: 0,
      history: []
    };
    saveState(state);
    console.log('\x1b[32m✅ Indexing state has been successfully reset to 0.\x1b[0m');
    return;
  }

  if (isStatus) {
    console.log('\n📊 \x1b[1mKrisala Aventis Google Indexing Status\x1b[0m');
    console.log('─────────────────────────────────────────────');
    console.log(`Total URLs in Catalog:    ${allUrls.length}`);
    console.log(`Current Progress Index:   ${state.currentIndex} / ${allUrls.length} (${Math.round((state.currentIndex / allUrls.length) * 100)}%)`);
    console.log(`Total URLs Submitted:     ${state.totalSubmitted}`);
    console.log(`Last Push Timestamp:      ${state.lastRun || 'Never'}`);
    console.log('─────────────────────────────────────────────\n');
    return;
  }

  console.log('\n🚀 \x1b[1mKrisala Aventis Sovereign Indexing Engine\x1b[0m');
  console.log(`Total catalog URLs detected: \x1b[36m${allUrls.length}\x1b[0m`);
  if (!isPriority && !isCheck) {
    console.log(`Resuming from URL index: \x1b[33m${state.currentIndex}\x1b[0m`);
  }

  let authClients;
  try {
    authClients = await getAllJwtClients();
    console.log(`\x1b[32m✅ Loaded ${authClients.length} authenticated Google Service Account(s) into pool:\x1b[0m`);
    authClients.forEach((ac, idx) => {
      console.log(`   [Account ${idx + 1}] Project: \x1b[36m${ac.projectId}\x1b[0m | ${ac.email} (${ac.source})`);
    });
  } catch (err) {
    console.error(`\x1b[31m❌ Authentication Error:\x1b[0m ${err.message}`);
    console.log('\x1b[33m💡 Please check service-account*.json in indexing-automation/ or set GCP_SA_KEY.\x1b[0m\n');
    return;
  }

  const indexing = google.indexing('v3');

  // Quick verification probe mode
  if (isCheck) {
    console.log('\n🔍 Testing Google Indexing API URL ownership for all service accounts...');
    for (const ac of authClients) {
      try {
        const res = await indexing.urlNotifications.publish({
          auth: ac.jwtClient,
          requestBody: {
            url: `${BASE_URL}/`,
            type: 'URL_UPDATED'
          }
        });
        console.log(`\x1b[32m✅ [${ac.email}] VERIFICATION SUCCESSFUL! HTTP ${res.status}\x1b[0m`);
      } catch (checkErr) {
        if (checkErr.code === 429) {
          console.log(`\x1b[33m⚠️ [${ac.email}] Quota currently reached (HTTP 429), but GSC permission is valid!\x1b[0m`);
        } else {
          console.error(`\x1b[31m❌ [${ac.email}] VERIFICATION FAILED:\x1b[0m ${checkErr.message}`);
          printOwnershipHelp(ac.email);
        }
      }
    }
    console.log('\nYou can run: \x1b[36mnpm run index:google\x1b[0m to publish URLs.\n');
    return;
  }

  const startIndex = isPriority ? 0 : state.currentIndex;
  const countToProcess = isPriority ? allUrls.length : (isAll ? (allUrls.length - startIndex) : Math.min(limitArg, allUrls.length - startIndex));

  if (countToProcess <= 0) {
    console.log('\x1b[32m🎉 100% of all catalog URLs have already been submitted! Use --reset to re-index.\x1b[0m\n');
    return;
  }

  const batchUrls = allUrls.slice(startIndex, startIndex + countToProcess);
  console.log(`Preparing to publish \x1b[36m${batchUrls.length}\x1b[0m URLs to Google Indexing API...\n`);

  let successful = 0;
  let failed = 0;
  let clientIndex = 0;

  for (let i = 0; i < batchUrls.length; i++) {
    const url = batchUrls[i];
    const itemNum = startIndex + i + 1;
    let urlSubmitted = false;

    while (clientIndex < authClients.length && !urlSubmitted) {
      const currentAuth = authClients[clientIndex];
      try {
        const res = await indexing.urlNotifications.publish({
          auth: currentAuth.jwtClient,
          requestBody: {
            url: url,
            type: 'URL_UPDATED'
          }
        });
        console.log(`[${itemNum}/${allUrls.length}] 🚀 \x1b[32mOK (${res.status})\x1b[0m ${url} (via ${currentAuth.email.split('@')[0]})`);
        successful++;
        urlSubmitted = true;
      } catch (apiErr) {
        if (apiErr.code === 429 || apiErr.message.includes('Quota exceeded')) {
          console.warn(`\n\x1b[33m⚠️ Daily quota limit reached for [${currentAuth.email}] (Project: ${currentAuth.projectId}).\x1b[0m`);
          clientIndex++;
          if (clientIndex < authClients.length) {
            console.log(`🔄 Rotating to next Service Account [${authClients[clientIndex].email}]...\n`);
          } else {
            console.warn('\x1b[33m⚠️ All available Service Accounts in pool have reached daily quota.\x1b[0m');
            console.log('State saved. Quota resets daily at midnight PST. You can also add service accounts from additional GCP projects to multiply daily throughput.\n');
            break;
          }
        } else if (apiErr.code === 403 || apiErr.message.includes('Permission denied')) {
          console.error(`❌ Permission denied for ${currentAuth.email}`);
          printOwnershipHelp(currentAuth.email);
          clientIndex++;
        } else {
          console.error(`[${itemNum}/${allUrls.length}] ❌ \x1b[31mFAIL:\x1b[0m ${url} — ${apiErr.message}`);
          failed++;
          urlSubmitted = true;
        }
      }
    }

    if (clientIndex >= authClients.length) {
      break;
    }

    // Rate limiting delay
    await new Promise(resolve => setTimeout(resolve, 150));
  }

  if (!isPriority) {
    // Update State
    const newIndex = startIndex + successful;
    state.currentIndex = newIndex;
    state.totalSubmitted = (state.totalSubmitted || 0) + successful;
    state.lastRun = new Date().toISOString();
    state.history.push({
      date: state.lastRun,
      attempted: batchUrls.length,
      successful,
      failed,
      range: [startIndex, newIndex]
    });

    saveState(state);
  }

  console.log('\n─────────────────────────────────────────────');
  console.log(`✨ Batch complete! Successfully submitted: \x1b[32m${successful}\x1b[0m URLs (Failed: ${failed})`);
  if (!isPriority) {
    console.log(`Overall progress: \x1b[36m${state.currentIndex} / ${allUrls.length}\x1b[0m (${Math.round((state.currentIndex / allUrls.length) * 100)}%)`);
  }
  console.log('─────────────────────────────────────────────\n');
}

function printOwnershipHelp(email) {
  console.log('\n' + '═'.repeat(65));
  console.log('\x1b[33m⚠️ GOOGLE SEARCH CONSOLE OWNERSHIP VERIFICATION REQUIRED\x1b[0m');
  console.log('═'.repeat(65));
  console.log('The service account authenticated with GCP, but Google Search Console');
  console.log(`rejected ownership for \x1b[36mhttps://krisalaventis.in/\x1b[0m.`);
  console.log('\nService Account Email:');
  console.log(`👉 \x1b[32m${email}\x1b[0m`);
  console.log('\n\x1b[1mWhy this happens:\x1b[0m');
  console.log('1. "Full" vs "Owner": In GSC, adding a user as "Full" is NOT enough.');
  console.log('   The Indexing API strictly requires OWNER / DELEGATED OWNER permissions.');
  console.log('2. Domain Property: Domain properties only offer "Full" or "Restricted".');
  console.log('\n\x1b[1mHOW TO FIX (Takes 60 seconds):\x1b[0m');
  console.log('\n\x1b[36m👉 OPTION A (Fastest & Direct - Webmaster Central):\x1b[0m');
  console.log('   1. Open: \x1b[34mhttps://www.google.com/webmasters/verification/home\x1b[0m');
  console.log('   2. Click on \x1b[32mhttps://krisalaventis.in/\x1b[0m (or add it if needed)');
  console.log('   3. Under "Verified owners", click \x1b[1m"Add an owner"\x1b[0m');
  console.log(`   4. Enter: \x1b[32m${email}\x1b[0m and click Continue.`);
  console.log('\n\x1b[36m👉 OPTION B (Via Search Console):\x1b[0m');
  console.log('   1. In Search Console, click property dropdown -> "+ Add property"');
  console.log('   2. Select "URL prefix" and enter \x1b[32mhttps://krisalaventis.in/\x1b[0m');
  console.log('   3. Go to Settings -> Users and permissions');
  console.log(`   4. Ensure \x1b[32m${email}\x1b[0m is set to \x1b[1mOwner\x1b[0m (not Full).`);
  console.log('═'.repeat(65) + '\n');
}

run().catch(err => {
  console.error('Fatal execution error:', err);
});
