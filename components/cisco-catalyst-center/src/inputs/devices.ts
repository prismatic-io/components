import {
  dynamicObjectInput,
  input,
  structuredObjectInput,
  util,
} from "@prismatic-io/spectral";
import {
  CliTransport,
  DeviceFamily,
  DeviceType,
  ReachabilityStatus,
} from "../constants";
import { asStringArray, cleanNumber, cleanString } from "../utils";
import { connection, deviceId, fetchAll, pagination } from "./common";
import { snmpRetry, snmpTimeout, snmpV2Inputs, snmpV3Inputs } from "./snmp";

const ipAddress = input({
  label: "IP Address",
  type: "string",
  required: true,
  comments: "The management IP address of the network device.",
  placeholder: "Enter IP address",
  example: "10.10.20.51",
  clean: util.types.toString,
});

const serialNumber = input({
  label: "Serial Number",
  type: "string",
  required: true,
  comments:
    "The chassis serial number to look the device up by. Catalyst Center matches the serial exactly.",
  placeholder: "Enter serial number",
  example: "FXS2231Q1ZY",
  clean: util.types.toString,
});

const cleanConfig = input({
  label: "Clean Configuration",
  type: "boolean",
  required: false,
  comments:
    "When true, Catalyst Center removes the provisioning configuration it pushed to the device before deleting it. Requires the device to be reachable.",
  clean: util.types.toBool,
});

const deviceIds = input({
  label: "Device IDs",
  type: "string",
  collection: "valuelist",
  required: true,
  comments:
    "The UUIDs of the network devices to resynchronize. Catalyst Center rereads each device's configuration and inventory data.",
  placeholder: "Enter device ID",
  example: "1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d",
  clean: asStringArray,
});

const forceSync = input({
  label: "Force Sync",
  type: "boolean",
  required: false,
  comments:
    "When true, resynchronizes the devices even if a collection is already in progress. Forcing a sync puts the request at the front of the queue and can delay other collections.",
  clean: util.types.toBool,
});

