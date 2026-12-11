export const deviceInterfaceSchema = {
  type: "object" as const,
  properties: {
    addresses: {
      type: "array",
      items: {
        type: "object",
        properties: {
          address: {
            type: "object",
            properties: {
              ipAddress: {
                type: "object",
                properties: {
                  address: {
                    type: "string",
                  },
                },
              },
              ipMask: {
                type: "object",
                properties: {
                  address: {
                    type: "string",
                  },
                },
              },
              isInverseMask: {
                type: "boolean",
              },
            },
          },
          type: {
            type: "string",
          },
        },
      },
    },
    adminStatus: {
      type: "string",
    },
    className: {
      type: "string",
    },
    description: {
      type: "string",
    },
    name: {
      type: "string",
    },
    deviceId: {
      type: "string",
    },
    duplex: {
      type: "string",
    },
    id: {
      type: "string",
    },
    ifIndex: {
      type: "string",
    },
    instanceTenantId: {
      type: "string",
    },
    instanceUuid: {
      type: "string",
    },
    interfaceType: {
      type: "string",
    },
    ipv4Address: {
      type: "string",
    },
    ipv4Mask: {
      type: "string",
    },
    isisSupport: {
      type: "string",
    },
    lastOutgoingPacketTime: {
      type: "number",
    },
    lastIncomingPacketTime: {
      type: "number",
    },
    lastUpdated: {
      type: "string",
    },
    macAddress: {
      type: "string",
    },
    mappedPhysicalInterfaceId: {
      type: "string",
    },
    mappedPhysicalInterfaceName: {
      type: "string",
    },
    mediaType: {
      type: "string",
    },
    mtu: {
      type: "string",
    },
    nativeVlanId: {
      type: "string",
    },
    ospfSupport: {
      type: "string",
    },
    pid: {
      type: "string",
    },
    portMode: {
      type: "string",
    },
    portName: {
      type: "string",
    },
    portType: {
      type: "string",
    },
    serialNo: {
      type: "string",
    },
    series: {
      type: "string",
    },
    speed: {
      type: "string",
    },
    status: {
      type: "string",
    },
    vlanId: {
      type: "string",
    },
    voiceVlan: {
      type: "string",
    },
  },
  required: [
    "adminStatus",
    "name",
    "deviceId",
    "duplex",
    "ifIndex",
    "interfaceType",
    "isisSupport",
    "lastUpdated",
    "mediaType",
    "mtu",
    "ospfSupport",
    "pid",
    "portMode",
    "portName",
    "serialNo",
    "series",
    "speed",
    "status",
    "voiceVlan",
  ],
};

export const listInterfacesOutputSchema = {
  type: "object" as const,
  properties: {
    response: {
      type: "array",
      items: deviceInterfaceSchema,
    },
  },
  required: ["response"],
};

export const getInterfaceOutputSchema = {
  type: "object" as const,
  properties: {
    response: deviceInterfaceSchema,
    version: {
      type: "string",
    },
  },
  required: [],
};

export const listInterfacesByDeviceOutputSchema = {
  type: "object" as const,
  properties: {
    response: {
      type: "array",
      items: deviceInterfaceSchema,
    },
    version: {
      type: "string",
    },
  },
  required: [],
};

export const getInterfaceByIpOutputSchema = {
  type: "object" as const,
  properties: {
    response: {
      type: "array",
      items: deviceInterfaceSchema,
    },
    version: {
      type: "string",
    },
  },
  required: [],
};
