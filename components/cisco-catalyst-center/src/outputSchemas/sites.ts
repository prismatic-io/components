import { executionReferenceSchema } from "./common";

export const siteSchema = {
  type: "object" as const,
  properties: {
    parentId: {
      type: "string",
    },
    name: {
      type: "string",
    },
    additionalInfo: {
      type: "array",
      items: {
        type: "object",
        properties: {
          nameSpace: {
            type: "string",
          },
          attributes: {
            type: "object",
          },
        },
      },
    },
    siteHierarchy: {
      type: "string",
    },
    siteNameHierarchy: {
      type: "string",
    },
    instanceTenantId: {
      type: "string",
    },
    id: {
      type: "string",
    },
  },
  required: [],
};

export const listSitesOutputSchema = {
  type: "object" as const,
  properties: {
    response: {
      type: "array",
      items: siteSchema,
    },
  },
  required: ["response"],
};

export const getSiteHealthOutputSchema = {
  type: "object" as const,
  properties: {
    response: {
      type: "array",
      items: {
        type: "object",
        properties: {
          siteName: {
            type: "string",
          },
          siteId: {
            type: "string",
          },
          parentSiteId: {
            type: "string",
          },
          parentSiteName: {
            type: "string",
          },
          siteType: {
            type: "string",
          },
          latitude: {
            type: "number",
          },
          longitude: {
            type: "number",
          },
          healthyNetworkDevicePercentage: {
            type: "integer",
          },
          healthyClientsPercentage: {
            type: "integer",
          },
          clientHealthWired: {
            type: "integer",
          },
          clientHealthWireless: {
            type: "integer",
          },
          numberOfClients: {
            type: "integer",
          },
          numberOfNetworkDevice: {
            type: "integer",
          },
          networkHealthAverage: {
            type: "integer",
          },
          networkHealthAccess: {
            type: "integer",
          },
          networkHealthCore: {
            type: "integer",
          },
          networkHealthDistribution: {
            type: "integer",
          },
          networkHealthRouter: {
            type: "integer",
          },
          networkHealthWireless: {
            type: "integer",
          },
          networkHealthAP: {
            type: "integer",
          },
          networkHealthWLC: {
            type: "integer",
          },
          networkHealthSwitch: {
            type: "integer",
          },
          networkHealthOthers: {
            type: "integer",
          },
          numberOfWiredClients: {
            type: "integer",
          },
          numberOfWirelessClients: {
            type: "integer",
          },
          totalNumberOfConnectedWiredClients: {
            type: "integer",
          },
          totalNumberOfActiveWirelessClients: {
            type: "integer",
          },
          wiredGoodClients: {
            type: "integer",
          },
          wirelessGoodClients: {
            type: "integer",
          },
          overallGoodDevices: {
            type: "integer",
          },
          accessGoodCount: {
            type: "integer",
          },
          accessTotalCount: {
            type: "integer",
          },
          coreGoodCount: {
            type: "integer",
          },
          coreTotalCount: {
            type: "integer",
          },
          distributionGoodCount: {
            type: "integer",
          },
          distributionTotalCount: {
            type: "integer",
          },
          routerGoodCount: {
            type: "integer",
          },
          routerTotalCount: {
            type: "integer",
          },
          wirelessDeviceGoodCount: {
            type: "integer",
          },
          wirelessDeviceTotalCount: {
            type: "integer",
          },
          apDeviceGoodCount: {
            type: "integer",
          },
          apDeviceTotalCount: {
            type: "integer",
          },
          wlcDeviceGoodCount: {
            type: "integer",
          },
          wlcDeviceTotalCount: {
            type: "integer",
          },
          switchDeviceGoodCount: {
            type: "integer",
          },
          switchDeviceTotalCount: {
            type: "integer",
          },
          applicationHealth: {
            type: "integer",
          },
          applicationHealthInfo: {
            type: "array",
            items: {
              type: "object",
              properties: {
                trafficClass: {
                  type: "string",
                },
                bytesCount: {
                  type: "number",
                },
                healthScore: {
                  type: "integer",
                },
              },
            },
          },
          applicationGoodCount: {
            type: "integer",
          },
          applicationTotalCount: {
            type: "integer",
          },
          applicationBytesTotalCount: {
            type: "number",
          },
          dnacInfo: {
            type: "object",
            properties: {
              uuid: {
                type: "string",
              },
              ip: {
                type: "string",
              },
              status: {
                type: "string",
              },
            },
          },
          usage: {
            type: "number",
          },
          applicationHealthStats: {
            type: "object",
            properties: {
              appTotalCount: {
                type: "number",
              },
              businessRelevantAppCount: {
                type: "object",
                properties: {
                  poor: {
                    type: "number",
                  },
                  fair: {
                    type: "number",
                  },
                  good: {
                    type: "number",
                  },
                },
              },
              businessIrrelevantAppCount: {
                type: "object",
                properties: {
                  poor: {
                    type: "number",
                  },
                  fair: {
                    type: "number",
                  },
                  good: {
                    type: "number",
                  },
                },
              },
              defaultHealthAppCount: {
                type: "object",
                properties: {
                  poor: {
                    type: "number",
                  },
                  fair: {
                    type: "number",
                  },
                  good: {
                    type: "number",
                  },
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

export const createSiteOutputSchema = executionReferenceSchema;

export const deleteSiteOutputSchema = executionReferenceSchema;

export const assignDevicesToSiteOutputSchema = executionReferenceSchema;

export const updateSiteOutputSchema = {
  type: "object" as const,
  properties: {
    result: {
      type: "string",
    },
    response: {
      type: "object",
      properties: {
        endTime: {
          type: "string",
        },
        version: {
          type: "string",
        },
        startTime: {
          type: "string",
        },
        progress: {
          type: "string",
        },
        data: {
          type: "string",
        },
        serviceType: {
          type: "string",
        },
        operationIdList: {
          type: "array",
          items: {
            type: "string",
          },
        },
        isError: {
          type: "string",
        },
        rootId: {
          type: "string",
        },
        instanceTenantId: {
          type: "string",
        },
        id: {
          type: "string",
        },
      },
    },
    status: {
      type: "string",
    },
  },
  required: [],
};

export const getSiteMembershipOutputSchema = {
  type: "object" as const,
  properties: {
    site: {
      type: "object",
      properties: {
        response: {
          type: "array",
          items: {
            type: "object",
          },
        },
        version: {
          type: "string",
        },
      },
    },
    device: {
      type: "array",
      items: {
        type: "object",
        properties: {
          response: {
            type: "array",
            items: {
              type: "object",
            },
          },
          version: {
            type: "string",
          },
          siteId: {
            type: "string",
          },
        },
      },
    },
  },
  required: [],
};
