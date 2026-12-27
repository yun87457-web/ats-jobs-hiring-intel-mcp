# n8n-nodes-rolesignal-ats-jobs

n8n community node for detecting which of 17 applicant tracking systems a company runs and querying normalized open jobs, salary bands, and tech mentions.

## Operations

Detect Company ATS checks domains, slugs, work emails, or names across 17 ATS platforms. Search Jobs queries specific companies or the global multi ATS index with title, location, department, remote, YC, salary, and tech stack filters. Screen Companies summarizes hiring activity across up to 10 targets in one call.

## Setup

Install `n8n-nodes-rolesignal-ats-jobs` from Settings and then Community Nodes in n8n. Get a free RapidAPI key on [ATS Hiring Signals RoleSignal on RapidAPI](https://rapidapi.com/HYunLe/api/unified-multi-ats-jobs-salary-hiring-intelligence). Add your key in the credential panel and save to run a live detection check on Stripe.

## AI Agent Support

`usableAsTool` is enabled so n8n AI Agent nodes can detect ATS platforms and filter open jobs natively.

## License

MIT
