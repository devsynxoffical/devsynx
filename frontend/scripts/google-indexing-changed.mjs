/**
 * Ask Google to (re)crawl pages that are new or changed in this deploy, via the Google Indexing API.
 *
 * How it works: the deploy workflow saves the LIVE sitemap before uploading (OLD_SITEMAP), then this
 * script compares it with the freshly built out/sitemap.xml. A URL is submitted when it is new or its
 * <lastmod> changed (lastmod comes from src/seo/pageUpdated.ts, which is updated whenever a page's
 * content changes). At most MAX_URLS per deploy; the API quota is 200 per day.
 *
 * The service-account key is read from the GOOGLE_INDEXING_CREDENTIALS environment variable (the whole
 * JSON, stored as a GitHub Actions secret). The key is never written to disk or printed.
 * Set INDEXING_DRY_RUN=1 to list the URLs and test authentication without submitting.
 * Never fails the deploy: every error is reported as a warning and the script exits 0.
 */
import fs from "node:fs";
import crypto from "node:crypto";

const MAX_URLS = Number(process.env.INDEXING_MAX_URLS || 20);
const NEW_SITEMAP = process.env.NEW_SITEMAP || "out/sitemap.xml";
const OLD_SITEMAP = process.env.OLD_SITEMAP || "";
const DRY_RUN = process.env.INDEXING_DRY_RUN === "1";

function parseSitemap(xml) {
  const map = new Map();
  for (const m of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = /<loc>([^<]+)<\/loc>/.exec(m[1])?.[1]?.trim();
    const lastmod = /<lastmod>([^<]+)<\/lastmod>/.exec(m[1])?.[1]?.trim() ?? "";
    if (loc) map.set(loc, lastmod);
  }
  return map;
}

function changedUrls() {
  const fresh = parseSitemap(fs.readFileSync(NEW_SITEMAP, "utf8"));
  let old = new Map();
  if (OLD_SITEMAP && fs.existsSync(OLD_SITEMAP)) old = parseSitemap(fs.readFileSync(OLD_SITEMAP, "utf8"));
  if (old.size === 0) {
    // The host sometimes answers the CI runner with a bot-check page instead of the sitemap.
    // Fall back to pages whose lastmod is within the last 2 days (lastmod comes from pageUpdated.ts).
    console.log("::warning::Live sitemap was not usable; submitting pages with a lastmod in the last 2 days instead.");
    const cutoff = Date.now() - 2 * 24 * 3600 * 1000;
    return [...fresh]
      .filter(([, lastmod]) => lastmod && Date.parse(lastmod) >= cutoff)
      .map(([loc, lastmod]) => ({ loc, why: "recent lastmod", lastmod }))
      .sort((a, b) => (b.lastmod || "").localeCompare(a.lastmod || ""));
  }
  const out = [];
  for (const [loc, lastmod] of fresh) {
    if (!old.has(loc)) out.push({ loc, why: "new page", lastmod });
    else if (old.get(loc) !== lastmod) out.push({ loc, why: "updated", lastmod });
  }
  // Newest changes first, then new pages before updated ones.
  out.sort((a, b) => (b.lastmod || "").localeCompare(a.lastmod || "") || (a.why === "new page" ? -1 : 1));
  return out;
}

const b64url = (s) => Buffer.from(s).toString("base64url");

async function accessToken(key) {
  const now = Math.floor(Date.now() / 1000);
  const head = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64url(
    JSON.stringify({
      iss: key.client_email,
      scope: "https://www.googleapis.com/auth/indexing",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    }),
  );
  const sig = crypto.createSign("RSA-SHA256").update(`${head}.${claim}`).sign(key.private_key, "base64url");
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${head}.${claim}.${sig}` }),
  });
  if (!res.ok) throw new Error(`token request failed: HTTP ${res.status}`);
  return (await res.json()).access_token;
}

async function main() {
  const raw = process.env.GOOGLE_INDEXING_CREDENTIALS || "";
  if (!raw.trim()) {
    console.log("GOOGLE_INDEXING_CREDENTIALS is not set; skipping Google indexing.");
    return;
  }
  let key;
  try {
    key = JSON.parse(raw);
  } catch {
    console.log("::warning::GOOGLE_INDEXING_CREDENTIALS is not valid JSON; paste the whole service-account file.");
    return;
  }

  const changed = changedUrls();
  if (changed.length === 0) {
    console.log("No new or updated pages in the sitemap; nothing to send to Google.");
    return;
  }
  const batch = changed.slice(0, MAX_URLS);
  if (changed.length > batch.length) console.log(`${changed.length} changed pages; sending the newest ${batch.length}.`);

  const token = await accessToken(key);
  console.log(`Authenticated as ${key.client_email}.`);
  let ok = 0;
  for (const { loc, why } of batch) {
    if (DRY_RUN) {
      console.log(`[dry run] ${loc} (${why})`);
      continue;
    }
    const res = await fetch("https://indexing.googleapis.com/v3/urlNotifications:publish", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ url: loc, type: "URL_UPDATED" }),
    });
    if (res.ok) {
      ok++;
      console.log(`sent ${loc} (${why})`);
    } else {
      console.log(`::warning::Google Indexing API HTTP ${res.status} for ${loc}: ${(await res.text()).slice(0, 200)}`);
      if (res.status === 429 || res.status === 403) break;
    }
  }
  if (!DRY_RUN) console.log(`Google Indexing API: ${ok} of ${batch.length} pages accepted.`);
}

main().catch((err) => console.log(`::warning::Google indexing step failed: ${err.message}`));
