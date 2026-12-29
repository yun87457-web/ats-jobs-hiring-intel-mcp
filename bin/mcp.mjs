#!/usr/bin/env node
/**
 * RoleSignal — Unified 17-ATS Jobs, 699K+ Global Index & Hiring Intelligence MCP Server (Zero-Dependency Node.js 18+ MCP stdio Server)
 *
 * Run locally via:
 *   npx -y rolesignal-ats-jobs-intel-mcp
 *
 * Authentication (choose one):
 *   - APIFY_TOKEN   (Apify Standby Streamable HTTP MCP backend — Free tier available)
 *   - RAPIDAPI_KEY  (RapidAPI REST backend — Free Basic plan available)
 */
import { readFileSync } from "node:fs";
import readline from "node:readline";

const SERVER_NAME = "rolesignal-ats-jobs-intel-mcp";
const SERVER_VERSION = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version;
const APIFY_MCP_URL = process.env.MCP_ENDPOINT_OVERRIDE || "https://spiky-closet--ats-jobs-hiring-intel.apify.actor/mcp";
const APIFY_URL = "https://apify.com/spiky_closet/ats-jobs-hiring-intel";
const RAPIDAPI_URL = "https://rapidapi.com/HYunLe/api/unified-multi-ats-jobs-salary-hiring-intelligence";
const RAPIDAPI_HOST = "unified-multi-ats-jobs-salary-hiring-intelligence.p.rapidapi.com";
const REST_BASE_URL = process.env.REST_BASE_OVERRIDE || `https://${RAPIDAPI_HOST}`;
const TOOLS = [
  {
    "description": "Fetch individual, normalized job postings (one row per open role) across 17 proxy-free ATS platforms (Ashby, Greenhouse, Lever, SmartRecruiters, Workday, BambooHR, Recruitee, Workable, Personio, Gem, Teamtailor, Pinpoint, Rippling, Oracle Cloud HCM, Eightfold, BreezyHR, Phenom) from company domains, work emails, career URLs, ATS slugs, 41+ curated boards, or the global 699K+ job 4-R2 index (set searchAllCompanies=true). Each row includes normalized annual USD salary, equity, workplace type, seniority, department, location, apply URL, and 135+ JD tech-stack tags. Pagination & defaults: maxResults=25 (hard cap on total returned jobs; no cursor pagination — narrow with titleKeywords, locations, departments, ats, or postedWithinDays), maxJobsPerCompany=0 (unlimited per company), minSalaryUsd=0, postedWithinDays=0 (disabled), remoteOnly=false, includeDescription=false, includeDescriptionText=false. Disambiguation: Choose get_company_jobs when you need individual job listings, apply links, titles, or per-role salaries. Do NOT use it for company-level rollups — call screen_hiring_signals for 1 aggregated summary row per company (total open roles, remote share %, median salary, hiring velocity, tech mix). Call detect_company_ats when you only need to resolve a company's ATS platform and board URL. Auth & cost: APIFY_TOKEN ($0 start fee, $5/mo free credit, $0.19/1K Free / $0.14/1K Gold+, $0 on filtered rows), RAPIDAPI_KEY, or omit both for the rate-limited zero-key free trial. Errors: Returns isError=true on invalid input/unknown ats values, upstream HTTP errors, or 45s timeouts.",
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
          "minimum": 1,
          "type": "integer",
          "description": "Hard cap on total returned job rows (default 25; no cursor pagination — refine filters or raise maxResults for larger slices)."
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
        },
        "searchAllCompanies": {
          "type": "boolean",
          "default": false,
          "description": "Search all 699K+ live jobs across the 4 global R2 indices (workday, greenhouse, ashby, lever) with no company list required."
        },
        "ats": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "ashby",
              "greenhouse",
              "lever",
              "smartrecruiters",
              "workday",
              "bamboohr",
              "recruitee",
              "workable",
              "personio",
              "gem",
              "teamtailor",
              "pinpoint",
              "rippling",
              "oracle",
              "eightfold",
              "breezyhr",
              "phenom"
            ]
          },
          "description": "Strict validated filter across 17 canonical ATS names (global search supports lever, ashby, greenhouse, workday)."
        },
        "platforms": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "ashby",
              "greenhouse",
              "lever",
              "smartrecruiters",
              "workday",
              "bamboohr",
              "recruitee",
              "workable",
              "personio",
              "gem",
              "teamtailor",
              "pinpoint",
              "rippling",
              "oracle",
              "eightfold",
              "breezyhr",
              "phenom"
            ]
          },
          "description": "Alias for ats."
        },
        "includeDescription": {
          "type": "boolean",
          "default": false,
          "description": "Include plain-text job description excerpt (preferred alias for includeDescriptionText)."
        }
      },
      "type": "object"
    },
    "name": "get_company_jobs",
    "rapidapi": {
      "method": "POST",
      "path": "/jobs"
    },
    "annotations": {
      "title": "Get Individual Job Postings Across 17 ATS Platforms",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "required": [
        "count",
        "jobs"
      ],
      "properties": {
        "count": {
          "type": "integer",
          "description": "Number of normalized job postings returned in jobs."
        },
        "jobs": {
          "type": "array",
          "description": "Matching normalized job postings.",
          "items": {
            "type": "object",
            "properties": {
              "recordType": {
                "type": "string"
              },
              "status": {
                "type": "string"
              },
              "jobId": {
                "type": "string"
              },
              "nativeId": {
                "type": "string"
              },
              "internalJobId": {
                "type": "string"
              },
              "requisitionId": {
                "type": "string"
              },
              "jobFingerprint": {
                "type": "string"
              },
              "ats": {
                "type": "string"
              },
              "companySlug": {
                "type": "string"
              },
              "companyName": {
                "type": "string"
              },
              "companyDomain": {
                "type": "string"
              },
              "title": {
                "type": "string"
              },
              "department": {
                "type": "string"
              },
              "departments": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "normalizedDepartment": {
                "type": "string"
              },
              "team": {
                "type": "string"
              },
              "location": {
                "type": "string"
              },
              "locations": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "workplaceType": {
                "type": "string"
              },
              "isRemote": {
                "type": "boolean"
              },
              "employmentType": {
                "type": "string"
              },
              "seniority": {
                "type": "string"
              },
              "salaryMin": {
                "type": "number"
              },
              "salaryMax": {
                "type": "number"
              },
              "hourlyMin": {
                "type": "number"
              },
              "hourlyMax": {
                "type": "number"
              },
              "salaryCurrency": {
                "type": "string"
              },
              "salaryPeriod": {
                "type": "string"
              },
              "salaryAnnualMinUsd": {
                "type": "number"
              },
              "salaryAnnualMaxUsd": {
                "type": "number"
              },
              "salaryRaw": {
                "type": "string"
              },
              "salarySource": {
                "type": "string"
              },
              "hasEquity": {
                "type": "boolean"
              },
              "equityType": {
                "type": "string"
              },
              "hasBonus": {
                "type": "boolean"
              },
              "hasCommission": {
                "type": "boolean"
              },
              "techStack": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "techCategories": {
                "type": "object"
              },
              "benefitsSignals": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "countryCode": {
                "type": "string"
              },
              "region": {
                "type": "string"
              },
              "applyPlatform": {
                "type": "string"
              },
              "jobUrl": {
                "type": "string"
              },
              "applyUrl": {
                "type": "string"
              },
              "publishedAt": {
                "type": "string"
              },
              "updatedAt": {
                "type": "string"
              },
              "postedDaysAgo": {
                "type": "integer"
              },
              "freshnessStatus": {
                "type": "string"
              },
              "descriptionSnippet": {
                "type": "string"
              },
              "scrapedAt": {
                "type": "string"
              },
              "boardRegion": {
                "type": "string"
              }
            }
          }
        },
        "perAtsStats": {
          "type": "array",
          "items": {
            "type": "object"
          }
        },
        "partial": {
          "type": "boolean"
        },
        "timedOutAts": {
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      }
    }
  },
  {
    "description": "Auto-detect which of 17 proxy-free ATS platforms (Ashby, Greenhouse, Lever, SmartRecruiters, Workday, BambooHR, Recruitee, Workable, Personio, Gem, Teamtailor, Pinpoint, Rippling, Oracle Cloud HCM, Eightfold, BreezyHR, Phenom), board slug, and public job board URL a company domain, work email, or career page uses. Rejects unverified multi-tenant slug collisions to minimize false positives. Disambiguation: Choose detect_company_ats only to resolve a company's ATS provider and board URL without downloading job postings. Call get_company_jobs for individual open roles, or screen_hiring_signals for 1 aggregated hiring-signal summary row per company. Auth & cost: APIFY_TOKEN ($0 start fee, $5/mo free credit), RAPIDAPI_KEY, or omit both for the rate-limited zero-key free trial. Errors: Returns detected=false when no live board is verified, or isError=true on missing company input, upstream HTTP errors, or 45s timeouts.",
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
    "rapidapi": {
      "method": "GET",
      "path": "/detect"
    },
    "annotations": {
      "title": "Detect Company ATS Platform & Board Slug (17 ATS)",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "required": [
        "resolution"
      ],
      "properties": {
        "resolution": {
          "type": "object",
          "description": "ATS platform detection and board metadata for the company.",
          "properties": {
            "input": {
              "type": "string"
            },
            "companyName": {
              "type": "string"
            },
            "companyDomain": {
              "type": "string"
            },
            "platform": {
              "type": "string"
            },
            "slug": {
              "type": "string"
            },
            "boardRegion": {
              "type": "string"
            },
            "boardUrl": {
              "type": "string"
            },
            "apiUrl": {
              "type": "string"
            },
            "companyIndustry": {
              "type": "string"
            },
            "companyTicker": {
              "type": "string"
            },
            "companyExchange": {
              "type": "string"
            },
            "companyEmployeeCount": {
              "type": "integer"
            },
            "companyRevenueUsd": {
              "type": "integer"
            },
            "companyHqCountry": {
              "type": "string"
            },
            "companyIsPublic": {
              "type": "boolean"
            },
            "companyYcBatch": {
              "type": "string"
            },
            "companyLinkedInUrl": {
              "type": "string"
            },
            "companyWebsite": {
              "type": "string"
            },
            "customJobsPageUrl": {
              "type": "string"
            },
            "companyDescription": {
              "type": "string"
            },
            "detectedVia": {
              "type": "string"
            },
            "jobCountHint": {
              "type": "integer"
            },
            "boardTotalJobs": {
              "type": "integer"
            },
            "detected": {
              "type": "boolean"
            },
            "latencyMs": {
              "type": "integer"
            },
            "error": {
              "type": "string"
            }
          }
        }
      }
    }
  },
  {
    "description": "Aggregate 1-row-per-company B2B hiring-signal summaries (NOT individual job postings) across 17 proxy-free ATS platforms (Ashby, Greenhouse, Lever, SmartRecruiters, Workday, BambooHR, Recruitee, Workable, Personio, Gem, Teamtailor, Pinpoint, Rippling, Oracle Cloud HCM, Eightfold, BreezyHR, Phenom) or globally via the 4-R2 index (searchAllCompanies=true, 13,763 portals). Returns company-level rollups: totalOpenJobs, matchedJobs, hiring velocity deltas, remote share %, department/seniority breakdown, median annualized USD salary, visa-friendly count, top JD tech stack, and executive/AI/sales/security hiring flags. Pagination & defaults: returns 1 summary row per target company (no cursor pagination; narrow matchedJobs with keywords, titleKeywords, excludeKeywords, locations, departments, minSalaryUsd=0, postedWithinDays=0, remoteOnly=false). Disambiguation: Choose screen_hiring_signals when you want aggregated company-level counts, velocity, median compensation, or tech-stack signals to rank accounts. Do NOT use it to list individual jobs or apply URLs — call get_company_jobs instead. Call detect_company_ats when you only need a company's ATS platform name and board slug. Auth & cost: APIFY_TOKEN ($0 start fee, $5/mo free credit, $0.25/1K Free / $0.18/1K Gold+), RAPIDAPI_KEY, or omit both for the rate-limited zero-key free trial. Errors: Returns status='not_found' or 'error' per row when a board is missing/unreachable, or isError=true on invalid arguments/unknown ats values, upstream HTTP errors, or 45s timeouts.",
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
          "description": "Optional department filters used to measure matchedJobs (e.g. ['Engineering', 'Sales']).",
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
          "description": "Optional location substring filters used to measure matchedJobs (e.g. ['New York', 'London']).",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "minSalaryUsd": {
          "default": 0,
          "description": "Optional minimum annualized USD salary floor for matchedJobs (0 = disabled).",
          "type": "integer"
        },
        "mustMentionTech": {
          "description": "Optional JD technology names used to measure matchedJobs (e.g. ['Python', 'Kubernetes']).",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "postedWithinDays": {
          "default": 0,
          "description": "Optional freshness window in days for matchedJobs (0 = disabled).",
          "type": "integer"
        },
        "remoteOnly": {
          "default": false,
          "description": "When true, restrict matchedJobs to remote roles only.",
          "type": "boolean"
        },
        "titleKeywords": {
          "description": "Optional title-only keywords to measure matchedJobs.",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "searchAllCompanies": {
          "type": "boolean",
          "default": false,
          "description": "Discover matching companies across all 4 global R2 indices (workday, greenhouse, ashby, lever)."
        },
        "ats": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "ashby",
              "greenhouse",
              "lever",
              "smartrecruiters",
              "workday",
              "bamboohr",
              "recruitee",
              "workable",
              "personio",
              "gem",
              "teamtailor",
              "pinpoint",
              "rippling",
              "oracle",
              "eightfold",
              "breezyhr",
              "phenom"
            ]
          },
          "description": "Strict validated ATS filter across 17 canonical names."
        },
        "platforms": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "ashby",
              "greenhouse",
              "lever",
              "smartrecruiters",
              "workday",
              "bamboohr",
              "recruitee",
              "workable",
              "personio",
              "gem",
              "teamtailor",
              "pinpoint",
              "rippling",
              "oracle",
              "eightfold",
              "breezyhr",
              "phenom"
            ]
          },
          "description": "Alias for ats."
        },
        "excludeKeywords": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional keywords to exclude from matchedJobs."
        }
      },
      "type": "object"
    },
    "name": "screen_hiring_signals",
    "rapidapi": {
      "method": "POST",
      "path": "/screen"
    },
    "annotations": {
      "title": "Aggregate Company Hiring-Signal Summaries (1 Row/Company)",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "required": [
        "count",
        "summaries"
      ],
      "properties": {
        "count": {
          "type": "integer",
          "description": "Number of company summaries returned in summaries."
        },
        "summaries": {
          "type": "array",
          "description": "One hiring-signal summary row per company.",
          "items": {
            "type": "object",
            "properties": {
              "recordType": {
                "type": "string"
              },
              "companyName": {
                "type": "string"
              },
              "companyDomain": {
                "type": "string"
              },
              "companySlug": {
                "type": "string"
              },
              "ats": {
                "type": "string"
              },
              "boardUrl": {
                "type": "string"
              },
              "boardDetectedVia": {
                "type": "string"
              },
              "boardMatchConfidence": {
                "type": "string"
              },
              "boardMatchScore": {
                "type": "number"
              },
              "status": {
                "type": "string"
              },
              "error": {
                "type": "string"
              },
              "totalOpenJobs": {
                "type": "integer"
              },
              "boardTotalJobs": {
                "type": "integer"
              },
              "isTruncated": {
                "type": "boolean"
              },
              "matchedJobs": {
                "type": "integer"
              },
              "freshJobs7d": {
                "type": "integer"
              },
              "freshJobs30d": {
                "type": "integer"
              },
              "remoteJobs": {
                "type": "integer"
              },
              "hybridJobs": {
                "type": "integer"
              },
              "onsiteJobs": {
                "type": "integer"
              },
              "unknownJobs": {
                "type": "integer"
              },
              "remoteSharePct": {
                "type": "number"
              },
              "departmentCounts": {
                "type": "object"
              },
              "seniorityCounts": {
                "type": "object"
              },
              "topTechStack": {
                "type": "array",
                "items": {
                  "type": "object"
                }
              },
              "topTechNames": {
                "type": "string"
              },
              "topLocations": {
                "type": "array",
                "items": {
                  "type": "object"
                }
              },
              "jobsWithSalary": {
                "type": "integer"
              },
              "salaryCoveragePct": {
                "type": "number"
              },
              "jobsWithEquity": {
                "type": "integer"
              },
              "medianSalaryMidUsd": {
                "type": "number"
              },
              "minSalaryUsd": {
                "type": "number"
              },
              "maxSalaryUsd": {
                "type": "number"
              },
              "isHiringAi": {
                "type": "boolean"
              },
              "isHiringSales": {
                "type": "boolean"
              },
              "isHiringSecurity": {
                "type": "boolean"
              },
              "isHiringLeadership": {
                "type": "boolean"
              },
              "hiringSignals": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "visaFriendlyJobs": {
                "type": "integer"
              },
              "avgYearsExperience": {
                "type": "number"
              },
              "topBenefits": {
                "type": "array",
                "items": {
                  "type": "object"
                }
              },
              "regionCounts": {
                "type": "object"
              },
              "newestJobAt": {
                "type": "string"
              },
              "newestJobDaysAgo": {
                "type": "integer"
              },
              "hiringActivityStatus": {
                "type": "string"
              },
              "scrapedAt": {
                "type": "string"
              }
            }
          }
        },
        "perAtsStats": {
          "type": "array",
          "items": {
            "type": "object"
          }
        },
        "partial": {
          "type": "boolean"
        },
        "timedOutAts": {
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      }
    }
  }
];

const TRIAL_URL = "https://rolesignal-trial.mcp-edge-trial.workers.dev";
const FETCH_TIMEOUT_MS = 45000;

function writeMsg(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

function attachStructuredContent(result) {
  if (!result || result.isError || result.structuredContent !== undefined) {
    return result;
  }
  if (!Array.isArray(result.content)) {
    return result;
  }
  for (const item of result.content) {
    if (item?.type === "text" && typeof item.text === "string") {
      try {
        const parsed = JSON.parse(item.text);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          return { ...result, structuredContent: parsed };
        }
      } catch {}
    }
  }
  return result;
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
        protocolVersion: params?.protocolVersion || "2025-06-18",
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
    return writeMsg({
      jsonrpc: "2.0",
      id,
      result: {
        tools: TOOLS.map(({ name, description, annotations, inputSchema, outputSchema }) => ({ name, description, annotations, inputSchema, outputSchema }))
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
          return writeMsg({ jsonrpc: "2.0", id, result: attachStructuredContent(remote.result) });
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
          result: attachStructuredContent({ content: [{ type: "text", text: out }] })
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
        result: attachStructuredContent({ content: [{ type: "text", text: trialOut }] })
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