const filters = structuredObjectInput({
  label: "Filters",
  comments:
    "Optional filters applied to the query. Every field is matched exactly, and fields left blank are not sent.",
  inputs: {
    hostname: input({
      label: "Hostname",
      type: "string",
      required: false,
      comments: "Return only devices with this hostname.",
      placeholder: "Enter hostname",
      example: "border-router-01",
      clean: cleanString,
    }),
    managementIpAddress: input({
      label: "Management IP Address",
      type: "string",
      required: false,
      comments: "Return only the device with this management IP address.",
      placeholder: "Enter management IP address",
      example: "10.10.20.51",
      clean: cleanString,
    }),
    macAddress: input({
      label: "MAC Address",
      type: "string",
      required: false,
      comments: "Return only the device with this MAC address.",
      placeholder: "Enter MAC address",
      example: "f8:7b:20:67:62:80",
      clean: cleanString,
    }),
    serialNumber: input({
      label: "Serial Number",
      type: "string",
      required: false,
      comments: "Return only the device with this serial number.",
      placeholder: "Enter serial number",
      example: "FXS2231Q1ZY",
      clean: cleanString,
    }),
    family: input({
      label: "Family",
      type: "string",
      required: false,
      comments: "Return only devices in this product family.",
      clean: cleanString,
      model: [
        { label: "Routers", value: DeviceFamily.Routers },
        { label: "Switches and Hubs", value: DeviceFamily.Switches },
        {
          label: "Wireless Controller",
          value: DeviceFamily.WirelessController,
        },
        { label: "Unified AP", value: DeviceFamily.UnifiedAP },
        { label: "Security and VPN", value: DeviceFamily.SecurityAndVPN },
      ],
    }),
    series: input({
      label: "Series",
      type: "string",
      required: false,
      comments: "Return only devices in this product series.",
      placeholder: "Enter series",
      example: "Cisco Catalyst 9300 Series Switches",
      clean: cleanString,
    }),
    type: input({
      label: "Type",
      type: "string",
      required: false,
      comments: "Return only devices of this model type.",
      placeholder: "Enter device type",
      example: "Cisco Catalyst 9300 Switch",
      clean: cleanString,
    }),
    role: input({
      label: "Role",
      type: "string",
      required: false,
      comments:
        "Return only devices assigned this topology role, such as ACCESS, DISTRIBUTION, CORE, or BORDER ROUTER.",
      placeholder: "Enter role",
      example: "ACCESS",
      clean: cleanString,
    }),
    reachabilityStatus: input({
      label: "Reachability Status",
      type: "string",
      required: false,
      comments: "Return only devices in this reachability state.",
      clean: cleanString,
      model: [
        { label: "Reachable", value: ReachabilityStatus.Reachable },
        { label: "Unreachable", value: ReachabilityStatus.Unreachable },
        { label: "Ping Reachable", value: ReachabilityStatus.Ping },
      ],
    }),
    collectionStatus: input({
      label: "Collection Status",
      type: "string",
      required: false,
      comments:
        "Return only devices whose last inventory collection ended in this state, such as Managed or Partial Collection Failure.",
      placeholder: "Enter collection status",
      example: "Managed",
      clean: cleanString,
    }),
    softwareVersion: input({
      label: "Software Version",
      type: "string",
      required: false,
      comments: "Return only devices running this software version.",
      placeholder: "Enter software version",
      example: "17.9.4a",
      clean: cleanString,
    }),
    softwareType: input({
      label: "Software Type",
      type: "string",
      required: false,
      comments: "Return only devices running this software type.",
      placeholder: "Enter software type",
      example: "IOS-XE",
      clean: cleanString,
    }),
    platformId: input({
      label: "Platform ID",
      type: "string",
      required: false,
      comments: "Return only devices with this platform identifier.",
      placeholder: "Enter platform ID",
      example: "C9300-48UXM",
      clean: cleanString,
    }),
    locationName: input({
      label: "Location Name",
      type: "string",
      required: false,
      comments: "Return only devices assigned to this location.",
      placeholder: "Enter location name",
      example: "San Jose/Building 24",
      clean: cleanString,
    }),
    associatedWlcIp: input({
      label: "Associated WLC IP Address",
      type: "string",
      required: false,
      comments:
        "Return only access points associated with the wireless controller at this IP address.",
      placeholder: "Enter wireless controller IP address",
      example: "10.10.20.60",
      clean: cleanString,
    }),
    notSyncedForMinutes: input({
      label: "Not Synced For Minutes",
      type: "string",
      required: false,
      comments:
        "Return only devices whose inventory has not been collected for at least this many minutes.",
      placeholder: "Enter number of minutes",
      example: "60",
      clean: cleanNumber,
    }),
  },
});

const cliCredentials = structuredObjectInput({
  label: "CLI Credentials",
  comments:
    "Credentials used to reach the device's command line. Required when the device type is Network Device or Compute Device.",
  inputs: {
    userName: input({
      label: "Username",
      type: "string",
      required: false,
      comments:
        "The username Catalyst Center uses to log in to the device CLI.",
      placeholder: "Enter CLI username",
      example: "netadmin",
      clean: cleanString,
    }),
    password: input({
      label: "Password",
      type: "password",
      required: false,
      comments: "The password for the CLI username.",
      placeholder: "Enter CLI password",
      example: "s3cur3P@ssw0rd",
      clean: cleanString,
    }),
    enablePassword: input({
      label: "Enable Password",
      type: "password",
      required: false,
      comments:
        "The privileged EXEC (enable) password, when the device requires one to reach configuration mode.",
      placeholder: "Enter enable password",
      example: "En@bleP@ss",
      clean: cleanString,
    }),
    cliTransport: input({
      label: "Transport",
      type: "string",
      required: false,
      comments:
        "The protocol used to reach the device CLI. Must be SSH when a Netconf port is set.",
      clean: cleanString,
      model: [
        { label: "SSH", value: CliTransport.Ssh },
        { label: "Telnet", value: CliTransport.Telnet },
      ],
    }),
  },
});

