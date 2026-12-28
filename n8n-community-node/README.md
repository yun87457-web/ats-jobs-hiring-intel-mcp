# n8n-nodes-rolesignal-ats-jobs

n8n community node for detecting which of 17 applicant tracking systems a company uses and querying normalized open jobs, salary bands, and JD tech signals via RapidAPI.

## Installation

Install `n8n-nodes-rolesignal-ats-jobs` in n8n under **Settings → Community Nodes → Install**.

For self-hosted npm installations:

```bash
npm install n8n-nodes-rolesignal-ats-jobs
```

## Credentials

1. Subscribe to [ATS Hiring Signals (RoleSignal) on RapidAPI](https://rapidapi.com/HYunLe/api/unified-multi-ats-jobs-salary-hiring-intelligence) (the free plan includes monthly trial calls).
2. Copy your RapidAPI key.
3. In n8n, create a new **ATS Hiring Signals (RoleSignal) API** credential (`roleSignalApi`), paste your **RapidAPI Key**, and click **Save**.
4. Saving verifies the connection with a live `GET /detect?company=stripe.com` check.

The credential automatically attaches `x-rapidapi-key` and `x-rapidapi-host: unified-multi-ats-jobs-salary-hiring-intelligence.p.rapidapi.com` headers.

## Operations & Parameters

| Operation | Endpoint | Description |
| :--- | :--- | :--- |
| **Detect Company ATS** (`detect`) | `GET /detect` | Identify which of 17 ATS platforms a company runs and return its board URL and API endpoint. |
| **Screen Companies** (`screen`) | `POST /screen` | Batch summarize open roles and hiring signals across up to 10 companies. |
| **Search Jobs** (`jobs`) | `POST /jobs` | Search normalized open jobs across specific companies or the global multi-ATS index. |

### 1. Detect Company ATS

| Parameter | Required | Default | Description |
| :--- | :--- | :--- | :--- |
| **Company** | Yes | `stripe.com` | Company domain, slug, work email, or name to detect. |

### 2. Screen Companies

| Parameter | Required | Default | Description |
| :--- | :--- | :--- | :--- |
| **Companies** | Yes | `ramp.com, datadoghq.com` | Comma-separated company domains or names (up to 10 per call). |

Additional Fields (`screenOptions`):

| Field | Default | Description |
| :--- | :--- | :--- |
| **ATS Platforms** (`platforms`) | `""` | Optional comma-separated ATS filter (for example, `greenhouse, ashby, lever`). |
| **Board Region** (`boardRegion`) | `all` | Regional ATS career board filter: `all` (All Regions), `eu` (EU Boards), or `us` (US Boards). |
| **Remote Only** (`remoteOnly`) | `false` | Return only remote positions. |
| **Title Keywords** (`titleKeywords`) | `""` | Optional comma-separated job title keywords (for example, `engineer, sales`). |

### 3. Search Jobs

No top-level parameter is strictly required; supply **Companies** or enable **Search All Companies** in **Additional Fields** (`jobsOptions`).

| Field | Default | Description |
| :--- | :--- | :--- |
| **ATS Platforms** (`platforms`) | `""` | Optional comma-separated ATS filter (for example, `greenhouse, ashby, lever`). |
| **Board Region** (`boardRegion`) | `all` | Regional ATS career board filter: `all` (All Regions), `eu` (EU Boards), or `us` (US Boards). |
| **Companies** (`companies`) | `""` | Comma-separated company domains or names (for example, `ramp.com, stripe.com`). |
| **Departments** (`departments`) | `""` | Optional comma-separated department filters. |
| **Exclude Keywords** (`excludeKeywords`) | `""` | Optional comma-separated title keywords to exclude. |
| **Include Description** (`includeDescription`) | `false` | Whether to include full job description text. |
| **Locations** (`locations`) | `""` | Optional comma-separated locations (for example, `San Francisco, London`). |
| **Max Items** (`maxItems`) | `25` | Maximum number of jobs to return (`1`–`100`). |
| **Max Jobs Per Company** (`maxJobsPerCompany`) | `0` | Optional per-company cap (`0` disables the cap). |
| **Min Salary (USD)** (`minSalaryUsd`) | `0` | Optional minimum annual salary in USD (`0` disables the filter). |
| **Must Mention Tech** (`mustMentionTech`) | `""` | Optional comma-separated tech keywords required in job descriptions. |
| **Posted Within Days** (`postedWithinDays`) | `0` | Optional recency window in days (`0` disables the filter). |
| **Remote Only** (`remoteOnly`) | `false` | Whether to return only remote positions. |
| **Search All Companies** (`searchAllCompanies`) | `false` | Query across the global multi-ATS job index instead of specific companies. |
| **Title Keywords** (`titleKeywords`) | `""` | Optional comma-separated job title keywords (for example, `engineer, sales`). |
| **YC Companies Only** (`ycOnly`) | `false` | Filter results to Y Combinator companies. |

Comma-separated fields are trimmed and split into JSON arrays automatically. Boolean and numeric filters at `0` / `false` (and `Board Region: all`) are omitted from the request body except `includeDescription` and `maxItems`.

## Worked Examples

### Example 1: Search Jobs (`stripe.com`)

Parameters:

| Parameter | Value |
| :--- | :--- |
| **Operation** | `Search Jobs` |
| **Additional Fields → Companies** | `stripe.com` |
| **Additional Fields → Include Description** | `false` |
| **Additional Fields → Max Items** | `2` |

Abbreviated JSON output (trimmed from a live `POST /jobs` response):

```json
{
  "count": 2,
  "items": [
    {
      "recordType": "job",
      "jobId": "greenhouse:stripe:8332467",
      "nativeId": "8332467",
      "ats": "greenhouse",
      "companySlug": "stripe",
      "companyName": "Stripe",
      "companyDomain": "stripe.com",
      "companyIndustry": "Fintech",
      "companyEmployeeCount": 8000,
      "companyHqCountry": "US",
      "companyYcBatch": "Summer 2009",
      "title": "Account Executive, AI Sales",
      "normalizedDepartment": "AI/ML & Data",
      "location": "San Francisco, CA",
      "locations": ["San Francisco, CA", "US"],
      "workplaceType": "onsite",
      "isRemote": false,
      "seniority": "mid",
      "hasEquity": false,
      "techStack": ["Anthropic", "OpenAI", "Stripe"],
      "yearsExperienceMin": 8,
      "educationFormRequirement": "education_required",
      "countryCode": "US",
      "region": "NA",
      "jobUrl": "https://stripe.com/jobs/search?gh_jid=8332467",
      "publishedAt": "2026-11-06T15:32:55Z",
      "updatedAt": "2026-12-15T22:31:50Z",
      "postedDaysAgo": 50,
      "freshnessStatus": "aged_90d",
      "descriptionSnippet": "Who we are\nAbout Stripe\nStripe is a financial infrastructure platform for businesses...",
      "scrapedAt": "2026-12-26T21:45:10Z"
    }
  ]
}
```

### Example 2: Detect Company ATS (`stripe.com`)

Parameters:

| Parameter | Value |
| :--- | :--- |
| **Operation** | `Detect Company ATS` |
| **Company** | `stripe.com` |

Sample JSON output (from a live `GET /detect?company=stripe.com` response):

```json
{
  "input": "stripe.com",
  "companyName": "Stripe",
  "companyDomain": "stripe.com",
  "platform": "greenhouse",
  "slug": "stripe",
  "boardUrl": "https://boards.greenhouse.io/stripe",
  "apiUrl": "https://boards-api.greenhouse.io/v1/boards/stripe/jobs?content=true&pay_transparency=true",
  "detectedVia": "probe",
  "jobCountHint": 721,
  "detected": true,
  "latencyMs": 5204
}
```

`Search Jobs` returns `{ count, items }`. Use n8n's **Split Out** node on `items` to process one job per workflow item.

## Error Handling

- `401` / `403`: Checks that your RapidAPI key is valid and actively subscribed to ATS Hiring Signals (RoleSignal).
- `429`: Indicates RapidAPI rate limit or monthly quota exhaustion.
- Enable **Continue On Fail** in node settings to emit `{ "error": "..." }` instead of stopping the workflow.

## AI Agent Support

`usableAsTool: true` is enabled so n8n AI Agent nodes can detect ATS platforms, screen target accounts, and search open jobs natively.

## Compatibility

- n8n Nodes API Version: `1` (`strict: true`)
- Node Name: `roleSignal` (`ATS Hiring Signals (RoleSignal)`)
- Credential Name: `roleSignalApi` (`ATS Hiring Signals (RoleSignal) API`)
- Source Repository: [yun87457-web/ats-jobs-hiring-intel-mcp](https://github.com/yun87457-web/ats-jobs-hiring-intel-mcp)

## License

MIT
