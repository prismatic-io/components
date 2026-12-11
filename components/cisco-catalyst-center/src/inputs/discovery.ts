import {
  dynamicObjectInput,
  input,
  structuredObjectInput,
  util,
} from "@prismatic-io/spectral";
import { DiscoveryType } from "../constants";
import { asOptionalStringArray, cleanNumber, cleanString } from "../utils";
import { connection } from "./common";
import { snmpV2Inputs, snmpV3Inputs } from "./snmp";

const discoveryId = input({
  label: "Discovery ID",
  type: "string",
  required: true,
  comments:
    "The numeric identifier of the discovery job, returned when the job is started. Unlike most Catalyst Center identifiers this is a number rather than a UUID.",
  placeholder: "Enter discovery ID",
  example: "42",
  clean: util.types.toString,
});

const name = input({
  label: "Name",
  type: "string",
  required: true,
  comments: "A name for the discovery job, shown in the Catalyst Center UI.",
  placeholder: "Enter discovery name",
  example: "Campus core discovery",
  clean: util.types.toString,
});

const discoveryType = input({
  label: "Discovery Type",
  type: "string",
  required: true,
  comments:
    "How Catalyst Center scans for devices. Single scans one address, Range and CIDR scan a span of addresses, and CDP and LLDP walk outward from a seed device using neighbor discovery.",
  clean: util.types.toString,
  model: [
    { label: "Single", value: DiscoveryType.Single },
    { label: "Range", value: DiscoveryType.Range },
    { label: "Multi Range", value: DiscoveryType.MultiRange },
    { label: "CIDR", value: DiscoveryType.Cidr },
    { label: "CDP", value: DiscoveryType.Cdp },
    { label: "LLDP", value: DiscoveryType.Lldp },
  ],
});

const ipAddressList = input({
  label: "IP Address List",
  type: "string",
  required: true,
  comments:
    "The addresses to scan. Supply a single address for Single, CDP, and LLDP discovery, a hyphenated span such as 10.10.20.1-10.10.20.50 for Range, or a network such as 10.10.20.0/24 for CIDR.",
  placeholder: "Enter IP addresses",
  example: "10.10.20.1-10.10.20.50",
  clean: util.types.toString,
});

const ipFilterList = input({
  label: "IP Filter List",
  type: "string",
  collection: "valuelist",
  required: false,
  comments: "Addresses to exclude from the scan.",
  placeholder: "Enter IP address to exclude",
  example: "10.10.20.25",
  clean: asOptionalStringArray,
});

const globalCredentialIdList = input({
  label: "Global Credential IDs",
  type: "string",
  collection: "valuelist",
  required: false,
  comments:
    "The UUIDs of credentials already saved in Catalyst Center to attempt against discovered devices. Using saved credentials avoids sending device passwords with the request.",
  placeholder: "Enter global credential ID",
  example: "a7b8c9d0-e1f2-4345-8a6b-7c8d9e0f1a2b",
  clean: asOptionalStringArray,
});

