import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { startDiscoveryExamplePayload } from "../../examplePayloads/discovery";
import { startDiscoveryInputs } from "../../inputs";
import { catalystFixture, recordRequest } from "../../testHelpers";
import { startDiscovery } from "./startDiscovery";

const CREDENTIAL_ID = "a7b8c9d0-e1f2-4345-8a6b-7c8d9e0f1a2b";
const PATH = `${INTENT_API_BASE}/discovery`;

const snmpV2Credentials = {
  configuration: "v2" as const,
  values: {
    snmpROCommunity: "public",
    snmpRWCommunity: undefined,
  },
};

const snmpV3Credentials = {
  configuration: "v3" as const,
  values: {
    snmpMode: "authPriv",
    snmpUserName: "snmpuser",
    snmpAuthProtocol: "SHA",
    snmpAuthPassphrase: "AuthP@ssphr@se",
    snmpPrivProtocol: "AES128",
    snmpPrivPassphrase: "Pr1vP@ssphr@se",
  },
};

const blankDiscoveryOptions = {
  cdpLevel: undefined,
  lldpLevel: undefined,
  preferredMgmtIPMethod: undefined,
  protocolOrder: undefined,
  netconfPort: undefined,
  retry: undefined,
  timeout: undefined,
};

const inputs = {
  name: "Campus core discovery",
  discoveryType: "Range",
  ipAddressList: "10.10.20.1-10.10.20.50",
  globalCredentialIdList: [CREDENTIAL_ID],
  ipFilterList: undefined,
  discoveryCliCredentials: {
    userNameList: ["netadmin"],
    passwordList: ["s3cur3P@ssw0rd"],
    enablePasswordList: [],
  },
  discoverySnmpCredentials: snmpV2Credentials,
  discoveryOptions: {
    ...blankDiscoveryOptions,
    protocolOrder: "ssh",
    retry: 3,
    timeout: 5,
  },
};

describe("startDiscovery", () => {
  afterEach(() => nock.cleanAll());

  test("flattens the credential and option groups and drops the empty filter list", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .post(PATH, {
        name: "Campus core discovery",
        discoveryType: "Range",
        ipAddressList: "10.10.20.1-10.10.20.50",
        globalCredentialIdList: [CREDENTIAL_ID],
        userNameList: ["netadmin"],
        passwordList: ["s3cur3P@ssw0rd"],
        enablePasswordList: [],
        snmpVersion: "v2",
        snmpROCommunity: "public",
        protocolOrder: "ssh",
        retry: 3,
        timeout: 5,
      })
      .reply(200, startDiscoveryExamplePayload.data);

    const { result } = await invoke(startDiscovery, { connection, ...inputs });

    expect(result.data).toEqual(startDiscoveryExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("sends the SNMPv3 configuration key as snmpVersion with the v3 fields", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .post(PATH, {
        name: "Campus core discovery",
        discoveryType: "Range",
        ipAddressList: "10.10.20.1-10.10.20.50",
        globalCredentialIdList: [CREDENTIAL_ID],
        userNameList: ["netadmin"],
        passwordList: ["s3cur3P@ssw0rd"],
        enablePasswordList: [],
        snmpVersion: "v3",
        snmpMode: "authPriv",
        snmpUserName: "snmpuser",
        snmpAuthProtocol: "SHA",
        snmpAuthPassphrase: "AuthP@ssphr@se",
        snmpPrivProtocol: "AES128",
        snmpPrivPassphrase: "Pr1vP@ssphr@se",
        protocolOrder: "ssh",
        retry: 3,
        timeout: 5,
      })
      .reply(200, startDiscoveryExamplePayload.data);

    const { result } = await invoke(startDiscovery, {
      connection,
      ...inputs,
      discoverySnmpCredentials: snmpV3Credentials,
    });

    expect(result.data).toEqual(startDiscoveryExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("sends no SNMP fields when the SNMP group is left unselected", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .post(PATH, {
        name: "Campus core discovery",
        discoveryType: "Range",
        ipAddressList: "10.10.20.1-10.10.20.50",
        globalCredentialIdList: [CREDENTIAL_ID],
        userNameList: ["netadmin"],
        passwordList: ["s3cur3P@ssw0rd"],
        enablePasswordList: [],
        protocolOrder: "ssh",
        retry: 3,
        timeout: 5,
      })
      .reply(200, startDiscoveryExamplePayload.data);

    const { result } = await invoke(startDiscovery, {
      connection,
      ...inputs,
      discoverySnmpCredentials:
        undefined as unknown as typeof snmpV2Credentials,
    });

    expect(result.data).toEqual(startDiscoveryExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.post(PATH).reply(400, { message: "duplicate discovery name" });

    await expect(
      invoke(startDiscovery, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("startDiscovery request construction", () => {
  afterEach(() => nock.cleanAll());

  test("cleans blank CLI credential lists to undefined", () => {
    const { inputs } = startDiscoveryInputs.discoveryCliCredentials;
    expect(inputs.userNameList.clean?.([])).toBeUndefined();
    expect(inputs.passwordList.clean?.([])).toBeUndefined();
    expect(inputs.enablePasswordList.clean?.([])).toBeUndefined();
  });

  test("cleans a blank credential or exclusion list to undefined and keeps a filled one", () => {
    expect(
      startDiscoveryInputs.globalCredentialIdList.clean?.([]),
    ).toBeUndefined();
    expect(startDiscoveryInputs.ipFilterList.clean?.([])).toBeUndefined();
    expect(startDiscoveryInputs.ipFilterList.clean?.(["10.10.20.25"])).toEqual([
      "10.10.20.25",
    ]);
  });

  test("omits every unset list and group from the body", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .post(`${INTENT_API_BASE}/discovery`)
      .query(true)
      .reply(200, sent.reply);

    await invoke(startDiscovery, {
      connection,
      name: "Campus core discovery",
      discoveryType: "Range",
      ipAddressList: "10.10.20.1-10.10.20.50",
      globalCredentialIdList: undefined,
      ipFilterList: undefined,
      discoveryCliCredentials: {
        userNameList: undefined,
        passwordList: undefined,
        enablePasswordList: undefined,
      },
      discoverySnmpCredentials: undefined as never,
      discoveryOptions: blankDiscoveryOptions,
    });

    expect(sent.requests).toHaveLength(1);
    expect(sent.requests[0].body).toEqual({
      name: "Campus core discovery",
      discoveryType: "Range",
      ipAddressList: "10.10.20.1-10.10.20.50",
    });
  });
});
