# RoleSignal — B2B Hiring Signals, Tech Stack & Salary API (`v2.0.0`, 17 ATS + 699K+ Global Index)

[![yun87457-web/ats-jobs-hiring-intel-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/ats-jobs-hiring-intel-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/ats-jobs-hiring-intel-mcp)



## Quick Start (npm stdio MCP)

```json
{
  "mcpServers": {
    "rolesignal-ats-jobs": {
      "command": "npx",
      "args": ["-y", "rolesignal-ats-jobs-intel-mcp"],
      "env": {
        "APIFY_TOKEN": "<YOUR_APIFY_TOKEN>"
      }
    }
  }
}
```

Or connect via Streamable HTTP at `https://spiky-closet--ats-jobs-hiring-intel.apify.actor/mcp` with `Authorization: Bearer <YOUR_APIFY_TOKEN>`. Omit `APIFY_TOKEN` for the rate-limited trial.

Unified **17-ATS B2B Hiring-Signal, Salary & Equity, and Tech-Stack Intelligence API + Streamable HTTP MCP Server** built in zero-dependency Go (`$0` proxy cost, no headless browser, sub-second Standby detection), now with **global search across 4 R2 indices** (`searchAllCompanies: true` — **699,617 live jobs across 13,763 Workday, Greenhouse, Ashby, and Lever portals** with zero company list required).

Pass raw **company domains** (`ramp.com`), **work emails** (`ops@stripe.com`), **career page URLs**, or **explicit ATS slugs** — the Actor detects which of **17 verified proxy-free ATS platforms** a company uses (**Ashby, Greenhouse, Lever, SmartRecruiters, Workday, BambooHR, Recruitee, Workable, Personio, Gem, Teamtailor, Pinpoint, Rippling, Oracle Cloud HCM, Eightfold, BreezyHR, Phenom**) with **zero-false-positive domain verification** (rejects unrelated multi-tenant slug collisions and cross-domain acquisition redirects rather than poisoning your CRM). Extracts normalized **USD salary & equity bands**, **years of experience**, **visa sponsorship**, **education**, **benefits signals**, **country/region**, **company profile links** (from already-fetched career HTML), **hiring velocity delta snapshots**, and **135+ JD tech-stack signals**.

> **Video Walkthroughs:** [ATS Jobs API Overview](https://youtu.be/UUYPICzVIDs) · [Ashby](https://youtu.be/4caN94VVM1w) · [Greenhouse](https://youtu.be/E3zxvfNw-60) · [Lever](https://youtu.be/V41DLobUFlM) · [Workday](https://youtu.be/JeX31IeZ5_M)

---

## Why Use RoleSignal `v2.0.0` (17 ATS + 699K+ Global Index) Instead of Generic Job Scrapers?

![RoleSignal v2.0 vs Apify Multi-ATS Competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/rolesignal-v20-comparison.png)

| Feature | Single-ATS Scrapers | Generic Multi-ATS Scrapers | **RoleSignal `v2.0.0` (17 ATS + Global Index)** |
| :--- | :---: | :---: | :---: |
| **Supported ATS Platforms** | 1 ATS | 3–6 ATS | **17 ATS** (`Ashby`, `Greenhouse`, `Lever`, `SmartRecruiters`, `Workday`, `BambooHR`, `Recruitee`, `Workable`, `Personio`, `Gem`, `Teamtailor`, `Pinpoint`, `Rippling`, `Oracle Cloud HCM`, `Eightfold`, `BreezyHR`, `Phenom`) |
| **Global Search (No Company List)** | No | No | **699,617 live jobs across 13,763 portals** (`searchAllCompanies: true` across 4 R2 indices) |
| **Zero-False-Positive Domain Verification** | No (manual slug) | Rarely (blind slug collisions) | **Yes** (career-page redirect/embed wins + strict domain check on multi-tenant ATS) |
| **HTML Auto-Embed Detection** | No | Partial | **13 core auto-detected + native BreezyHR, Phenom, Oracle Cloud HCM, Eightfold** |
| **Normalized Salary & Equity Extraction** | Partial / raw | Partial | **Yes** (structured API fields incl. Ashby/Pinpoint/Rippling + JD text fallback, annualized USD + `hasEquity`) |
| **135+ JD Tech-Stack + Hiring Signals** | No | No | **Yes** (tech stack, years experience, visa sponsorship w/ negative precedence, education, benefits, country/region) |
| **1-Row B2B Company Hiring Summaries** | No | No | **Yes** (`summaryMode: true` & `POST /screen`, incl. velocity deltas, `linkedInUrl`, `githubUrl`, `twitterUrl`, `companyLogoUrl`) |
| **Incremental `onlyNewJobs` Monitor** | No | No | **Yes** (named KV store dedup + Batch-only HMAC webhooks; previously seen jobs cost **`$0`**) |
| **Real-Time Streamable HTTP `/mcp`** | Rarely | No | **Yes** (`POST /mcp` + REST `/jobs`, `/screen`, `/detect`) |
| **Pricing** | `$2.00 / 1,000` | `$2.00–$7.00 / 1,000` + start fee | **`$0.19 / 1,000` Free (`$0.14` Gold+, `$0.17` Bronze, `$0.155` Silver; `$0.25/$0.18` summaries, `$0` start fee — 26,300+ free jobs/mo on Apify Free tier)** |

---

## Verified Live Benchmark (Apify Cloud `512 MB` Standby & Batch)

Measured directly against the live Apify Cloud endpoint across **50 blind B2B SaaS domains** plus an independent Red-Team audit (**`0` false positives across 80+ tested domains**, **`13/13` core auto-detected ATS live pass prior to `v2.0.0` expansion to 17 ATS + 699,617 global indexed jobs**):

| Metric | Verified Live Result |
| :--- | :--- |
| **50-Domain Blind `/detect` Accuracy** | **`39/50` (`78%`) Standby · `40/50` (`80%` effective, `39/49` after `clari → salesloft` dedup) Batch** |
| **False Positives** | **`0`** (strict domain-ownership & career-page precedence across every ATS) |
| **Median / p95 HIT Latency** | **`737 ms` median · `2,121 ms` p95** (50 domains completed in **`30.9 s`** at 5 workers) |
| **HTTP Errors / Timeouts** | **`0` errors · `0` timeouts** |
| **Live ATS Coverage** | **`13/13`** (Ashby, Greenhouse, Lever, SmartRecruiters, Workday, BambooHR, Recruitee, Workable, Personio, Gem, Teamtailor, Pinpoint, Rippling) |
| **Peak Container Memory** | **`57.2 MB`** on Standby (`512 MB` default allocation for smooth multi-tenant concurrency) |

### Highlight Real-World Resolutions (Zero False Positives)

| Domain | Verified Live Result | Detected Via |
| :--- | :--- | :--- |
| `zendesk.com` | **`workday:zendesk`** (`148` live roles) | `career_html_embed` |
| `outreach.io` | **`lever:outreach`** (`14` live roles) | `career_html_embed` |
| `cloudflare.com` | **`greenhouse:cloudflare`** (`500+` live roles) | `career_html_embed` |
| `crowdstrike.com` | **`workday:crowdstrike`** (`499` live roles) | `career_html_embed` |
| `1password.com` | **`ashby:1password`** (`60` live roles) | `career_html_embed` |
| `huggingface.co` | **`workable:huggingface`** (`7` live roles) | `career_html_redirect` |
| `datadog.com` | **`greenhouse:datadog`** (`381` live roles via `datadoghq.com`) | `career_redirect_domain` |
| `teleport.dev` | **`ashby:goteleport`** (`31` live roles via `goteleport.com`) | `career_redirect_domain` |
| `timescale.com` | **`ashby:tigerdata`** (`5` live roles via `tigerdata.com`) | `career_redirect_domain` |
| `rippling.com` | **`rippling:rippling`** (`741` total roles) | `probe` (1-detail domain verified) |
| `retool.com` | **`gem:retool`** (`27` live roles) | `career_html_embed` |
| `remote.com`, `monday.com`, `prism.com` | **Clean `not_found`** (unrelated third-party tenant collisions blocked) | zero-FP guard |

- **All 17 ATS supported (`v2.0.0`):** Ashby, Greenhouse, Lever, SmartRecruiters, Workday, BambooHR, Recruitee, Workable, Personio, Gem, Teamtailor, Pinpoint, Rippling, Oracle Cloud HCM, Eightfold, BreezyHR, and Phenom (plus global search across **699,617 live jobs / 13,763 portals** via `searchAllCompanies: true`).
- **US `401k` region guard:** Non-NA roles automatically strip US-only `401k` tags so EU/UK benefit signals stay clean.
- **Acquisition & rebrand tracking:** Automatically follows 1-hop cross-domain career redirects (`datadog.com → datadoghq.com`, `teleport.dev → goteleport.com`, `timescale.com → tigerdata.com`) and labels them with `detectedVia: "career_redirect_domain"` and `boardMatchConfidence: "medium"`.
- **Canonical board deduplication:** Duplicate company aliases (such as `clari.com` and `salesloft.com` pointing to the same Greenhouse board) are merged automatically so you never pay twice.

### Copy-Paste Clay / n8n HTTP Request (1-Row CRM Enrichment)
- **Method & URL:** `POST https://spiky-closet--ats-jobs-hiring-intel.apify.actor/screen`
- **Header:** `Authorization: Bearer <YOUR_APIFY_TOKEN>` and `Content-Type: application/json`
- **Body:**
```json
{
  "companies": ["{{domain}}"],
  "postedWithinDays": 30
}
```
Returns `status`, `ats`, `boardMatchConfidence`, `boardMatchScore`, `totalOpenJobs`, `freshJobs7d`, `medianSalaryMidUsd`, `topTechNames`, `visaFriendlyJobs`, `avgYearsExperience`, `regionCounts`, `linkedInUrl`, `githubUrl`, and `companyDescription` — with zero wrong-company pollution.

---

## Pricing (Pay-Per-Event, `$0` Start Fee)

- **`job-result`**: `$0.00019` per emitted job (`$0.19 / 1,000` Free, `$0.17` Bronze, `$0.155` Silver, **`$0.14 / 1,000` Gold+**).
- **`company-summary`**: `$0.00025` per company summary (`$0.25 / 1,000` Free, `$0.22` Bronze, `$0.20` Silver, **`$0.18 / 1,000` Gold+**) when `summaryMode: true` or calling `POST /screen`.
- **Zero wasted spend**: Filtered-out jobs, unreachable companies, and previously seen `onlyNewJobs` records cost **`$0`**.

---

## 5 Ready-to-Run Recipes

### 1. Multi-ATS Auto-Detect from Domains & Emails
Just paste company domains or work emails — no need to look up ATS board tokens:
```json
{
  "companies": [
    "ramp.com",
    "stripe.com",
    "anthropic.com",
    "palantir",
    "smartrecruiters:BoschGroup",
    "workday:nvidia:wd5:NVIDIAExternalCareerSite"
  ],
  "maxJobsPerCompany": 10
}
```

### 2. High-Salary Remote AI & Infrastructure Roles (Title + Recency + Tech Filters)
Filter server-side before billing (filtered-out jobs cost `$0`):
```json
{
  "companies": ["ramp.com", "stripe.com", "anthropic.com", "openai.com"],
  "titleKeywords": ["Staff", "Senior", "Principal"],
  "postedWithinDays": 30,
  "remoteOnly": true,
  "minSalaryUsd": 180000,
  "mustMentionTech": ["Python", "Go", "Kubernetes", "PyTorch"],
  "excludeKeywords": ["Intern", "Contractor"]
}
```

### 3. B2B Sales / VC Hiring-Signal Screener (`summaryMode: true` — with Recency & Board Match Confidence)
Emit **1 aggregated row per company** (total open roles, `freshJobs7d` / `freshJobs30d`, `hiringActivityStatus` (`active_7d` | `recent_30d` | `aged_90d` | `stale` | `unknown`), `newestJobDaysAgo`, `boardMatchConfidence` (`high` | `medium` | `none`), `boardMatchScore`, `boardDetectedVia`, department split, remote %, median salary, top 135+ JD tech-stack signals, detected ATS) so Clay, HubSpot, and CRM pipelines separate active hiring from stale ghost-job boards:
```json
{
  "companies": ["ramp.com", "stripe.com", "anthropic.com"],
  "summaryMode": true
}
```

### 4. Scheduled Incremental New-Job Monitor (`onlyNewJobs: true`)
Run hourly or daily on an Apify Schedule — only newly posted jobs since the previous run are emitted and billed:
```json
{
  "companies": ["ramp.com", "stripe.com", "anthropic.com"],
  "onlyNewJobs": true,
  "monitorStoreName": "my-target-accounts-jobs",
  "titleKeywords": ["VP", "Head of", "Staff", "Principal"]
}
```

### 5. Real-Time Standby REST API & MCP Server
Use Apify Standby mode for sub-second HTTP calls from Clay, n8n, Make, Zapier, or AI agents:
- `GET /healthz` — health check
- `GET /detect?company=ramp.com` — detect ATS platform, slug, and public board URL
- `GET /jobs?company=stripe.com&titleKeywords=Staff,Senior&postedWithinDays=30&remoteOnly=true&maxResults=10` — fetch filtered jobs
- `POST /jobs` — batch multi-company job search with full filter JSON
- `POST /screen` — B2B company hiring-signal summary screener (`summaryMode`)
- `POST /mcp` — Streamable HTTP MCP server (`2025-03-26`)

---

## Real Sample JSON Outputs

### Sample `JobPosting` Record (`recordType: "job"`)
```json
{
  "recordType": "job",
  "jobId": "ashby:ramp:a1b2c3d4-5678-90ab-cdef-1234567890ab",
  "nativeId": "a1b2c3d4-5678-90ab-cdef-1234567890ab",
  "ats": "ashby",
  "companySlug": "ramp",
  "companyName": "Ramp",
  "companyDomain": "ramp.com",
  "title": "Staff Backend Engineer, Risk Infrastructure",
  "department": "Engineering",
  "normalizedDepartment": "Engineering",
  "team": "Risk & Core Platform",
  "location": "New York, NY (Remote Eligible)",
  "locations": ["New York, NY", "Remote - US"],
  "workplaceType": "remote",
  "isRemote": true,
  "employmentType": "FullTime",
  "seniority": "staff",
  "salaryMin": 225000,
  "salaryMax": 275000,
  "salaryCurrency": "USD",
  "salaryPeriod": "year",
  "salaryAnnualMinUsd": 225000,
  "salaryAnnualMaxUsd": 275000,
  "salaryRaw": "$225,000 - $275,000 + equity",
  "hasEquity": true,
  "techStack": ["Python", "Go", "PostgreSQL", "Kafka", "Kubernetes", "AWS"],
  "techCategories": {
    "languages": ["Go", "Python"],
    "databases": ["PostgreSQL"],
    "data_streaming": ["Kafka"],
    "cloud_infra": ["AWS", "Kubernetes"]
  },
  "jobUrl": "https://jobs.ashbyhq.com/ramp/a1b2c3d4-5678-90ab-cdef-1234567890ab",
  "applyUrl": "https://jobs.ashbyhq.com/ramp/a1b2c3d4-5678-90ab-cdef-1234567890ab/application",
  "publishedAt": "2026-04-12T15:30:00Z",
  "updatedAt": "2026-04-14T18:05:00Z",
  "descriptionSnippet": "Build low-latency financial risk services in Python and Go backed by PostgreSQL, Kafka, and Kubernetes on AWS...",
  "scrapedAt": "2026-04-15T12:00:00Z"
}
```

### Sample `CompanyHiringSummary` Record (`recordType: "company_summary"`, `summaryMode: true` or `POST /screen`)
```json
{
  "recordType": "company_summary",
  "companyName": "Ramp",
  "companyDomain": "ramp.com",
  "companySlug": "ramp",
  "ats": "ashby",
  "boardUrl": "https://jobs.ashbyhq.com/ramp",
  "status": "ok",
  "totalOpenJobs": 142,
  "matchedJobs": 142,
  "remoteJobs": 54,
  "hybridJobs": 71,
  "onsiteJobs": 17,
  "remoteSharePct": 38.0,
  "departmentCounts": {
    "Engineering": 64,
    "Sales": 31,
    "AI/ML & Data": 18,
    "Product": 12,
    "Security": 7,
    "Operations": 10
  },
  "seniorityCounts": {
    "mid": 42,
    "senior": 68,
    "staff": 16,
    "manager": 11,
    "director": 5
  },
  "topTechStack": [
    { "name": "Python", "category": "languages", "count": 58 },
    { "name": "TypeScript", "category": "languages", "count": 41 },
    { "name": "PostgreSQL", "category": "databases", "count": 37 },
    { "name": "AWS", "category": "cloud_infra", "count": 35 },
    { "name": "Kubernetes", "category": "cloud_infra", "count": 29 }
  ],
  "topTechNames": "Python, TypeScript, PostgreSQL, AWS, Kubernetes",
  "topLocations": [
    { "name": "New York, NY", "count": 88 },
    { "name": "San Francisco, CA", "count": 34 },
    { "name": "Remote - US", "count": 20 }
  ],
  "jobsWithSalary": 134,
  "jobsWithEquity": 128,
  "medianSalaryMidUsd": 215000,
  "minSalaryUsd": 95000,
  "maxSalaryUsd": 380000,
  "isHiringAi": true,
  "isHiringSales": true,
  "isHiringSecurity": true,
  "isHiringLeadership": true,
  "hiringSignals": [
    "Hiring AI/ML & Data",
    "Scaling Sales/GTM",
    "Investing in Security",
    "Executive/Director Hiring",
    "Offers Equity"
  ],
  "newestJobAt": "2026-04-14T21:10:00Z",
  "scrapedAt": "2026-04-15T12:00:00Z"
}
```

---

## Clay, n8n & Make HTTP Integration Recipe

Enrich any CRM table, Clay account list, or n8n/Make workflow directly from a company domain or work email using the Standby HTTP endpoint:

- **Method:** `POST`
- **URL:** `https://<your-actor-standby-url>/screen` (1-row B2B hiring summary) or `https://<your-actor-standby-url>/jobs` (individual job listings)
- **Headers:**
  - `Authorization: Bearer <YOUR_APIFY_TOKEN>`
  - `Content-Type: application/json`
- **Body (Clay / n8n / Make dynamic variable example):**
```json
{
  "companies": ["{{Company Domain}}"],
  "postedWithinDays": 60
}
```
- **cURL Quick Test:**
```bash
curl -X POST "https://<your-actor-standby-url>/screen" \
  -H "Authorization: Bearer <YOUR_APIFY_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"companies": ["ramp.com", "ceo@stripe.com"], "postedWithinDays": 60}'
```

Map `totalOpenJobs`, `topTechNames`, `medianSalaryMidUsd`, `isHiringAi`, `isHiringSales`, `hiringSignals`, and `ats` straight into Clay columns, HubSpot properties, or Slack alerts.

---

## MCP Server Configuration (Claude Desktop, Cursor, Windsurf, OpenAI Agents)

Point any Streamable HTTP MCP client at your Apify Standby URL with your Apify API token:

```json
{
  "mcpServers": {
    "ats-jobs-hiring-intel": {
      "url": "https://<your-actor-standby-url>/mcp",
      "headers": {
        "Authorization": "Bearer <YOUR_APIFY_TOKEN>"
      }
    }
  }
}
```

### Exposed MCP Tools
1. **`get_company_jobs`** — Fetch verified, normalized jobs with salary & equity bands, workplace type, seniority, department, years experience, visa sponsorship, education, benefits, region, and **135+ JD tech-stack signals** across **17 proxy-free ATS platforms** or globally (`searchAllCompanies: true` across **699,617 live jobs / 13,763 portals**; supports `ats`, `titleKeywords`, `postedWithinDays`, `minSalaryUsd`, `mustMentionTech`, and `remoteOnly`).
2. **`detect_company_ats`** — Auto-detect which of the **17 ATS platforms** (`ashby`, `greenhouse`, `lever`, `smartrecruiters`, `workday`, `bamboohr`, `recruitee`, `workable`, `personio`, `gem`, `teamtailor`, `pinpoint`, `rippling`, `oracle`, `eightfold`, `breezyhr`, `phenom`) and board slug a company domain, email, or career URL uses, rejecting unverified multi-tenant collisions.
3. **`screen_hiring_signals`** — Return 1-row-per-company B2B hiring intelligence (open role velocity, department mix, remote ratio, median USD salary, visa-friendly count, avg years experience, top benefits, region counts, company profile links, top JD tech stack).

---

## Drop-In Input Aliases

Migrating from another ATS scraper? The Actor accepts common field aliases automatically:
- Company targets: `companies`, `domains`, `slugs`, `urls`, `startUrls`, `companyUrls`, `bulkCompanies`
- Search & caps: `keywords`, `titleKeywords`, `query`, `postedWithinDays`, `maxResults`, `maxItems`, `maxJobsPerCompany`

---

## Frequently Asked Questions (FAQ)

### How many jobs can I scrape on the Apify Free tier?
The Apify Free plan includes `$5/month` in platform credit. With `$0` start fee and `$0.00019` per emitted job (`$0.19 / 1,000`), that covers **26,300+ matched jobs per month** (or **20,000 company hiring summaries** at `$0.25 / 1,000`). Filtered-out jobs and previously seen `onlyNewJobs` records cost `$0`.

### How do Workday and BambooHR boards work?
Pass a company domain (`example.com`), career URL, or explicit slug (`workday:nvidia:wd5:NVIDIAExternalCareerSite` or `bamboohr:yourcompany`). For standard domains, the detector checks public ATS endpoints and career-page embeds automatically. If an enterprise Workday tenant uses a custom site name, passing the Workday career URL or `workday:<tenant>:<wd-host>:<site>` guarantees an exact match.

### How does deduplication and `onlyNewJobs` work?
Input targets are deduplicated automatically across `companies` and `bulkCompanies`. When `onlyNewJobs: true` is enabled, the Actor stores seen `jobId` keys in the named Apify Key-Value Store (`monitorStoreName`, default `ats-jobs-monitor-state`) across scheduled runs, emitting and billing only newly posted roles.

### How do I connect this Actor to Claude Desktop, Cursor, or another MCP client?
Enable Standby mode on Apify (enabled by default), copy your Actor Standby URL, and add `https://<your-actor-standby-url>/mcp` with `Authorization: Bearer <YOUR_APIFY_TOKEN>` to your MCP client config as shown above. The server implements Streamable HTTP MCP (`POST /mcp`).

---

## Supported Sources & Scope

- **Official public ATS career boards across 17 proxy-free platforms:** Ashby, Greenhouse, Lever, SmartRecruiters, Workday, BambooHR, Recruitee, Workable, Personio, Gem, Teamtailor, Pinpoint, Rippling, Oracle Cloud HCM, Eightfold, BreezyHR, and Phenom — plus **4 global R2 indices** (`699,617` live jobs across `13,763` portals via `searchAllCompanies: true`).
- **Deterministic targeting:** Pass company domains, work emails, career URLs, or explicit `ats:slug` identifiers (such as `workday:nvidia:wd5:NVIDIAExternalCareerSite` or `workable:cloudtalk`) for instant zero-probe routing.
- **Built-in token-efficient MCP server:** Streamable HTTP `POST /mcp` (`2025-03-26`, `2025-06-18`, `2024-11-05`) returns compact JSON + `structuredContent` with `readOnlyHint` / `idempotentHint` tool annotations and a smart 25-job default cap so agent contexts stay lean and fast.

## Disclaimer

This Actor is an independent data-integration and intelligence tool developed by RoleSignal. It is **not affiliated with, endorsed by, or sponsored by** Ashby, Greenhouse, Lever, SmartRecruiters, Workday, BambooHR, Recruitee, Workable, Personio, Gem, Teamtailor, Pinpoint, Rippling, or any listed employer.

---

## How to Use B2B Hiring Signals & Tech Stack API (Step-by-Step Tutorial)

1. **Add target companies** — enter any mix of company domains (`stripe.com`), work emails (`ceo@ramp.com`), career URLs, or ATS slugs (`ashby:openai`, `greenhouse:anthropic`, `gem:gem`, `pinpoint:theaccessgroup`), or use the prefilled sample list.
2. **Pick output mode** — leave `summaryMode: false` to extract individual normalized jobs (with USD salaries, remote flags, experience/visa/benefits, region, JD tech signals, and `freshnessStatus`), or set `summaryMode: true` for 1 company-level hiring rollup row (`freshJobs7d`, `freshJobs30d`, `hiringActivityStatus`, `medianSalaryMidUsd`, `visaFriendlyJobs`, company social links).
3. **Filter for fresh roles** — optionally set `postedWithinDays: 30`, `remoteOnly: true`, `minSalaryUsd`, or `onlyNewJobs: true` for scheduled hiring alerts.
4. **Click Start** — runs browserless in Go (`512 MB` default RAM) with verified domain detection across all 17 ATS platforms (or global search across 699,617 live jobs).
5. **Export or connect** — download CSV/JSON/Excel or plug into **n8n, Clay, Make, Zapier, Apify API, or MCP (`/mcp`)**.

## How Much Does It Cost?

- **Start fee:** `$0` (Pay-Per-Event billing with automatic **Bronze, Silver, Gold, Platinum, and Diamond** tier discounts).
- **Free Apify credit (`$5/mo`):** Covers thousands of normalized job records or company hiring rollups every month at `$0` cost.
- **Zero charge on filtered or duplicate roles:** Incremental `onlyNewJobs: true` runs never double-bill previously seen postings.

---

## Related Actors

Explore other fast, browserless Go data & MCP Actors built on the same low-memory architecture:

- **[Google Ads Transparency Scraper & MCP](https://apify.com/spiky_closet/google-ads-transparency-scraper)** — Extract active Google Search, YouTube & Display ads, EU/EEA+TR DSA reach, and B2B ad-spend screening.
- **[Website Tech Stack, GTM Ad Pixels & DNS SaaS Detector](https://apify.com/spiky_closet/tech-stack-ad-pixel-detector)** — Detect 292 unique HTTP & DNS technologies (226 HTTP + 88 TXT/SPF + 10 MX rules), unpack static `gtm.js` containers for ad pixel IDs, and verify 67 unique SaaS tools via DNS TXT.
- **[RoleSignal — B2B Hiring Signals, Tech Stack & Salary API (17 ATS + 699K Index)](https://apify.com/spiky_closet/ats-jobs-hiring-intel)** — Zero-false-positive detection across 17 proxy-free ATS platforms plus 699,617 live jobs across 13,763 indexed portals, salary normalization, velocity deltas & freshness scoring.
- **[Website Contacts, SaaS Pricing & /llms.txt Extractor](https://apify.com/spiky_closet/website-contacts-pricing-intel)** — Extract role-classified business emails, 12+ socials, live `/pricing` tiers, DNS MX/SPF, and `/llms.txt` briefs.
- **[SEC EDGAR Startup Funding (Form D), Insider Buys (Form 4) & 8-K](https://apify.com/spiky_closet/sec-funding-insider-mcp)** — Query official SEC filings with SPV filtering, VWAP insider cluster buys, and `EX-99.1` press releases.