const discoveryOptions = structuredObjectInput({
  label: "Discovery Options",
  comments:
    "Optional settings that control how far the scan walks and how devices are contacted.",
  inputs: {
    cdpLevel: input({
      label: "CDP Level",
      type: "string",
      required: false,
      comments:
        "How many CDP neighbor hops out from the seed device to discover. Only used for CDP discovery.",
      placeholder: "Enter CDP level",
      example: "16",
      clean: cleanNumber,
    }),
    lldpLevel: input({
      label: "LLDP Level",
      type: "string",
      required: false,
      comments:
        "How many LLDP neighbor hops out from the seed device to discover. Only used for LLDP discovery.",
      placeholder: "Enter LLDP level",
      example: "16",
      clean: cleanNumber,
    }),
    preferredMgmtIPMethod: input({
      label: "Preferred Management IP Method",
      type: "string",
      required: false,
      comments:
        "Which address Catalyst Center adopts as the device's management IP.",
      clean: cleanString,
      model: [
        { label: "None", value: "None" },
        { label: "Use Loopback", value: "UseLoopBack" },
      ],
    }),
    protocolOrder: input({
      label: "Protocol Order",
      type: "string",
      required: false,
      comments:
        "The order to attempt CLI protocols in, as a comma separated list such as ssh,telnet.",
      placeholder: "Enter protocol order",
      example: "ssh,telnet",
      clean: cleanString,
    }),
    netconfPort: input({
      label: "Netconf Port",
      type: "string",
      required: false,
      comments:
        "The Netconf port to try on discovered devices. Requires SSH to be in the protocol order.",
      placeholder: "Enter Netconf port",
      example: "830",
      clean: cleanString,
    }),
    retry: input({
      label: "Retries",
      type: "string",
      required: false,
      comments: "How many times to retry contacting a device before giving up.",
      placeholder: "Enter retry count",
      example: "3",
      clean: cleanNumber,
    }),
    timeout: input({
      label: "Timeout",
      type: "string",
      required: false,
      comments: "How long to wait for a device to respond, in seconds.",
      placeholder: "Enter timeout in seconds",
      example: "5",
      clean: cleanNumber,
    }),
  },
});

const discoverySnmpCredentials = dynamicObjectInput({
  label: "SNMP Credentials",
  required: false,
  comments:
    "SNMP settings to attempt against discovered devices. Leave blank when the scan uses global credential IDs instead.",
  configurations: {
    v2: {
      label: "SNMPv2",
      comments:
        "Poll with SNMPv2 community strings. Supply at least one community string.",
      inputs: snmpV2Inputs({
        readCommunityComments:
          "The SNMP read-only community string to attempt.",
        writeCommunityComments:
          "The SNMP read-write community string to attempt.",
      }),
    },
    v3: {
      label: "SNMPv3",
      comments:
        "Poll with an SNMPv3 user. The security level decides which protocol and passphrase fields apply.",
      inputs: snmpV3Inputs({
        authProtocolComments:
          "The SNMPv3 authentication protocol, such as SHA.",
        authPassphraseComments:
          "The SNMPv3 authentication passphrase to attempt. Required when the mode is Auth, No Priv or Auth, Priv.",
        privProtocolComments: "The SNMPv3 privacy protocol, such as AES128.",
        privPassphraseComments:
          "The SNMPv3 privacy passphrase to attempt. Required when the mode is Auth, Priv.",
      }),
    },
  },
});

const discoveryCliCredentials = structuredObjectInput({
  label: "CLI Credentials",
  comments:
    "CLI credentials to attempt against discovered devices. Each list is tried in order. Leave blank when the scan uses global credential IDs instead.",
  inputs: {
    userNameList: input({
      label: "Usernames",
      type: "string",
      collection: "valuelist",
      required: false,
      comments: "Usernames to attempt, in order.",
      placeholder: "Enter username",
      example: "netadmin",
      clean: asOptionalStringArray,
    }),
    passwordList: input({
      label: "Passwords",
      type: "password",
      collection: "valuelist",
      required: false,
      comments: "Passwords to attempt, paired with the usernames above.",
      placeholder: "Enter password",
      example: "s3cur3P@ssw0rd",
      clean: asOptionalStringArray,
    }),
    enablePasswordList: input({
      label: "Enable Passwords",
      type: "password",
      collection: "valuelist",
      required: false,
      comments:
        "Privileged EXEC (enable) passwords to attempt on devices that require one.",
      placeholder: "Enter enable password",
      example: "En@bleP@ss",
      clean: asOptionalStringArray,
    }),
  },
});

export const startDiscoveryInputs = {
  connection,
  name,
  discoveryType,
  ipAddressList,
  globalCredentialIdList,
  ipFilterList,
  discoveryCliCredentials,
  discoverySnmpCredentials,
  discoveryOptions,
};

export const getDiscoveryInputs = {
  connection,
  discoveryId,
};

export const deleteDiscoveryInputs = {
  connection,
  discoveryId,
};

export const listDiscoveryDevicesInputs = {
  connection,
  discoveryId,
};
