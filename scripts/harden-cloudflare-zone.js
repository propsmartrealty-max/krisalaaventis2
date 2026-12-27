const https = require('https');
const fs = require('fs');
const path = require('path');

/**
 * Programmatic Cloudflare Zone Enterprise SEO & Performance Hardener
 * Enforces TLS 1.3, HTTP/3, Brotli, Early Hints, Always-HTTPS, and
 * disables crawler-blocking / CWV-harming features (browser_check, email_obfuscation).
 */

const rootDir = path.join(__dirname, '..');
const envPath = path.join(rootDir, '.env.local');
if (fs.existsSync(envPath)) {
  fs.readFileSync(envPath, 'utf8')
    .split(/\r?\n/)
    .forEach((line) => {
      const idx = line.indexOf('=');
      if (idx === -1) return;
      const k = line.slice(0, idx).trim();
      const v = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
      if (k && !process.env[k]) process.env[k] = v;
    });
}

const email = process.env.CLOUDFLARE_EMAIL;
const key = process.env.CLOUDFLARE_GLOBAL_KEY;
const zoneId = process.env.CLOUDFLARE_ZONE_ID || '8cd67eee52fb1e1b53fe8a6b59dcdc13';

if (!email || !key) {
  console.error('❌ Missing CLOUDFLARE_EMAIL or CLOUDFLARE_GLOBAL_KEY in .env.local');
  process.exit(1);
}

function cfPatch(setting, value) {
  return new Promise((resolve) => {
    const payload = JSON.stringify({ value });
    const req = https.request(
      `https://api.cloudflare.com/client/v4/zones/${zoneId}/settings/${setting}`,
      {
        method: 'PATCH',
        headers: {
          'X-Auth-Email': email,
          'X-Auth-Key': key,
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload),
        },
        timeout: 10000,
      },
      (res) => {
        let body = '';
        res.on('data', (c) => (body += c));
        res.on('end', () => {
          try {
            const parsed = JSON.parse(body);
            resolve({ setting, ok: Boolean(parsed.success), status: res.statusCode, errors: parsed.errors });
          } catch {
            resolve({ setting, ok: false, status: res.statusCode });
          }
        });
      }
    );
    req.on('error', (err) => resolve({ setting, ok: false, error: err.message }));
    req.write(payload);
    req.end();
  });
}

async function main() {
  console.log(`\n🛡️  Hardening Cloudflare Zone ${zoneId} programmatically...\n`);

  const targetSettings = [
    ['ssl', 'strict'],
    ['always_use_https', 'on'],
    ['automatic_https_rewrites', 'on'],
    ['min_tls_version', '1.2'],
    ['tls_1_3', 'zrt'],
    ['http3', 'on'],
    ['brotli', 'on'],
    ['early_hints', 'on'],
    ['security_level', 'medium'],
    ['browser_check', 'off'],
    ['email_obfuscation', 'off'],
  ];

  for (const [setting, val] of targetSettings) {
    const r = await cfPatch(setting, val);
    if (r.ok) {
      console.log(`   ✅ ${setting} -> ${val}`);
    } else {
      console.log(`   ⚠️ ${setting} -> ${val} (HTTP ${r.status || 'err'})`, r.errors || r.error || '');
    }
  }

  console.log('\n✨ Cloudflare Zone programmatic hardening complete.\n');
  process.exit(0);
}

main();
