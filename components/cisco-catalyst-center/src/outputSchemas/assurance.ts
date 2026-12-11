export const getNetworkHealthOutputSchema = {
  type: "object" as const,
  properties: {
    version: {
      type: "string",
    },
    response: {
      type: "array",
      items: {
        type: "object",
        properties: {
          time: {
            type: "string",
          },
          healthScore: {
            type: "integer",
          },
          totalCount: {
            type: "integer",
          },
          goodCount: {
            type: "integer",
          },
          noHealthCount: {
            type: "integer",
          },
          unmonCount: {
            type: "integer",
          },
          fairCount: {
            type: "integer",
          },
          badCount: {
            type: "integer",
          },
          maintenanceModeCount: {
            type: "integer",
          },
          entity: {
            type: "string",
          },
          timeinMillis: {
            type: "integer",
          },
        },
      },
    },
    measuredBy: {
      type: "string",
    },
    latestMeasuredByEntity: {
      type: "string",
    },
    latestHealthScore: {
      type: "integer",
    },
    monitoredDevices: {
      type: "integer",
    },
    monitoredHealthyDevices: {
      type: "integer",
    },
    monitoredUnHealthyDevices: {
      type: "integer",
    },
    unMonitoredDevices: {
      type: "integer",
    },
    noHealthDevices: {
      type: "integer",
    },
    totalDevices: {
      type: "integer",
    },
    monitoredPoorHealthDevices: {
      type: "integer",
    },
    monitoredFairHealthDevices: {
      type: "integer",
    },
    healthContributingDevices: {
      type: "integer",
    },
    healthDistirubution: {
      type: "array",
      items: {
        type: "object",
        properties: {
          category: {
            type: "string",
          },
          totalCount: {
            type: "integer",
          },
          healthScore: {
            type: "integer",
          },
          goodPercentage: {
            type: "number",
          },
          badPercentage: {
            type: "number",
          },
          fairPercentage: {
            type: "number",
          },
          noHealthPercentage: {
            type: "number",
          },
          unmonPercentage: {
            type: "number",
          },
          goodCount: {
            type: "number",
          },
          badCount: {
            type: "number",
          },
          fairCount: {
            type: "number",
          },
          noHealthCount: {
            type: "number",
          },
          unmonCount: {
            type: "number",
          },
          thirdPartyDeviceCount: {
            type: "number",
          },
          kpiMetrics: {
            type: "array",
            items: {
              type: "object",
              properties: {
                key: {
                  type: "string",
                },
                value: {
                  type: "string",
                },
              },
            },
          },
        },
      },
    },
  },
  required: [],
};

export const listIssuesOutputSchema = {
  type: "object" as const,
  properties: {
    version: {
      type: "string",
    },
    totalCount: {
      type: "string",
    },
    response: {
      type: "array",
      items: {
        type: "object",
        properties: {
          issueId: {
            type: "string",
          },
          name: {
            type: "string",
          },
          siteId: {
            type: "string",
          },
          deviceId: {
            type: "string",
          },
          deviceRole: {
            type: "string",
          },
          aiDriven: {
            type: "string",
          },
          clientMac: {
            type: "string",
          },
          issue_occurence_count: {
            type: "integer",
          },
          status: {
            type: "string",
          },
          priority: {
            type: "string",
          },
          category: {
            type: "string",
          },
          last_occurence_time: {
            type: "integer",
          },
        },
      },
    },
  },
  required: [],
};

export const getIssueEnrichmentDetailsOutputSchema = {
  type: "object" as const,
  properties: {
    issueDetails: {
      type: "object",
      properties: {
        issue: {
          type: "array",
          items: {
            type: "object",
            properties: {
              issueId: {
                type: "string",
              },
              issueSource: {
                type: "string",
              },
              issueCategory: {
                type: "string",
              },
              issueName: {
                type: "string",
              },
              issueDescription: {
                type: "string",
              },
              issueEntity: {
                type: "string",
              },
              issueEntityValue: {
                type: "string",
              },
              issueSeverity: {
                type: "string",
              },
              issuePriority: {
                type: "string",
              },
              issueSummary: {
                type: "string",
              },
              issueTimestamp: {
                type: "integer",
              },
              suggestedActions: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    message: {
                      type: "string",
                    },
                    steps: {
                      type: "array",
                      items: {
                        type: "object",
                      },
                    },
                  },
                },
              },
              impactedHosts: {
                type: "array",
                items: {
                  type: "object",
                },
              },
            },
          },
        },
      },
    },
  },
  required: [],
};
