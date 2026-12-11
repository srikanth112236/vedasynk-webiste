import fs from "node:fs";

const BASE = "http://localhost:3000";
const OUT_JSON = "seo-audit.json";
const OUT_CSV = "seo-audit.csv";

const strip = (html = "") =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/\s+/g, " ")
    .trim();

const text = (value = "") => strip(value);

function firstMatch(html, re) {
  const m = html.match(re);
  return m ? text(m[1]) : "";
}

function allMatches(html, re) {
  return [...html.matchAll(re)].map((m) => text(m[1])).filter(Boolean);
}

function meta(html, name) {
  const re = new RegExp(
    `<meta\\s+[^>]*(?:name|property)=["']${name}["'][^>]*content=["']([^"']*)["']`,
    "i",
  );
  const alt = new RegExp(
    `<meta\\s+[^>]*content=["']([^"']*)["'][^>]*(?:name|property)=["']${name}["']`,
    "i",
  );
  return text((html.match(re) || html.match(alt) || [])[1] || "");
}

function words(s) {
  return s.split(/\s+/).filter(Boolean).length;
}

function shingles(s, n = 8) {
  const w = s.toLowerCase().split(/\s+/).filter(Boolean);
  const set = new Set();
  for (let i = 0; i < w.length - n + 1; i++) set.add(w.slice(i, i + n).join(" "));
  return set;
}

function countNumbers(s) {
  return (s.match(/\b\d+(?:[.,]\d+)?\s*(?:%|ms|s|min|hours|days|weeks|months|plans?|screens?|users?|calls?|cities?)?\b/gi) || []).length;
}

function countQuestions(s) {
  return (s.match(/\?/g) || []).length;
}

function decodeEntitiesInJson(value) {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let index = 0;
  async function worker() {
    while (index < items.length) {
      const i = index++;
      out[i] = await fn(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: limit }, worker));
  return out;
}

function titleFlags(title) {
  const flags = [];
  const parts = title.split("|").map((p) => p.trim()).filter(Boolean);
  if (parts.length > 2) flags.push("more than 2 title segments");
  const lower = title.toLowerCase();
  for (const phrase of [
    "mvp development",
    "saas product development",
    "healthcare software",
    "software development company",
  ]) {
    if ((lower.split(phrase).length - 1) > 1) flags.push(`repeats "${phrase}"`);
  }
  if (title.length > 65) flags.push("title too long");
  if (title.length < 25) flags.push("title too short");
  return flags;
}

function contentFlags(page) {
  const flags = [];
  if (page.words < 300 && !page.path.startsWith("/privacy") && !page.path.startsWith("/terms")) {
    flags.push("thin content (<300 words)");
  }
  if (page.h1.length !== 1) flags.push(`H1 count ${page.h1.length}`);
  if (!page.description) flags.push("missing meta description");
  else if (page.description.length > 165) flags.push("description too long");
  else if (page.description.length < 70) flags.push("description too short");
  if (!page.canonical) flags.push("missing canonical");
  if (page.images.missingAlt > 0) flags.push(`${page.images.missingAlt} image(s) missing alt`);
  if (page.internalLinks < 5) flags.push("few internal links");
  if (!page.schemaTypes.length) flags.push("no JSON-LD schema");
  if (page.path.startsWith("/blog/") && !page.hasAuthor) flags.push("blog post without author");
  if (page.path.startsWith("/blog/") && !page.hasDate) flags.push("blog post without date");
  return flags;
}

// ---------------------------------------------------------------------

const sitemapXml = await (await fetch(`${BASE}/sitemap.xml`)).text();
const urls = [...new Set(
  [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) =>
    m[1].replace("https://vedasynk.com", "").replace(/\/$/, "") || "/",
  ),
)].sort();

console.error(`Auditing ${urls.length} URLs...`);

