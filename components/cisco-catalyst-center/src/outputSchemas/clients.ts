export const getClientDetailOutputSchema = {
  type: "object" as const,
  properties: {
    detail: {
      type: "object",
      properties: {
        id: {
          type: "string",
        },
        connectionStatus: {
          type: "string",
        },
        tracked: {
          type: "string",
        },
        hostType: {
          type: "string",
        },
        userId: {
          type: "string",
        },
        duid: {
          type: "string",
        },
        identifier: {
          type: "string",
        },
        hostName: {
          type: "string",
        },
        hostOs: {
          type: "string",
        },
        hostVersion: {
          type: "string",
        },
        subType: {
          type: "string",
        },
        firmwareVersion: {
          type: "string",
        },
        deviceVendor: {
          type: "string",
        },
        deviceForm: {
          type: "string",
        },
        salesCode: {
          type: "string",
        },
        countryCode: {
          type: "string",
        },
        lastUpdated: {
          type: "integer",
        },
        healthScore: {
          type: "array",
          items: {
            type: "object",
            properties: {
              healthType: {
                type: "string",
              },
              reason: {
                type: "string",
              },
              score: {
                type: "integer",
              },
            },
          },
        },
        hostMac: {
          type: "string",
        },
        hostIpV4: {
          type: "string",
        },
        hostIpV6: {
          type: "array",
          items: {
            type: "string",
          },
        },
        authType: {
          type: "string",
        },
        vlanId: {
          type: "integer",
        },
        l3VirtualNetwork: {
          type: "string",
        },
        l2VirtualNetwork: {
          type: "string",
        },
        vnid: {
          type: "integer",
        },
        upnId: {
          type: "string",
        },
        upnName: {
          type: "string",
        },
        ssid: {
          type: "string",
        },
        frequency: {
          type: "string",
        },
        channel: {
          type: "string",
        },
        apGroup: {
          type: "string",
        },
        sgt: {
          type: "string",
        },
        location: {
          type: "string",
        },
        clientConnection: {
          type: "string",
        },
        connectedDevice: {
          type: "array",
          items: {
            type: "object",
            properties: {
              type: {
                type: "string",
              },
              name: {
                type: "string",
              },
              mac: {
                type: "string",
              },
              id: {
                type: "string",
              },
              "ip address": {
                type: "string",
              },
              mgmtIp: {
                type: "string",
              },
              band: {
                type: "string",
              },
              mode: {
                type: "string",
              },
            },
          },
        },
        issueCount: {
          type: "integer",
        },
        rssi: {
          type: "string",
        },
        rssiThreshold: {
          type: "string",
        },
        rssiIsInclude: {
          type: "string",
        },
        avgRssi: {
          type: "string",
        },
        snr: {
          type: "string",
        },
        snrThreshold: {
          type: "string",
        },
        snrIsInclude: {
          type: "string",
        },
        avgSnr: {
          type: "string",
        },
        dataRate: {
          type: "string",
        },
        txBytes: {
          type: "string",
        },
        rxBytes: {
          type: "string",
        },
        dnsResponse: {
          type: "string",
        },
        dnsRequest: {
          type: "string",
        },
        onboarding: {
          type: "object",
          properties: {
            averageRunDuration: {
              type: "string",
            },
            maxRunDuration: {
              type: "string",
            },
            averageAssocDuration: {
              type: "string",
            },
            maxAssocDuration: {
              type: "string",
            },
            averageAuthDuration: {
              type: "string",
            },
            maxAuthDuration: {
              type: "string",
            },
            averageDhcpDuration: {
              type: "string",
            },
            maxDhcpDuration: {
              type: "string",
            },
            aaaServerIp: {
              type: "string",
            },
            dhcpServerIp: {
              type: "string",
            },
            authDoneTime: {
              type: "integer",
            },
            assocDoneTime: {
              type: "integer",
            },
            dhcpDoneTime: {
              type: "integer",
            },
            assocRootcauseList: {
              type: "array",
              items: {
                type: "string",
              },
            },
            aaaRootcauseList: {
              type: "array",
              items: {
                type: "string",
              },
            },
            dhcpRootcauseList: {
              type: "array",
              items: {
                type: "string",
              },
            },
            otherRootcauseList: {
              type: "array",
              items: {
                type: "string",
              },
            },
            latestRootCauseList: {
              type: "array",
              items: {
                type: "string",
              },
            },
          },
        },
        clientType: {
          type: "string",
        },
        onboardingTime: {
          type: "integer",
        },
        port: {
          type: "string",
        },
        iosCapable: {
          type: "boolean",
        },
        usage: {
          type: "number",
        },
        linkSpeed: {
          type: "number",
        },
        linkThreshold: {
          type: "string",
        },
        remoteEndDuplexMode: {
          type: "string",
        },
        txLinkError: {
          type: "number",
        },
        rxLinkError: {
          type: "number",
        },
        txRate: {
          type: "number",
        },
        rxRate: {
          type: "number",
        },
        rxRetryPct: {
          type: "string",
        },
        versionTime: {
          type: "integer",
        },
        dot11Protocol: {
          type: "string",
        },
        slotId: {
          type: "integer",
        },
        dot11ProtocolCapability: {
          type: "string",
        },
        privateMac: {
          type: "boolean",
        },
        dhcpServerIp: {
          type: "string",
        },
        aaaServerIp: {
          type: "string",
        },
        aaaServerTransaction: {
          type: "integer",
        },
        aaaServerFailedTransaction: {
          type: "integer",
        },
        aaaServerSuccessTransaction: {
          type: "integer",
        },
        aaaServerLatency: {
          type: "number",
        },
        aaaServerMABLatency: {
          type: "number",
        },
        aaaServerEAPLatency: {
          type: "number",
        },
        dhcpServerTransaction: {
          type: "integer",
        },
        dhcpServerFailedTransaction: {
          type: "integer",
        },
        dhcpServerSuccessTransaction: {
          type: "integer",
        },
        dhcpServerLatency: {
          type: "number",
        },
        dhcpServerDOLatency: {
          type: "number",
        },
        dhcpServerRALatency: {
          type: "number",
        },
        maxRoamingDuration: {
          type: "string",
        },
        upnOwner: {
          type: "string",
        },
        connectedUpn: {
          type: "string",
        },
        connectedUpnOwner: {
          type: "string",
        },
        connectedUpnId: {
          type: "string",
        },
        isGuestUPNEndpoint: {
          type: "boolean",
        },
        wlcName: {
          type: "string",
        },
        wlcUuid: {
          type: "string",
        },
        sessionDuration: {
          type: "string",
        },
        intelCapable: {
          type: "boolean",
        },
        hwModel: {
          type: "string",
        },
        powerType: {
          type: "string",
        },
        modelName: {
          type: "string",
        },
        bridgeVMMode: {
          type: "string",
        },
        dhcpNakIp: {
          type: "string",
        },
        dhcpDeclineIp: {
          type: "string",
        },
        portDescription: {
          type: "string",
        },
        latencyVoice: {
          type: "number",
        },
        latencyVideo: {
          type: "number",
        },
        latencyBg: {
          type: "number",
        },
        latencyBe: {
          type: "number",
        },
        trustScore: {
          type: "string",
        },
        trustDetails: {
          type: "string",
        },
      },
    },
    connectionInfo: {
      type: "object",
      properties: {
        hostType: {
          type: "string",
        },
        nwDeviceName: {
          type: "string",
        },
        nwDeviceMac: {
          type: "string",
        },
        protocol: {
          type: "string",
        },
        band: {
          type: "string",
        },
        spatialStream: {
          type: "string",
        },
        channel: {
          type: "string",
        },
        channelWidth: {
          type: "string",
        },
        wmm: {
          type: "string",
        },
        uapsd: {
          type: "string",
        },
        timestamp: {
          type: "integer",
        },
      },
    },
    topology: {
      type: "object",
      properties: {
        nodes: {
          type: "array",
          items: {
            type: "object",
            properties: {
              role: {
                type: "string",
              },
              name: {
                type: "string",
              },
              id: {
                type: "string",
              },
              description: {
                type: "string",
              },
              deviceType: {
                type: "string",
              },
              platformId: {
                type: "string",
              },
              family: {
                type: "string",
              },
              ip: {
                type: "string",
              },
              ipv6: {
                type: "array",
                items: {
                  type: "string",
                },
              },
              softwareVersion: {
                type: "string",
              },
              userId: {
                type: "string",
              },
              nodeType: {
                type: "string",
              },
              radioFrequency: {
                type: "string",
              },
              clients: {
                type: "number",
              },
              count: {
                type: "integer",
              },
              healthScore: {
                type: "number",
              },
              level: {
                type: "number",
              },
              fabricGroup: {
                type: "string",
              },
              fabricRole: {
                type: "array",
                items: {
                  type: "string",
                },
              },
              connectedDevice: {
                type: "string",
              },
              stackType: {
                type: "string",
              },
            },
          },
        },
        links: {
          type: "array",
          items: {
            type: "object",
            properties: {
              source: {
                type: "string",
              },
              linkStatus: {
                type: "string",
              },
              sourceLinkStatus: {
                type: "string",
              },
              targetLinkStatus: {
                type: "string",
              },
              label: {
                type: "array",
                items: {
                  type: "string",
                },
              },
              target: {
                type: "string",
              },
              id: {
                type: "string",
              },
              portUtilization: {
                type: "number",
              },
              sourceInterfaceName: {
                type: "string",
              },
              targetInterfaceName: {
                type: "string",
              },
              sourceDuplexInfo: {
                type: "string",
              },
              targetDuplexInfo: {
                type: "string",
              },
              sourcePortMode: {
                type: "string",
              },
              targetPortMode: {
                type: "string",
              },
              sourceAdminStatus: {
                type: "string",
              },
              targetAdminStatus: {
                type: "string",
              },
              apRadioAdminStatus: {
                type: "string",
              },
              apRadioOperStatus: {
                type: "string",
              },
              sourcePortVLANInfo: {
                type: "string",
              },
              targetPortVLANInfo: {
                type: "string",
              },
              interfaceDetails: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    clientMacAddress: {
                      type: "string",
                    },
                    connectedDeviceIntName: {
                      type: "string",
                    },
                    duplex: {
                      type: "string",
                    },
                    portMode: {
                      type: "string",
                    },
                    adminStatus: {
                      type: "string",
                    },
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

export const getClientEnrichmentDetailsOutputSchema = {
  type: "array" as const,
  items: {
    type: "object",
    properties: {
      userDetails: {
        type: "object",
        properties: {
          id: {
            type: "string",
          },
          connectionStatus: {
            type: "string",
          },
          hostType: {
            type: "string",
          },
          userId: {
            type: "string",
          },
          hostName: {
            type: "object",
          },
          hostOs: {
            type: "object",
          },
          hostVersion: {
            type: "object",
          },
          subType: {
            type: "object",
          },
          lastUpdated: {
            type: "integer",
          },
          healthScore: {
            type: "array",
            items: {
              type: "object",
              properties: {
                healthType: {
                  type: "string",
                },
                reason: {
                  type: "string",
                },
                score: {
                  type: "integer",
                },
              },
            },
          },
          hostMac: {
            type: "string",
          },
          hostIpV4: {
            type: "string",
          },
          hostIpV6: {
            type: "array",
            items: {
              type: "object",
            },
          },
          authType: {
            type: "object",
          },
          vlanId: {
            type: "string",
          },
          ssid: {
            type: "object",
          },
          location: {
            type: "object",
          },
          clientConnection: {
            type: "string",
          },
          connectedDevice: {
            type: "array",
            items: {
              type: "object",
            },
          },
          issueCount: {
            type: "number",
          },
          rssi: {
            type: "object",
          },
          snr: {
            type: "object",
          },
          dataRate: {
            type: "object",
          },
          port: {
            type: "object",
          },
        },
      },
      connectedDevice: {
        type: "array",
        items: {
          type: "object",
          properties: {
            deviceDetails: {
              type: "object",
              properties: {
                family: {
                  type: "string",
                },
                type: {
                  type: "string",
                },
                location: {
                  type: "object",
                },
                errorCode: {
                  type: "string",
                },
                macAddress: {
                  type: "string",
                },
                role: {
                  type: "string",
                },
                apManagerInterfaceIp: {
                  type: "string",
                },
                associatedWlcIp: {
                  type: "string",
                },
                bootDateTime: {
                  type: "object",
                },
                collectionStatus: {
                  type: "string",
                },
                interfaceCount: {
                  type: "object",
                },
                lineCardCount: {
                  type: "object",
                },
                lineCardId: {
                  type: "object",
                },
                managementIpAddress: {
                  type: "string",
                },
                memorySize: {
                  type: "string",
                },
                platformId: {
                  type: "string",
                },
                reachabilityFailureReason: {
                  type: "string",
                },
                reachabilityStatus: {
                  type: "string",
                },
                snmpContact: {
                  type: "string",
                },
                snmpLocation: {
                  type: "string",
                },
                tunnelUdpPort: {
                  type: "string",
                },
                waasDeviceMode: {
                  type: "object",
                },
                series: {
                  type: "string",
                },
                inventoryStatusDetail: {
                  type: "string",
                },
                collectionInterval: {
                  type: "string",
                },
                serialNumber: {
                  type: "string",
                },
                softwareVersion: {
                  type: "string",
                },
                roleSource: {
                  type: "string",
                },
                hostname: {
                  type: "string",
                },
                upTime: {
                  type: "string",
                },
                lastUpdateTime: {
                  type: "integer",
                },
                errorDescription: {
                  type: "object",
                },
                locationName: {
                  type: "object",
                },
                tagCount: {
                  type: "string",
                },
                lastUpdated: {
                  type: "string",
                },
                instanceUuid: {
                  type: "string",
                },
                id: {
                  type: "string",
                },
                neighborTopology: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      nodes: {
                        type: "array",
                        items: {
                          type: "object",
                          properties: {
                            role: {
                              type: "string",
                            },
                            name: {
                              type: "string",
                            },
                            id: {
                              type: "string",
                            },
                            description: {
                              type: "string",
                            },
                            deviceType: {
                              type: "object",
                            },
                            platformId: {
                              type: "object",
                            },
                            family: {
                              type: "object",
                            },
                            ip: {
                              type: "object",
                            },
                            softwareVersion: {
                              type: "object",
                            },
                            userId: {
                              type: "object",
                            },
                            nodeType: {
                              type: "object",
                            },
                            radioFrequency: {
                              type: "object",
                            },
                            clients: {
                              type: "number",
                            },
                            count: {
                              type: "object",
                            },
                            healthScore: {
                              type: "object",
                            },
                            level: {
                              type: "number",
                            },
                            fabricGroup: {
                              type: "object",
                            },
                          },
                        },
                      },
                      links: {
                        type: "array",
                        items: {
                          type: "object",
                          properties: {
                            source: {
                              type: "string",
                            },
                            linkStatus: {
                              type: "string",
                            },
                            label: {
                              type: "array",
                              items: {
                                type: "object",
                              },
                            },
                            target: {
                              type: "string",
                            },
                            id: {
                              type: "object",
                            },
                            portUtilization: {
                              type: "object",
                            },
                          },
                        },
                      },
                    },
                  },
                },
                cisco360view: {
                  type: "string",
                },
              },
            },
          },
        },
      },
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
                    properties: {
                      hostType: {
                        type: "string",
                      },
                      hostName: {
                        type: "string",
                      },
                      hostOs: {
                        type: "string",
                      },
                      ssid: {
                        type: "string",
                      },
                      connectedInterface: {
                        type: "string",
                      },
                      macAddress: {
                        type: "string",
                      },
                      failedAttempts: {
                        type: "integer",
                      },
                      location: {
                        type: "object",
                        properties: {
                          siteId: {
                            type: "string",
                          },
                          siteType: {
                            type: "string",
                          },
                          area: {
                            type: "string",
                          },
                          building: {
                            type: "string",
                          },
                          floor: {
                            type: "object",
                          },
                          apsImpacted: {
                            type: "array",
                            items: {
                              type: "object",
                            },
                          },
                        },
                      },
                      timestamp: {
                        type: "integer",
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  },
};

export const clientHealthScoreCategorySchema = {
  type: "object" as const,
  properties: {
    scoreCategory: {
      type: "string",
    },
    value: {
      type: "string",
    },
  },
  required: [],
};

export const getClientHealthOutputSchema = {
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
          siteId: {
            type: "string",
          },
          scoreDetail: {
            type: "array",
            items: {
              type: "object",
              properties: {
                scoreCategory: clientHealthScoreCategorySchema,
                scoreValue: {
                  type: "number",
                },
                clientCount: {
                  type: "integer",
                },
                clientUniqueCount: {
                  type: "integer",
                },
                maintenanceAffectedClientCount: {
                  type: "integer",
                },
                randomMacCount: {
                  type: "integer",
                },
                duidCount: {
                  type: "integer",
                },
                starttime: {
                  type: "integer",
                },
                endtime: {
                  type: "integer",
                },
                connectedToUdnCount: {
                  type: "integer",
                },
                unconnectedToUdnCount: {
                  type: "integer",
                },
                scoreList: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      scoreCategory: clientHealthScoreCategorySchema,
                      scoreValue: {
                        type: "number",
                      },
                      clientCount: {
                        type: "integer",
                      },
                      clientUniqueCount: {
                        type: "integer",
                      },
                      maintenanceAffectedClientCount: {
                        type: "integer",
                      },
                      randomMacCount: {
                        type: "integer",
                      },
                      duidCount: {
                        type: "integer",
                      },
                      starttime: {
                        type: "integer",
                      },
                      endtime: {
                        type: "integer",
                      },
                      connectedToUdnCount: {
                        type: "integer",
                      },
                      unconnectedToUdnCount: {
                        type: "integer",
                      },
                    },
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
