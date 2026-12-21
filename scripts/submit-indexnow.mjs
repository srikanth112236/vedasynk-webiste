import fs from "node:fs";
import path from "node:path";

const HOST = "vedasynk.com";
const KEY = "4be72d527f4d2c32f73603a5518fade4";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve(process.cwd(), "out/sitemap.xml");
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;

async function getSitemapXml() {
  if (fs.existsSync(SITEMAP_PATH)) {
    return fs.readFileSync(SITEMAP_PATH, "utf8");
  }
  const res = await fetch(SITEMAP_URL);
  if (!res.ok) {
    throw new Error(`Failed to fetch sitemap: ${res.status} ${res.statusText}`);
  }
  return res.text();
}

function extractUrls(xml) {
  const matches = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)];
  return [...new Set(matches.map((m) => m[1].trim()).filter(Boolean))];
}

async function main() {
  const xml = await getSitemapXml();
  const urlList = extractUrls(xml);
  if (!urlList.length) {
    throw new Error("No URLs found in sitemap.xml");
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  console.log(`Submitting ${urlList.length} URLs to IndexNow...`);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  const body = await res.text().catch(() => "");
  console.log(`IndexNow response: ${res.status} ${res.statusText}`);
  if (body) console.log(body);

  if (res.status !== 200 && res.status !== 202) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