const pages = await mapLimit(urls, 6, async (path, i) => {
  const url = `${BASE}${path}`;
  const started = Date.now();
  try {
    let res;
    for (let attempt = 0; attempt < 3; attempt++) {
      res = await fetch(url, { signal: AbortSignal.timeout(60000) });
      if (res.status < 500) break;
      await new Promise((r) => setTimeout(r, 1500));
    }
    const html = await res.text();
    const head = html.slice(0, html.indexOf("</head>") + 7);
    const mainHtml = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] || html;
    const bodyText = strip(mainHtml);
    const title = firstMatch(head, /<title[^>]*>([\s\S]*?)<\/title>/i);
    const description = meta(head, "description");
    const canonical = text(
      (head.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i) ||
        head.match(/<link[^>]*href=["']([^"']*)["'][^>]*rel=["']canonical["']/i) ||
        [])[1] || "",
    );
    const robots = meta(head, "robots");
    const ogImage = meta(head, "og:image");
    const h1 = allMatches(mainHtml, /<h1[^>]*>([\s\S]*?)<\/h1>/gi);
    const h2 = allMatches(mainHtml, /<h2[^>]*>([\s\S]*?)<\/h2>/gi);
    const h3 = allMatches(mainHtml, /<h3[^>]*>([\s\S]*?)<\/h3>/gi);
    const internalLinks = [...html.matchAll(/href=["'](\/[^"'#?]*)/gi)].length;
    const externalLinks = [...html.matchAll(/href=["'](https?:\/\/[^"']+)/gi)].length;
    const imgs = [...html.matchAll(/<img\s[^>]*>/gi)].map((m) => m[0]);
    const missingAlt = imgs.filter((tag) => !/\balt=["'][^"']+["']/i.test(tag)).length;
    const jsonLd = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
      .map((m) => decodeEntitiesInJson(m[1]))
      .filter(Boolean);
    const graphs = jsonLd.flatMap((item) => item["@graph"] || [item]);
    const schemaTypes = [...new Set(graphs.map((g) => g["@type"]).filter(Boolean).flat())];
    const faqGraph = graphs.find((g) => g["@type"] === "FAQPage");
    const faqCount = Array.isArray(faqGraph?.mainEntity) ? faqGraph.mainEntity.length : 0;
    const article = graphs.find((g) => g["@type"] === "Article");
    const hasAuthor = Boolean(
      article?.author ||
        /written by|reviewed by|author/i.test(bodyText) ||
        /"author"\s*:/.test(html),
    );
    const hasDate = Boolean(
      article?.datePublished ||
        article?.dateModified ||
        /\b(last updated|published|updated)\b/i.test(bodyText),
    );
    const share = shingles(bodyText);
    const wordsCount = words(bodyText);

    return {
      path,
      status: res.status,
      title,
      titleLen: title.length,
      titleFlags: titleFlags(title),
      description,
      descLen: description.length,
      canonical,
      robots,
      ogImage,
      h1,
      h2,
      h3,
      words: wordsCount,
      h2Count: h2.length,
      h3Count: h3.length,
      internalLinks,
      externalLinks,
      images: { total: imgs.length, missingAlt },
      schemaTypes,
      faqCount,
      hasAuthor,
      hasDate,
      numbers: countNumbers(bodyText),
      questions: countQuestions(bodyText),
      shingles: [...share],
      bodyText,
      ms: Date.now() - started,
    };
  } catch (error) {
    return {
      path,
      status: 0,
      error: String(error),
      title: "",
      titleLen: 0,
      titleFlags: [],
      description: "",
      descLen: 0,
      canonical: "",
      robots: "",
      ogImage: "",
      h1: [],
      h2: [],
      h3: [],
      words: 0,
      h2Count: 0,
      h3Count: 0,
      internalLinks: 0,
      externalLinks: 0,
      images: { total: 0, missingAlt: 0 },
      schemaTypes: [],
      faqCount: 0,
      hasAuthor: false,
      hasDate: false,
      numbers: 0,
      questions: 0,
      shingles: [],
      bodyText: "",
      ms: Date.now() - started,
    };
  }
});

// ---------------------------------------------------------------------
// Duplicate / boilerplate analysis

const shingleMap = new Map();
for (const page of pages) {
  for (const s of page.shingles) {
    if (!shingleMap.has(s)) shingleMap.set(s, []);
    shingleMap.get(s).push(page.path);
  }
}

const repeatedPhrases = [...shingleMap.entries()]
  .filter(([, paths]) => new Set(paths).size >= 6)
  .sort((a, b) => new Set(b[1]).size - new Set(a[1]).size)
  .slice(0, 40)
  .map(([phrase, paths]) => ({ phrase, pages: new Set(paths).size }));

// Keep only the longest overlapping phrases.
const boilerplate = [];
for (const item of repeatedPhrases) {
  if (!boilerplate.some((b) => b.phrase.includes(item.phrase) || item.phrase.includes(b.phrase))) {
    boilerplate.push(item);
  }
}

for (const page of pages) {
  const total = page.shingles.length || 1;
  const shared = page.shingles.filter((s) => new Set(shingleMap.get(s)).size >= 6).length;
  page.boilerplateRatio = +(shared / total).toFixed(2);
}

// Pairwise similarity, grouped to keep it fast.
function groupOf(path) {
  if (path.startsWith("/blog")) return "blog";
  if (path.startsWith("/services")) return "services";
  if (path.startsWith("/solutions")) return "solutions";
  if (path.startsWith("/industries")) return "industries";
  if (path.startsWith("/portfolio") || path.startsWith("/case-studies")) return "work";
  return "other";
}

const groups = {};
for (const page of pages) {
  const g = groupOf(page.path);
  (groups[g] ||= []).push(page);
}

const similarPairs = [];
for (const [group, list] of Object.entries(groups)) {
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const a = list[i];
      const b = list[j];
      if (!a.shingles.length || !b.shingles.length) continue;
      const setB = new Set(b.shingles);
      let inter = 0;
      for (const s of a.shingles) if (setB.has(s)) inter++;
      const containment = inter / Math.min(a.shingles.length, b.shingles.length);
      if (containment >= 0.45) {
        similarPairs.push({
          group,
          a: a.path,
          b: b.path,
          overlap: Math.round(containment * 100),
        });
      }
    }
  }
}
similarPairs.sort((a, b) => b.overlap - a.overlap);

// ---------------------------------------------------------------------
// Scores

for (const page of pages) {
  let seo = 100;
  if (page.status !== 200) seo -= 50;
  if (!page.title) seo -= 20;
  if (page.titleLen > 65 || page.titleLen < 25) seo -= 8;
  if (page.titleFlags.length) seo -= page.titleFlags.length * 5;
  if (!page.description) seo -= 15;
  else if (page.descLen > 165 || page.descLen < 70) seo -= 6;
  if (page.h1.length !== 1) seo -= 15;
  if (page.words < 300) seo -= 20;
  if (!page.canonical) seo -= 8;
  if (!page.schemaTypes.length) seo -= 10;
  if (page.images.missingAlt) seo -= 6;
  if (page.internalLinks < 5) seo -= 6;
  if (page.boilerplateRatio > 0.5) seo -= 20;
  else if (page.boilerplateRatio > 0.25) seo -= 10;
  page.seoScore = Math.max(0, Math.min(100, seo));

  let aeo = 20;
  if (page.faqCount >= 3) aeo += 30;
  else if (page.faqCount > 0) aeo += 15;
  if (page.questions >= 2) aeo += 15;
  if (page.h2Count >= 4) aeo += 15;
  if (page.words > 600) aeo += 10;
  if (page.numbers >= 4) aeo += 10;
  page.aeoScore = Math.min(100, aeo);

  let geo = 15;
  if (page.hasAuthor) geo += 20;
  if (page.hasDate) geo += 15;
  if (page.schemaTypes.includes("Article") || page.schemaTypes.includes("FAQPage")) geo += 15;
  if (page.numbers >= 5) geo += 15;
  if (page.internalLinks >= 8) geo += 10;
  if (page.words > 800) geo += 10;
  page.geoScore = Math.min(100, geo);

  page.flags = contentFlags(page);
  if (page.status !== 200) page.flags.unshift(`status ${page.status}`);
  if (page.boilerplateRatio > 0.5) page.flags.push("over half of content is boilerplate");
  if (page.titleFlags.length) page.flags.push(...page.titleFlags);
}

// Duplicate titles/descriptions
const byTitle = new Map();
const byDesc = new Map();
for (const page of pages) {
  if (page.title) {
    const key = page.title.toLowerCase().trim();
    (byTitle.get(key) ?? byTitle.set(key, []).get(key)).push(page.path);
  }
  if (page.description) {
    const key = page.description.toLowerCase().trim();
    (byDesc.get(key) ?? byDesc.set(key, []).get(key)).push(page.path);
  }
}
const duplicateTitles = [...byTitle.values()].filter((v) => v.length > 1);
const duplicateDescriptions = [...byDesc.values()].filter((v) => v.length > 1);

const issues = pages.filter((p) => p.flags.length);
const sorted = [...pages].sort((a, b) => a.seoScore - b.seoScore);

const summary = {
  audited: pages.length,
  statusFailures: pages.filter((p) => p.status !== 200).length,
  indexableNoindex: pages.filter((p) => /noindex/i.test(p.robots)).map((p) => p.path),
  thinPages: pages.filter((p) => p.words < 300 && !/\/(privacy|terms)$/.test(p.path)).map((p) => ({ path: p.path, words: p.words })),
  missingDescription: pages.filter((p) => !p.description).map((p) => p.path),
  longDescriptions: pages.filter((p) => p.descLen > 165).map((p) => ({ path: p.path, length: p.descLen })),
  duplicateTitles,
  duplicateDescriptions,
  missingSchema: pages.filter((p) => !p.schemaTypes.length).map((p) => p.path),
  missingAlt: pages.filter((p) => p.images.missingAlt > 0).map((p) => ({ path: p.path, count: p.images.missingAlt })),
  blogWithoutAuthor: pages.filter((p) => p.path.startsWith("/blog/") && !p.hasAuthor).map((p) => p.path),
  blogWithoutDate: pages.filter((p) => p.path.startsWith("/blog/") && !p.hasDate).map((p) => p.path),
  faqCoverage: {
    pagesWithFaq: pages.filter((p) => p.faqCount > 0).length,
    pagesWithoutFaq: pages.filter((p) => p.faqCount === 0 && p.words > 500).map((p) => p.path),
  },
  topBoilerplate: boilerplate.slice(0, 12),
  topSimilarPairs: similarPairs.slice(0, 12),
  worstPages: sorted.slice(0, 15).map((p) => ({
    path: p.path,
    seo: p.seoScore,
    aeo: p.aeoScore,
    geo: p.geoScore,
    words: p.words,
    boilerplate: p.boilerplateRatio,
    flags: p.flags,
  })),
  averages: {
    seo: Math.round(pages.reduce((a, p) => a + p.seoScore, 0) / pages.length),
    aeo: Math.round(pages.reduce((a, p) => a + p.aeoScore, 0) / pages.length),
    geo: Math.round(pages.reduce((a, p) => a + p.geoScore, 0) / pages.length),
  },
};

const csvRows = [
  ["path", "status", "words", "title", "titleLen", "descLen", "h1", "h2", "faq", "schema", "canonical", "boilerplate", "seo", "aeo", "geo", "flags"],
  ...pages.map((p) => [
    p.path,
    p.status,
    p.words,
    p.title,
    p.titleLen,
    p.descLen,
    p.h1.length,
    p.h2Count,
    p.faqCount,
    p.schemaTypes.join(";"),
    p.canonical,
    p.boilerplateRatio,
    p.seoScore,
    p.aeoScore,
    p.geoScore,
    p.flags.join("; "),
  ]),
];
const csv = csvRows
  .map((row) => row.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(","))
  .join("\n");

fs.writeFileSync(OUT_JSON, JSON.stringify({ summary, pages }, null, 2));
fs.writeFileSync(OUT_CSV, csv);

console.log(JSON.stringify(summary, null, 2));
console.error("Wrote", OUT_JSON, OUT_CSV);