const snmpCredentials = dynamicObjectInput({
  label: "SNMP Credentials",
  required: false,
  comments:
    "SNMP settings used to poll the device. Provide the community strings for SNMPv2, or the user, protocols, and passphrases for SNMPv3.",
  configurations: {
    v2: {
      label: "SNMPv2",
      comments:
        "Poll with SNMPv2 community strings. Supply at least one community string.",
      inputs: {
        ...snmpV2Inputs({
          readCommunityComments: "The SNMP read-only community string.",
          writeCommunityComments: "The SNMP read-write community string.",
        }),
        snmpRetry,
        snmpTimeout,
      },
    },
    v3: {
      label: "SNMPv3",
      comments:
        "Poll with an SNMPv3 user. The security level decides which protocol and passphrase fields apply.",
      inputs: {
        ...snmpV3Inputs({
          authProtocolComments:
            "The SNMPv3 authentication protocol, such as SHA. Required when the SNMP mode is Auth, No Priv or Auth, Priv.",
          authPassphraseComments:
            "The SNMPv3 authentication passphrase. Required when the SNMP mode is Auth, No Priv or Auth, Priv.",
          privProtocolComments:
            "The SNMPv3 privacy protocol, such as AES128. Required when the SNMP mode is Auth, Priv.",
          privPassphraseComments:
            "The SNMPv3 privacy passphrase. Required when the SNMP mode is Auth, Priv.",
        }),
        snmpRetry,
        snmpTimeout,
      },
    },
  },
});

const httpCredentials = structuredObjectInput({
  label: "HTTP Credentials",
  comments:
    "HTTP settings used to reach the device's management interface. Required when the device type is Compute Device.",
  inputs: {
    httpUserName: input({
      label: "Username",
      type: "string",
      required: false,
      comments: "The username for the device's HTTP management interface.",
      placeholder: "Enter HTTP username",
      example: "admin",
      clean: cleanString,
    }),
    httpPassword: input({
      label: "Password",
      type: "password",
      required: false,
      comments: "The password for the HTTP username.",
      placeholder: "Enter HTTP password",
      example: "s3cur3P@ssw0rd",
      clean: cleanString,
    }),
    httpPort: input({
      label: "Port",
      type: "string",
      required: false,
      comments: "The port the device's HTTP management interface listens on.",
      placeholder: "Enter HTTP port",
      example: "443",
      clean: cleanString,
    }),
    httpSecure: input({
      label: "Use HTTPS",
      type: "boolean",
      required: false,
      comments: "When true, reaches the management interface over HTTPS.",
      default: "true",
      clean: util.types.toBool,
    }),
  },
});

const deviceTypeInput = input({
  label: "Device Type",
  type: "string",
  required: false,
  comments:
    "The category of device being added. Defaults to Network Device, which covers routers, switches, and wireless controllers.",
  clean: cleanString,
  default: DeviceType.NetworkDevice,
  model: [
    { label: "Network Device", value: DeviceType.NetworkDevice },
    { label: "Compute Device", value: DeviceType.ComputeDevice },
    { label: "Meraki Dashboard", value: DeviceType.MerakiDashboard },
    { label: "Third Party Device", value: DeviceType.ThirdPartyDevice },
  ],
});

const netconfPort = input({
  label: "Netconf Port",
  type: "string",
  required: false,
  comments:
    "The Netconf port on the device. When set, the CLI transport must be SSH.",
  placeholder: "Enter Netconf port",
  example: "830",
  clean: cleanString,
});

export const listNetworkDevicesInputs = {
  connection,
  fetchAll,
  pagination,
  filters,
};

export const getNetworkDeviceInputs = {
  connection,
  deviceId,
};

export const getNetworkDeviceByIpInputs = {
  connection,
  ipAddress,
};

export const getNetworkDeviceBySerialNumberInputs = {
  connection,
  serialNumber,
};

export const countNetworkDevicesInputs = {
  connection,
  filters,
};

export const getNetworkDeviceConfigInputs = {
  connection,
  deviceId,
};

export const addNetworkDeviceInputs = {
  connection,
  ipAddress,
  deviceType: deviceTypeInput,
  cliCredentials,
  snmpCredentials,
  httpCredentials,
  netconfPort,
};

export const deleteNetworkDeviceInputs = {
  connection,
  deviceId,
  cleanConfig,
};

export const resyncNetworkDevicesInputs = {
  connection,
  deviceIds,
  forceSync,
};
