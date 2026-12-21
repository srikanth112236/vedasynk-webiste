# Content Distribution & Weekly Tracking Kit

## 1. Canonical Cross-Post Frontmatter (Dev.to / Hashnode / Medium)

Always set `canonical_url` to the original `vedasynk.com` page (on Medium, use **Stories → Import a story**).

### Post 1: MVP System Design Blueprint
- **Original URL:** `https://vedasynk.com/blog/mvp-system-design-blueprint`
- **Dev.to / Hashnode frontmatter:**
```yaml
---
title: MVP System Design Blueprint for Startups
published: true
description: A practical MVP system design blueprint covering architecture layers, PostgreSQL, auth, APIs, observability, and cost traps.
tags: architecture, startup, mvp, postgres
canonical_url: https://vedasynk.com/blog/mvp-system-design-blueprint
---
```

### Post 2: Inside VedaVoice Architecture
- **Original URL:** `https://vedasynk.com/blog/vedavoice-ai-architecture`
- **Dev.to / Hashnode frontmatter:**
```yaml
---
title: "Inside VedaVoice: Architecture of a Sub-Second AI Voice Receptionist"
published: true
description: How Vedasynk built VedaVoice on LiveKit Cloud, Deepgram Nova-3, Gemini 2.5 Flash, FastAPI, PostgreSQL 16 RLS, and Azure Container Apps.
tags: ai, voice, architecture, saas
canonical_url: https://vedasynk.com/blog/vedavoice-ai-architecture
---
```

### Post 3: Multi-Tenant SaaS on PostgreSQL
- **Original URL:** `https://vedasynk.com/blog/multi-tenant-saas-postgresql`
- **Dev.to / Hashnode frontmatter:**
```yaml
---
title: Multi-Tenant SaaS on PostgreSQL
published: true
description: Practical patterns for tenant isolation, row-level security, indexing, and scaling multi-tenant SaaS apps on PostgreSQL.
tags: postgres, saas, backend, database
canonical_url: https://vedasynk.com/blog/multi-tenant-saas-postgresql
---
```

---

## 2. 60-Second YouTube Demo Scripts (Indexed by Google AI Overviews & Gemini)

Speak clearly (YouTube auto-captions become searchable transcripts). Always put the exact `vedasynk.com` URL on line 1 of the video description.

### Demo A: VedaVoice AI Voice Receptionist (60s)
- **Title:** `VedaVoice Demo: 24/7 AI Voice Receptionist & Google Calendar Booking`
- **Description line 1:** `Full case study & architecture: https://vedasynk.com/portfolio/vedavoice-ai-receptionist`
- **Script:**
  - `0–10s:` "Hi, I'm Srikanth from Vedasynk Technologies. Here is VedaVoice—our 24/7 AI voice receptionist built for clinics, salons, and local service teams."
  - `10–30s:` *(Show live call answering)* "It answers on the first ring in under 1.1 seconds end-to-end using LiveKit Cloud, Deepgram Nova-3, and Gemini 2.5 Flash—in both English and Spanish."
  - `30–45s:` *(Show Google Calendar booking + dashboard)* "It checks live Google Calendar availability, confirms the booking, and gives supervisors live transcript, whisper, barge-in, and one-click takeover."
  - `45–60s:` "Every call gets a 100-point automated QA score. See the full architecture breakdown at vedasynk.com/blog/vedavoice-ai-architecture."

### Demo B: Steyzi PG & Hostel Management OS (60s)
- **Title:** `Steyzi Demo: PG & Hostel Management Software (Bed Maps, UPI Rent, Gate Passes)`
- **Description line 1:** `Explore Steyzi: https://vedasynk.com/steyzi`
- **Script:**
  - `0–10s:` "Hi, I'm Srikanth from Vedasynk Technologies. This is Steyzi—a PG and hostel management platform built for Indian operators."
  - `10–25s:` *(Show live bed map)* "Instead of registers and Excel sheets, owners see live floor and bed occupancy in one control panel."
  - `25–45s:` *(Show KYC, UPI rent, gate pass)* "Residents complete digital KYC and e-sign, pay rent via automated QR and UPI reminders, and request digital gate passes with parent or warden approval and visitor OTPs."
  - `45–60s:` "Built on Next.js, PostgreSQL, and Cloudflare Workers. Learn more at vedasynk.com/steyzi."

---

## 3. Weekly 3-Signal Tracking Scorecard

Check every Monday (5 minutes total):

| Signal | Where to Check | Baseline (21 Dec 2026) | Target (90 Days) |
|---|---|---|---|
| **AI Assistant Referrals (28d)** | GA4 → Acquisition → Traffic acquisition (`chatgpt.com`, `perplexity.ai`, `gemini.google.com`, `claude.ai`) | `1` session | `20+` |
| **Copilot Citations & Queries (3m)** | Bing Webmaster Tools → AI Performance (BETA) | `0` citations | `10+` |
| **GSC Top Query Progress (3m)** | GSC → Performance (`mvp system design`, `postgres multi tenancy`, `ai recruitment crm`, `brand consulting services bangalore`) | `40 / 5 / 4 / 4` impr | `500+` impr / `30+` clicks |
