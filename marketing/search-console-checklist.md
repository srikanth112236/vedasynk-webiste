# Google Search Console setup — vedasynk.com

The domain property in the URL is `sc-domain:vedasynk.com`, so the property already exists. You only need to sign in and complete the fields below.

## Before you start: deploy the new site

Production is currently the **old build**:

- `https://vedasynk.com/sitemap.xml` returns **112 URLs** (the old 50 blog posts).
- `https://vedasynk.com/contact` still shows the **old phone number** `+91 82176 43370`.
- `https://www.vedasynk.com/` returns **200** instead of redirecting to `https://vedasynk.com/`.

Deploy the current project before you ask Search Console to crawl it. The new build has:

- **66 URLs** in the sitemap (8 original guides, no duplicate posts).
- Phone **+91 82176 43770** everywhere.
- `llms.txt` for AI crawlers.
- Clean titles, descriptions, FAQ schema, and case studies.

Deploy command (run in your terminal, with Cloudflare access):

```bash
npm run deploy
```

After deploy, confirm:

- `https://vedasynk.com/sitemap.xml` shows 66 URLs.
- `https://vedasynk.com/contact` shows `+91 82176 43770`.
- `https://www.vedasynk.com/` redirects to `https://vedasynk.com/`.

Add the www redirect in Cloudflare:

- **Rules → Redirect Rules → Create rule**
- If hostname equals `www.vedasynk.com`
- Redirect to `https://vedasynk.com` with **301**, preserve path and query.

## 1. Sign in

Open https://search.google.com/search-console and sign in with the Google account that owns the property. I cannot use your Google login; the sign-in page is open in the Review pane for you.

## 2. Property and verification

- Property type: **Domain** (`sc-domain:vedasynk.com`).
- Verification: **DNS TXT record** at `@` in Cloudflare.
- If it is already verified, leave it. Do not create a second property with a different hostname.
- Add team members under **Settings → Users and permissions** (owner + one backup).

## 3. Sitemaps

- Submit: `https://vedasynk.com/sitemap.xml`
- Status should be **Success**.
- Discovered URLs should be **66** after deploy.
- If you see old `/blog/...` URLs, the deploy has not reached production yet.

## 4. URL Inspection — request indexing

Run **URL Inspection** and click **Request indexing** for:

- `https://vedasynk.com/`
- `https://vedasynk.com/services`
- `https://vedasynk.com/services/ai-solutions`
- `https://vedasynk.com/portfolio/vedavoice-ai-receptionist`
- `https://vedasynk.com/steyzi`
- `https://vedasynk.com/about`
- `https://vedasynk.com/blog`
- `https://vedasynk.com/contact`

Do not request all 66 at once. These eight are enough for the first pass.

## 5. Performance

No setup is required. After verification, data appears in **Performance**:

- Queries: what people search.
- Pages: which URLs get impressions.
- Countries and devices.
- Average position and CTR.
- 16 months of data (Search Console retention).

Check weekly for the first month, then monthly. Look for pages with high impressions and low CTR; rewrite the title/description, not the whole page.

## 6. Page indexing

Open **Indexing → Pages**. Expected after deploy:

- **Indexed:** home, services, 16 service details, solutions, industries, portfolio, 10 case studies, 8 blog guides, about, process, technology, careers, contact.
- **Not indexed (expected):** `/thank-you`, `/api/*`, old blog URLs that now redirect.
- Fix any **Excluded** page that should be indexed. Common causes: `noindex`, canonical mismatch, soft 404, duplicate host.

## 7. Core Web Vitals

Check **Experience → Core Web Vitals**:

- Mobile and desktop.
- LCP, INP, CLS.
- Fix the URLs marked “Poor” first.

The new build is lighter (66 pages, no 50-post blog), but run Lighthouse on the deployed site.

## 8. Enhancements

- **FAQ:** should be valid on service, industry, solution, hub, blog, and case-study pages.
- **Breadcrumbs:** should be valid on nested pages.
- Fix errors; warnings can wait.

## 9. Links

**Links** shows top linking sites and top linked pages. Use it to see which directories and profiles are working. Do not disavow links unless you have a manual action or an obvious paid-link network.

## 10. Security and manual actions

- **Security issues:** should be empty.
- **Manual actions:** should be empty.
- If either shows something, fix it before requesting more indexing.

## 11. Crawl stats and robots

- **Settings → Crawl stats:** check response codes. 200s should dominate; 404s should be old blog URLs that need redirects.
- Open `https://vedasynk.com/robots.txt`; confirm it allows `/` and points to the sitemap.
- Confirm `https://vedasynk.com/llms.txt` returns 200 (for AI crawlers).

## 12. Bing and analytics

- Add `https://vedasynk.com` to **Bing Webmaster Tools** and use **Import from Google Search Console**.
- Add **GA4** or **Plausible**; track form submissions, phone clicks, and WhatsApp clicks.
- Link Search Console data to GA4 via **Search Console Insights** where available.

## 13. What “complete” looks like

- Domain property verified.
- Sitemap submitted and successful.
- 8 priority URLs requested.
- Page indexing reviewed after 3–7 days.
- Core Web Vitals and FAQ/Breadcrumb enhancements checked.
- Security and manual actions empty.
- Users/permissions set.
- Bing imported.
- Analytics tracking leads, not just sessions.

Search Console does not show one rank number and does not “fill in” automatically. It reports what Google sees. The work is the deploy, the sitemap, the indexing requests, and the monthly review.
