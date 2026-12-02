"use strict";

class RoleSignalApi {
  constructor() {
    this.name = "roleSignalApi";
    this.displayName = "RoleSignal RapidAPI";
    this.documentationUrl = "https://github.com/yun87457-web/ats-jobs-hiring-intel-mcp";
    this.properties = [
      {
        displayName: "RapidAPI Key",
        name: "apiKey",
        type: "string",
        typeOptions: { password: true },
        default: "",
        required: true,
      },
    ];
    this.authenticate = {
      type: "generic",
      properties: {
        headers: {
          "x-rapidapi-key": "={$credentials.apiKey}",
        },
      },
    };
  }
}

module.exports = { RoleSignalApi };
