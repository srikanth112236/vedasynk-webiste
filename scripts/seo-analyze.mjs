import fs from "node:fs";

const { summary, pages } = JSON.parse(fs.readFileSync("seo-audit.json", "utf8"));

const groupOf = (path) => {
  if (path.startsWith("/blog/page/")) return "blog pagination";
  if (path.startsWith("/blog/")) return "blog post";
  if (path === "/blog") return "blog hub";
  if (path.startsWith("/services")) return path === "/services" ? "services hub" : "service detail";
  if (path.startsWith("/solutions")) return path === "/solutions" ? "solutions hub" : "solution detail";
  if (path.startsWith("/industries")) return path === "/industries" ? "industries hub" : "industry detail";
  if (path.startsWith("/portfolio") && path !== "/portfolio") return "case study";
  if (path === "/portfolio") return "portfolio hub";
  if (path.startsWith("/case-studies") && path !== "/case-studies") return "case study";
  if (path === "/case-studies") return "case studies hub";
  return "core";
};

const groups = {};
for (const p of pages) {
  const g = groupOf(p.path);
  (groups[g] ||= []).push(p);
}

const avg = (arr, key) => arr.length ? Math.round(arr.reduce((a, p) => a + (p[key] || 0), 0) / arr.length) : 0;

const groupTable = Object.entries(groups)
  .map(([name, list]) => ({
    name,
    pages: list.length,
    avgWords: avg(list, "words"),
    seo: avg(list, "seoScore"),
    aeo: avg(list, "aeoScore"),
    geo: avg(list, "geoScore"),
    faq: list.filter((p) => p.faqCount > 0).length,
    article: list.filter((p) => p.schemaTypes.includes("Article")).length,
    thin: list.filter((p) => p.words < 300).length,
    longDesc: list.filter((p) => p.descLen > 165).length,
    highBoilerplate: list.filter((p) => p.boilerplateRatio > 0.5).length,
  }))
  .sort((a, b) => a.seo - b.seo);

const blogPosts = groups["blog post"] || [];
const blogStats = {
  count: blogPosts.length,
  avgWords: avg(blogPosts, "words"),
  avgBoilerplate: Math.round(blogPosts.reduce((a, p) => a + p.boilerplateRatio, 0) / blogPosts.length * 100) / 100,
  highBoilerplate: blogPosts.filter((p) => p.boilerplateRatio > 0.8).length,
  longestTitles: blogPosts.filter((p) => p.titleLen > 65).length,
  avgTitle: avg(blogPosts, "titleLen"),
};
const blogSorted = blogPosts.slice().sort((a, b) => b.boilerplateRatio - a.boilerplateRatio);
const blogUniqueWords = blogSorted.map((p) => Math.round(p.words * (1 - p.boilerplateRatio)));

const longDescriptions = pages
  .filter((p) => p.descLen > 165)
  .sort((a, b) => b.descLen - a.descLen)
  .map((p) => ({ path: p.path, length: p.descLen }));

const thin = pages
  .filter((p) => p.words < 300)
  .map((p) => ({ path: p.path, words: p.words, group: groupOf(p.path) }));

const missingFaq = pages
  .filter((p) => p.faqCount === 0 && p.words > 500 && !p.path.startsWith("/blog"))
  .map((p) => ({ path: p.path, words: p.words, group: groupOf(p.path) }));

const lowSeo = pages
  .filter((p) => !p.path.startsWith("/blog") && p.seoScore < 85)
  .sort((a, b) => a.seoScore - b.seoScore)
  .map((p) => ({ path: p.path, seo: p.seoScore, words: p.words, flags: p.flags }));

const lowAeo = pages
  .filter((p) => !p.path.startsWith("/blog") && p.aeoScore < 70)
  .sort((a, b) => a.aeoScore - b.aeoScore)
  .map((p) => ({ path: p.path, aeo: p.aeoScore, faq: p.faqCount, words: p.words }));

const lowGeo = pages
  .filter((p) => !p.path.startsWith("/blog") && p.geoScore < 70)
  .sort((a, b) => a.geoScore - b.geoScore)
  .map((p) => ({ path: p.path, geo: p.geoScore, words: p.words }));

const blogTitles = blogSorted.slice(0, 10).map((p) => ({ path: p.path, titleLen: p.titleLen, title: p.title, boilerplate: p.boilerplateRatio, words: p.words }));

console.log(JSON.stringify({
  totals: { pages: pages.length, averages: summary.averages, statusFailures: summary.statusFailures },
  groupTable,
  blogStats,
  blogUniqueWords: { min: Math.min(...blogUniqueWords), median: blogUniqueWords.sort((a,b)=>a-b)[Math.floor(blogUniqueWords.length/2)], max: Math.max(...blogUniqueWords) },
  blogTitles,
  longDescriptions,
  thin,
  missingFaq,
  lowSeo,
  lowAeo,
  lowGeo,
}, null, 2));
