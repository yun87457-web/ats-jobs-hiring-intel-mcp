# n8n-nodes-rolesignal-ats-jobs

Official n8n community node for **RoleSignal** — Unified 6-ATS Jobs, Salary Benchmarks & JD Tech Signals API.

## Installation

In n8n, open **Settings → Community Nodes → Install** and enter:

```
n8n-nodes-rolesignal-ats-jobs
```

## Credentials

1. Subscribe to the free Basic plan on RapidAPI (`unified-multi-ats-jobs-salary-hiring-intelligence`).
2. In n8n, create a **RoleSignal RapidAPI** credential and paste your `x-rapidapi-key`.

## Operations

- **Screen Hiring Signals (`POST /screen`)**: Auto-detect Ashby, Greenhouse, Lever, SmartRecruiters, Workday, and BambooHR boards and return open job counts, median USD salaries, and JD tech signals.

## Links

- GitHub & Ready-to-Import n8n Template: https://github.com/yun87457-web/ats-jobs-hiring-intel-mcp
