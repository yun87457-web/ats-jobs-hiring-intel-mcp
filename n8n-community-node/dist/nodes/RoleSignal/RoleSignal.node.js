"use strict";

class RoleSignal {
  constructor() {
    this.description = {
      "displayName": "RoleSignal",
      "name": "roleSignal",
      "icon": "file:rolesignal.svg",
      "group": [
            "transform"
      ],
      "version": 1,
      "subtitle": "={{$parameter[\"operation\"]}}",
      "description": "Screen 6 ATS career boards (Ashby, Greenhouse, Lever, Workday, SmartRecruiters, BambooHR)",
      "defaults": {
            "name": "RoleSignal"
      },
      "inputs": [
            "main"
      ],
      "outputs": [
            "main"
      ],
      "credentials": [
            {
                  "name": "roleSignalApi",
                  "required": true
            }
      ],
      "requestDefaults": {
            "baseURL": "https://unified-multi-ats-jobs-salary-hiring-intelligence.p.rapidapi.com",
            "headers": {
                  "x-rapidapi-host": "unified-multi-ats-jobs-salary-hiring-intelligence.p.rapidapi.com",
                  "Content-Type": "application/json"
            }
      },
      "properties": [
            {
                  "displayName": "Operation",
                  "name": "operation",
                  "type": "options",
                  "noDataExpression": true,
                  "options": [
                        {
                              "name": "Screen Hiring Signals",
                              "value": "screen",
                              "action": "Screen companies across 6 ATS boards",
                              "description": "Batch screen companies for open jobs, median salaries & JD tech signals via POST /screen"
                        }
                  ],
                  "default": "screen"
            },
            {
                  "displayName": "Companies (Comma-Separated Domains)",
                  "name": "companies",
                  "type": "string",
                  "default": "ramp.com, datadoghq.com",
                  "required": true,
                  "description": "Comma-separated company domains to screen across 6 ATS platforms",
                  "displayOptions": {
                        "show": {
                              "operation": [
                                    "screen"
                              ]
                        }
                  },
                  "routing": {
                        "request": {
                              "method": "POST",
                              "url": "/screen"
                        },
                        "send": {
                              "type": "body",
                              "property": "companies",
                              "value": "={{ $value.split(',').map(s => s.trim()).filter(Boolean) }}"
                        }
                  }
            }
      ]
};
  }
}

module.exports = { RoleSignal };
