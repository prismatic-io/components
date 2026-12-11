import { input, util } from "@prismatic-io/spectral";
import { SnmpMode } from "../constants";
import type { SnmpV2InputComments, SnmpV3InputComments } from "../types";
import { cleanNumber, cleanString } from "../utils";

export const snmpRetry = input({
  label: "Retries",
  type: "string",
  required: false,
  comments: "The number of times to retry a failed SNMP poll.",
  placeholder: "Enter retry count",
  example: "3",
  clean: cleanNumber,
});

export const snmpTimeout = input({
  label: "Timeout",
  type: "string",
  required: false,
  comments: "How long to wait for an SNMP response, in seconds.",
  placeholder: "Enter timeout in seconds",
  example: "5",
  clean: cleanNumber,
});

export const snmpV2Inputs = ({
  readCommunityComments,
  writeCommunityComments,
}: SnmpV2InputComments) => ({
  snmpROCommunity: input({
    label: "Read Community",
    type: "password",
    required: false,
    comments: readCommunityComments,
    placeholder: "Enter read community string",
    example: "public",
    clean: cleanString,
  }),
  snmpRWCommunity: input({
    label: "Write Community",
    type: "password",
    required: false,
    comments: writeCommunityComments,
    placeholder: "Enter write community string",
    example: "private",
    clean: cleanString,
  }),
});

export const snmpV3Inputs = ({
  authProtocolComments,
  authPassphraseComments,
  privProtocolComments,
  privPassphraseComments,
}: SnmpV3InputComments) => ({
  snmpMode: input({
    label: "Mode",
    type: "string",
    required: true,
    comments: "The SNMPv3 security level.",
    clean: util.types.toString,
    model: [
      { label: "No Auth, No Priv", value: SnmpMode.NoAuthNoPriv },
      { label: "Auth, No Priv", value: SnmpMode.AuthNoPriv },
      { label: "Auth, Priv", value: SnmpMode.AuthPriv },
    ],
  }),
  snmpUserName: input({
    label: "SNMPv3 Username",
    type: "string",
    required: true,
    comments:
      "The SNMPv3 user configured on the device, which Catalyst Center authenticates as.",
    placeholder: "Enter SNMPv3 username",
    example: "snmpuser",
    clean: util.types.toString,
  }),
  snmpAuthProtocol: input({
    label: "SNMPv3 Auth Protocol",
    type: "string",
    required: false,
    comments: authProtocolComments,
    placeholder: "Enter auth protocol",
    example: "SHA",
    clean: cleanString,
  }),
  snmpAuthPassphrase: input({
    label: "SNMPv3 Auth Passphrase",
    type: "password",
    required: false,
    comments: authPassphraseComments,
    placeholder: "Enter auth passphrase",
    example: "AuthP@ssphr@se",
    clean: cleanString,
  }),
  snmpPrivProtocol: input({
    label: "SNMPv3 Privacy Protocol",
    type: "string",
    required: false,
    comments: privProtocolComments,
    placeholder: "Enter privacy protocol",
    example: "AES128",
    clean: cleanString,
  }),
  snmpPrivPassphrase: input({
    label: "SNMPv3 Privacy Passphrase",
    type: "password",
    required: false,
    comments: privPassphraseComments,
    placeholder: "Enter privacy passphrase",
    example: "Pr1vP@ssphr@se",
    clean: cleanString,
  }),
});
