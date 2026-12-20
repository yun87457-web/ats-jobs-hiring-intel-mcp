![Cover](./cover.png)

# Unified 9-ATS Jobs, Salary & Hiring Intelligence — REST API & MCP Server

[![yun87457-web/ats-jobs-hiring-intel-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/ats-jobs-hiring-intel-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/ats-jobs-hiring-intel-mcp)
[![Listed on mcpservers.org](https://mcpservers.org/badge.svg)](https://mcpservers.org/servers/yun87457-web/ats-jobs-hiring-intel-mcp)

Extract normalized job postings, parsed USD salary & equity ranges, workplace types (`remote`, `hybrid`, `onsite`), and `135+` JD tech-stack hiring signals across **Ashby, Greenhouse, Lever, SmartRecruiters, Workday, BambooHR, Recruitee, Workable, and Personio** from any company domain or work email.

> **Video Walkthroughs:** [9-ATS Jobs API Overview](https://youtu.be/UUYPICzVIDs) · [Ashby](https://youtu.be/4caN94VVM1w) · [Greenhouse](https://youtu.be/E3zxvfNw-60) · [Lever](https://youtu.be/V41DLobUFlM) · [Workday](https://youtu.be/JeX31IeZ5_M)

### Job Freshness Buckets, Workday Upper-Bound Hardening & Truncation Transparency (`v1.1.4`)
- **Filter out ghost-job boards:** Every job record emits `postedDaysAgo`, `freshnessStatus` (`active_7d` | `recent_30d` | `aged_30plus` | `aged_90d` | `stale` | `unknown`), and a deterministic `jobFingerprint` (16-hex SHA-256 of `company|title|dept|location`) so longitudinal pipelines can flag bumped/republished reqs even when `publishedAt` resets.
- **Workday dedupe & `30+` date hardening:** Keys primarily on `externalPath` (preserving multi-location/repost suffixes like `JR2030393-1`), stores digit-validated `bulletFields` separately as `requisitionId` (rejecting non-ID strings like `"Full time"`), and keeps `"Posted 30+ Days Ago"` in `postedAtUpperBound` / `postedDateIsUpperBound: true` (`aged_30plus`) so evergreen roles never pollute `freshJobs30d`.
- **Summary denominator & truncation transparency:** Company summaries (`summaryMode: true` / `/screen`) expose `boardTotalJobs`, `isTruncated`, `salaryCoveragePct`, `freshJobs7d`, `freshJobs30d`, `newestJobDaysAgo`, `hiringActivityStatus`, and `boardMatchConfidence` (`high` | `medium` | `none`, `0.00–1.00`).

### Recent Updates (v1.3.1)
- Expanded coverage from 6 to 9 ATS platforms by adding Recruitee, Workable, and Personio alongside Ashby, Greenhouse, Lever, SmartRecruiters, Workday, and BambooHR.
- Eliminated duplicate HTTP fetches during ATS detection by reusing the initial probe payload.
- Added curated `boardPreset` lists (`ai_startups`, `fintech`, `devtools`, `saas_leaders`, `all_curated`) and automatic keyword discovery when no company list is passed.
- Free Apify accounts include $5/month in credit with `APIFY_TOKEN` (up to 5,000 jobs/month).
- Run locally via `npx -y rolesignal-ats-jobs-intel-mcp`.

## Access & Pricing Options (Self-Serve API or Managed Weekly Feed)

| Option | Best For | Pricing | Link |
|---|---|---|---|
| **Apify Store (Batch + Standby MCP)** | Pay-as-you-go scraping, n8n/Clay, Claude/Cursor MCP | **$0 start fee**, `$1.00 / 1,000 jobs` (`5,000 free jobs/mo` on free tier) | [Run on Apify](https://apify.com/spiky_closet/ats-jobs-hiring-intel) |
| **RapidAPI Hub (REST API)** | Direct HTTP integration without Apify account | Free Basic plan + monthly REST tiers | [Open RapidAPI](https://rapidapi.com/HYunLe/api/unified-multi-ats-jobs-salary-hiring-intelligence) |
| **Managed Weekly Hiring Signal Feed** | Recruiting agencies, RevOps & outbound teams wanting zero-setup alerts | **$49 / month** (track 50 target accounts across 9 ATS boards: new roles, USD salary shifts, JD tech signals via CSV/Slack) | [Request Free 10-Account Sample](mailto:hle62065@gmail.com?subject=RoleSignal%20Weekly%20Hiring%20Signal%20Feed%20%28%2449%2Fmo%29&body=Hi%2C%0A%0APlease%20send%20a%20free%20sample%209-ATS%20hiring%20%26%20salary%20CSV%20for%20these%20target%20companies%3A%0A1.%20%0A2.%20%0A3.%20%0A%0ADelivery%20preference%20(Email%20CSV%20%2F%20Slack%20webhook)%3A%20) |
| **Official MCP Registry** | Version-pinned MCP installs | `io.github.yun87457-web/ats-jobs-hiring-intel-mcp` | `npx -y rolesignal-ats-jobs-intel-mcp` |

## Verified Performance (50-Company Batch Benchmark)

- **50 mixed companies (`summaryMode: true`):** `42.42 s` runtime, `113.3 MB` peak RAM, `0` errors, automatic deduplication, word-boundary keyword exclusions, and `$0` billing on unfound/non-ATS domains.

## MCP Tools (Streamable HTTP)

Endpoint: `https://spiky-closet--ats-jobs-hiring-intel.apify.actor/mcp`

| Tool | Description |
|---|---|
| `detect_company_ats` | Auto-detect which of the 9 ATS platforms a company uses from a domain or work email (`<400 ms`). |
| `get_company_jobs` | Fetch and filter open roles by `titleKeywords`, `keywords`, `excludeKeywords`, `remoteOnly`, `minSalaryUsd`, `postedWithinDays`, and `mustMentionTech`. |
| `screen_hiring_signals` | Batch score multiple companies by open role count, median USD salary, remote share, department mix, and top tech stack signals. |

## Claude Desktop / Cursor MCP Configuration

```json
{
  "mcpServers": {
    "ats-jobs-hiring-intel": {
      "url": "https://spiky-closet--ats-jobs-hiring-intel.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

## REST Quick Start (cURL)

```bash
curl -s -X POST "https://unified-multi-ats-jobs-salary-hiring-intelligence.p.rapidapi.com/screen" \
  -H "x-rapidapi-key: YOUR_RAPIDAPI_KEY" \
  -H "x-rapidapi-host: unified-multi-ats-jobs-salary-hiring-intelligence.p.rapidapi.com" \
  -H "Content-Type: application/json" \
  -d '{"companies": ["ramp.com", "datadoghq.com", "stripe.com"]}'
```

## Free n8n Workflow Template

Import the ready-to-run workflow (**Weekly 9-ATS Hiring Velocity, Salary & JD Tech Signal Monitor**): [`n8n-template.json`](./n8n-template.json)

1. Download [`n8n-template.json`](./n8n-template.json) and click **Import from File** in n8n.
2. Add a Generic Header Auth credential (`x-rapidapi-key`) using your free RapidAPI key.
3. Replace the sample domain list and connect your Slack channel.

## Ready-to-Run Presets (Apify Public Tasks)
- [Ashby Job Board, Salary & Tech Stack Scraper](https://apify.com/spiky_closet/ats-jobs-hiring-intel/examples/ashby-job-board-salary-scraper)
- [Greenhouse Careers, Salary & Hiring Signal Scraper](https://apify.com/spiky_closet/ats-jobs-hiring-intel/examples/greenhouse-careers-hiring-scraper)
- [Multi-ATS Company Hiring Velocity & Tech Summary](https://apify.com/spiky_closet/ats-jobs-hiring-intel/examples/multi-ats-hiring-velocity-summary)
## Live Interactive Top-100 Benchmark (Nov 2026)

Explore our live open dataset of **81 active AI, DevTools & Fintech startup ATS boards (`9,556` live open roles)** scraped in `11.85s`:
- **Interactive Web Explorer:** https://yun87457-web.github.io/ats-jobs-hiring-intel-mcp/
- **Open Downloads (MIT):** [`benchmarks/top-100-nov-2026.csv`](./benchmarks/top-100-nov-2026.csv) · [`benchmarks/top-100-nov-2026.json`](./benchmarks/top-100-nov-2026.json)
- **Key Findings:** Ashby leads Greenhouse (`46` vs `31`) among modern AI/Dev startups; `74/81` (`91%`) publish USD salary bands (Anthropic `$335k` median vs OpenAI `$323k` median).

## Install & Run Locally (Stdio MCP Server — Zero Dependencies)

Run directly in Claude Desktop, Cursor, Windsurf, or Cline using Node.js 18+ (supports either `APIFY_TOKEN` or `RAPIDAPI_KEY`):

```bash
npx -y rolesignal-ats-jobs-intel-mcp
```

```json
{
  "mcpServers": {
    "ats-jobs-hiring-intel": {
      "command": "npx",
      "args": ["-y", "rolesignal-ats-jobs-intel-mcp"],
      "env": { "RAPIDAPI_KEY": "YOUR_FREE_RAPIDAPI_KEY" }
    }
  }
}
```

## No-Code Recipes (n8n, Make.com & Clay)

- **n8n Workflow JSON:** [`n8n-template.json`](./n8n-template.json) (and community node scaffold in [`n8n-community-node/`](./n8n-community-node/))
- **Clay HTTP Enrichment:** [`integrations/clay-http-enrichment.json`](./integrations/clay-http-enrichment.json)
- **Make.com HTTP Module:** [`integrations/make-http-module.json`](./integrations/make-http-module.json)
