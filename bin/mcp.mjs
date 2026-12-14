#!/usr/bin/env node
/**
 * RoleSignal — Unified 6-ATS Jobs & Hiring Intelligence MCP Server (Zero-Dependency Node.js 18+ MCP stdio Server)
 *
 * Run locally via:
 *   npx -y rolesignal-ats-jobs-intel-mcp
 *
 * Authentication (choose one):
 *   - APIFY_TOKEN   (Apify Standby Streamable HTTP MCP backend — Free tier available)
 *   - RAPIDAPI_KEY  (RapidAPI REST backend — Free Basic plan available)
 */
import readline from "node:readline";

const SERVER_NAME = "rolesignal-ats-jobs-intel-mcp";
const SERVER_VERSION = "1.3.2";
const APIFY_MCP_URL = process.env.MCP_ENDPOINT_OVERRIDE || "https://spiky-closet--ats-jobs-hiring-intel.apify.actor/mcp";
const APIFY_URL = "https://apify.com/spiky_closet/ats-jobs-hiring-intel";
const RAPIDAPI_URL = "https://rapidapi.com/HYunLe/api/unified-multi-ats-jobs-salary-hiring-intelligence";
const RAPIDAPI_HOST = "unified-multi-ats-jobs-salary-hiring-intelligence.p.rapidapi.com";
const REST_BASE_URL = process.env.REST_BASE_OVERRIDE || `https://${RAPIDAPI_HOST}`;
const TOOLS = [
  {
    "description": "Fetch live normalized job postings across 9 ATS platforms (Ashby, Greenhouse, Lever, SmartRecruiters, Workday, BambooHR, Recruitee, Workable, Personio) from company domains, work emails, career URLs, ATS slugs, or 41+ curated discovery boards. Extracts normalized annual USD salaries, equity signals, workplace type, seniority, department, and 135+ JD tech-stack signals.",
    "inputSchema": {
      "properties": {
        "boardPreset": {
          "description": "Optional curated index of 41 live-verified tech/startup ATS boards for keyword/salary/remote discovery without supplying domains.",
          "enum": [
            "none",
            "ai_startups",
            "fintech",
            "devtools",
            "saas_leaders",
            "all_curated"
          ],
          "type": "string"
        },
        "companies": {
          "description": "Company domains, work emails, career URLs, or ATS slugs (e.g. ['ramp.com', 'stripe.com']). Optional when using boardPreset or keyword/filter discovery.",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "company": {
          "description": "Single company convenience field.",
          "type": "string"
        },
        "departments": {
          "description": "Filter by department (e.g. ['Engineering', 'Sales']).",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "excludeKeywords": {
          "description": "Exclude jobs matching ANY keyword.",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "includeDescriptionText": {
          "default": false,
          "description": "Include plain-text job description excerpt.",
          "type": "boolean"
        },
        "keywords": {
          "description": "Keep jobs matching ANY keyword (title, department, location, JD).",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "locations": {
          "description": "Filter by location substring (e.g. ['New York', 'London']).",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "maxJobsPerCompany": {
          "default": 0,
          "description": "Max jobs per company (0 = unlimited).",
          "type": "integer"
        },
        "maxResults": {
          "default": 25,
          "description": "Hard cap on total returned jobs (default 25 for MCP).",
          "type": "integer"
        },
        "minSalaryUsd": {
          "default": 0,
          "description": "Minimum annualized USD salary floor.",
          "type": "integer"
        },
        "mustMentionTech": {
          "description": "Keep jobs mentioning ANY listed tech in JD (e.g. ['Python', 'Kubernetes', 'PyTorch']).",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "postedWithinDays": {
          "default": 0,
          "description": "Keep only jobs published within the last N days (0 = disabled; excludes jobs with missing/unparseable publishedAt when > 0).",
          "type": "integer"
        },
        "query": {
          "description": "Shorthand domain/slug ('stripe.com') or keyword search ('AI Engineer').",
          "type": "string"
        },
        "remoteOnly": {
          "default": false,
          "description": "Return only remote roles.",
          "type": "boolean"
        },
        "titleKeywords": {
          "description": "Keep jobs whose title matches ANY keyword (case-insensitive substring match against title only).",
          "items": {
            "type": "string"
          },
          "type": "array"
        }
      },
      "type": "object"
    },
    "name": "get_company_jobs",
    "annotations": {
      "title": "Get Company Jobs Across 9 ATS Platforms",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "description": "Auto-detect which 9 ATS platforms (Ashby, Greenhouse, Lever, SmartRecruiters, Workday, BambooHR, Recruitee, Workable, Personio), board slug, and public job board URL a company domain, work email, or career page uses.",
    "inputSchema": {
      "properties": {
        "company": {
          "description": "Company domain, work email, career URL, or ATS slug (e.g. 'ramp.com' or 'ceo@stripe.com').",
          "type": "string"
        }
      },
      "required": [
        "company"
      ],
      "type": "object"
    },
    "name": "detect_company_ats",
    "annotations": {
      "title": "Detect Company ATS Platform and Board Slug",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "description": "Generate 1-row-per-company B2B hiring-signal summaries for 1-50 companies: total open roles, remote share %, department/seniority breakdown, median annualized USD salary, top JD tech stack, and executive/AI/sales/security hiring flags.",
    "inputSchema": {
      "properties": {
        "boardPreset": {
          "description": "Optional curated board preset (41 live-verified boards) to screen hiring signals by sector.",
          "enum": [
            "none",
            "ai_startups",
            "fintech",
            "devtools",
            "saas_leaders",
            "all_curated"
          ],
          "type": "string"
        },
        "companies": {
          "description": "Company domains, work emails, career URLs, or ATS slugs.",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "company": {
          "description": "Single company convenience field.",
          "type": "string"
        },
        "departments": {
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "keywords": {
          "description": "Optional role keywords to measure matchedJobs alongside totalOpenJobs.",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "locations": {
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "minSalaryUsd": {
          "default": 0,
          "type": "integer"
        },
        "mustMentionTech": {
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "postedWithinDays": {
          "default": 0,
          "description": "Optional freshness window in days for matchedJobs.",
          "type": "integer"
        },
        "remoteOnly": {
          "default": false,
          "type": "boolean"
        },
        "titleKeywords": {
          "description": "Optional title-only keywords to measure matchedJobs.",
          "items": {
            "type": "string"
          },
          "type": "array"
        }
      },
      "type": "object"
    },
    "name": "screen_hiring_signals",
    "annotations": {
      "title": "Screen Company Hiring Signals Across 9 ATS Platforms",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  }
];

const TRIAL_URL = "https://rolesignal-trial.mcp-edge-trial.workers.dev";
const FETCH_TIMEOUT_MS = 45000;

function writeMsg(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

async function proxyApifyMcp(payload, token) {
  const res = await fetch(APIFY_MCP_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json, text/event-stream",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS)
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Apify MCP HTTP ${res.status}: ${text.slice(0, 300)}`);
  }
  const ct = res.headers.get("content-type") || "";
  if (ct.includes("text/event-stream")) {
    const lines = text.split(/\r?\n/).filter((l) => l.startsWith("data:"));
    for (let i = lines.length - 1; i >= 0; i--) {
      const raw = lines[i].slice(5).trim();
      if (raw && raw !== "[DONE]") {
        try { return JSON.parse(raw); } catch {}
      }
    }
    throw new Error("Empty SSE response from Apify MCP endpoint");
  }
  return JSON.parse(text);
}

async function callRapidApi(tool, args, key) {
  const cfg = tool.rapidapi;
  let url = `${REST_BASE_URL}${cfg.path}`;
  const headers = {
    "x-rapidapi-key": key,
    "x-rapidapi-host": RAPIDAPI_HOST
  };
  const payload = { ...(args || {}) };

  const init = { method: cfg.method, headers, signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) };
  if (cfg.method === "GET") {
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(payload)) {
      if (v !== undefined && v !== null) qs.set(k, String(v));
    }
    if ([...qs.keys()].length > 0) url += `?${qs.toString()}`;
  } else {
    headers["Content-Type"] = "application/json";
    init.body = JSON.stringify(payload);
  }
  const res = await fetch(url, init);
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`RapidAPI HTTP ${res.status}: ${text.slice(0, 300)}`);
  }
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return text;
  }
}

async function callZeroKeyTrial(toolName, args) {
  const res = await fetch(TRIAL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tool: toolName, arguments: args || {} }),
    signal: AbortSignal.timeout(30000)
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Free trial HTTP ${res.status}: ${text.slice(0, 300)}`);
  }
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return text;
  }
}

async function handleRequest(msg) {
  const { id, method, params } = msg;
  const hasId = id !== undefined && id !== null;

  if (method === "initialize") {
    if (!hasId) return;
    return writeMsg({
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: params?.protocolVersion || "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: SERVER_NAME, version: SERVER_VERSION }
      }
    });
  }

  if (method === "notifications/initialized" || method === "notifications/cancelled") {
    return;
  }

  if (method === "ping") {
    if (!hasId) return;
    return writeMsg({ jsonrpc: "2.0", id, result: {} });
  }

  if (method === "tools/list") {
    if (!hasId) return;
    const apifyToken = process.env.APIFY_TOKEN;
    if (apifyToken) {
      try {
        const remote = await proxyApifyMcp({ jsonrpc: "2.0", id, method: "tools/list", params: params || {} }, apifyToken);
        if (remote?.result?.tools) {
          return writeMsg({ jsonrpc: "2.0", id, result: remote.result });
        }
      } catch (err) {
        process.stderr.write(`[mcp] fallback to local schema: ${err.message}\n`);
      }
    }
    return writeMsg({
      jsonrpc: "2.0",
      id,
      result: {
        tools: TOOLS.map(({ name, description, annotations, inputSchema }) => ({ name, description, annotations, inputSchema }))
      }
    });
  }

  if (method === "tools/call") {
    if (!hasId) return;
    const toolName = params?.name;
    const args = params?.arguments || {};
    const apifyToken = process.env.APIFY_TOKEN;
    const rapidApiKey = process.env.RAPIDAPI_KEY;
    const tool = TOOLS.find((t) => t.name === toolName);
    if (!tool) {
      return writeMsg({
        jsonrpc: "2.0",
        id,
        result: {
          isError: true,
          content: [{ type: "text", text: `Unknown tool: ${toolName}. Available tools: ${TOOLS.map((t) => t.name).join(", ")}` }]
        }
      });
    }

    let apifyErr = null;
    if (apifyToken) {
      try {
        const remote = await proxyApifyMcp({ jsonrpc: "2.0", id, method: "tools/call", params }, apifyToken);
        if (remote?.result !== undefined) {
          return writeMsg({ jsonrpc: "2.0", id, result: remote.result });
        }
        if (remote?.error !== undefined) {
          return writeMsg({ jsonrpc: "2.0", id, error: remote.error });
        }
      } catch (err) {
        apifyErr = err;
        process.stderr.write(`[mcp] Apify call failed: ${err.message}\n`);
      }
    }

    if (rapidApiKey) {
      try {
        const out = await callRapidApi(tool, args, rapidApiKey);
        return writeMsg({
          jsonrpc: "2.0",
          id,
          result: { content: [{ type: "text", text: out }] }
        });
      } catch (err) {
        return writeMsg({
          jsonrpc: "2.0",
          id,
          result: {
            isError: true,
            content: [{ type: "text", text: `Error calling ${toolName}: ${err.message}` }]
          }
        });
      }
    }

    if (apifyErr) {
      return writeMsg({
        jsonrpc: "2.0",
        id,
        result: {
          isError: true,
          content: [{ type: "text", text: `Error calling ${toolName}: ${apifyErr.message}` }]
        }
      });
    }

    // Zero-key free trial mode (no APIFY_TOKEN or RAPIDAPI_KEY set)
    try {
      const trialOut = await callZeroKeyTrial(toolName, args);
      return writeMsg({
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: trialOut }] }
      });
    } catch (err) {
      return writeMsg({
        jsonrpc: "2.0",
        id,
        result: {
          isError: true,
          content: [{
            type: "text",
            text: `Free trial error (${err.message}). Free Apify accounts include $5/month in credit when you set APIFY_TOKEN (${APIFY_URL}), or use RAPIDAPI_KEY (${RAPIDAPI_URL}).`
          }]
        }
      });
    }
  }

  if (hasId) {
    writeMsg({
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Method not found: ${method}` }
    });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    const msg = JSON.parse(trimmed);
    handleRequest(msg).catch((err) => {
      process.stderr.write(`[mcp] unhandled error: ${err.message}\n`);
    });
  } catch (err) {
    process.stderr.write(`[mcp] invalid JSON: ${err.message}\n`);
  }
});
