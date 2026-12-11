import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { addNetworkDeviceExamplePayload } from "../../examplePayloads/devices";
import { addNetworkDeviceInputs } from "../../inputs";
import { catalystFixture, recordRequest } from "../../testHelpers";
import { addNetworkDevice } from "./addNetworkDevice";

const PATH = `${INTENT_API_BASE}/network-device`;

const snmpV2Credentials = {
  configuration: "v2" as const,
  values: {
    snmpROCommunity: "public",
    snmpRWCommunity: undefined,
    snmpRetry: undefined,
    snmpTimeout: undefined,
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
    snmpRetry: 3,
    snmpTimeout: 5,
  },
};

const inputs = {
  ipAddress: "10.10.20.51",
  deviceType: "NETWORK_DEVICE",
  netconfPort: "830",
  cliCredentials: {
    userName: "netadmin",
    password: "s3cur3P@ssw0rd",
    enablePassword: undefined,
    cliTransport: "ssh",
  },
  snmpCredentials: snmpV2Credentials,
  httpCredentials: {
    httpUserName: undefined,
    httpPassword: undefined,
    httpPort: undefined,
    httpSecure: false,
  },
};

describe("addNetworkDevice", () => {
  afterEach(() => nock.cleanAll());

  test("wraps the address in an array and flattens the credential groups", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .post(PATH, {
        ipAddress: ["10.10.20.51"],
        type: "NETWORK_DEVICE",
        netconfPort: "830",
        userName: "netadmin",
        password: "s3cur3P@ssw0rd",
        cliTransport: "ssh",
        snmpVersion: "v2",
        snmpROCommunity: "public",
        httpSecure: false,
      })
      .reply(200, addNetworkDeviceExamplePayload.data);

    const { result } = await invoke(addNetworkDevice, {
      connection,
      ...inputs,
    });

    expect(result.data).toEqual(addNetworkDeviceExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("sends the SNMPv3 configuration key as snmpVersion with the v3 fields", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .post(PATH, {
        ipAddress: ["10.10.20.51"],
        type: "NETWORK_DEVICE",
        netconfPort: "830",
        userName: "netadmin",
        password: "s3cur3P@ssw0rd",
        cliTransport: "ssh",
        snmpVersion: "v3",
        snmpMode: "authPriv",
        snmpUserName: "snmpuser",
        snmpAuthProtocol: "SHA",
        snmpAuthPassphrase: "AuthP@ssphr@se",
        snmpPrivProtocol: "AES128",
        snmpPrivPassphrase: "Pr1vP@ssphr@se",
        snmpRetry: 3,
        snmpTimeout: 5,
        httpSecure: false,
      })
      .reply(200, addNetworkDeviceExamplePayload.data);

    const { result } = await invoke(addNetworkDevice, {
      connection,
      ...inputs,
      snmpCredentials: snmpV3Credentials,
    });

    expect(result.data).toEqual(addNetworkDeviceExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("sends no SNMP fields when the SNMP group is left unselected", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .post(PATH, {
        ipAddress: ["10.10.20.51"],
        type: "NETWORK_DEVICE",
        netconfPort: "830",
        userName: "netadmin",
        password: "s3cur3P@ssw0rd",
        cliTransport: "ssh",
        httpSecure: false,
      })
      .reply(200, addNetworkDeviceExamplePayload.data);

    const { result } = await invoke(addNetworkDevice, {
      connection,
      ...inputs,
      snmpCredentials: undefined as unknown as typeof snmpV2Credentials,
    });

    expect(result.data).toEqual(addNetworkDeviceExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.post(PATH).reply(400, { message: "invalid device" });

    await expect(
      invoke(addNetworkDevice, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("addNetworkDevice request construction", () => {
  afterEach(() => nock.cleanAll());

  test("defaults Use HTTPS to true, matching the API default", () => {
    const { inputs } = addNetworkDeviceInputs.httpCredentials;
    expect(inputs.httpSecure.default).toBe("true");
  });

  test("omits every unset credential group, the device type and the Netconf port from the body", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .post(`${INTENT_API_BASE}/network-device`)
      .query(true)
      .reply(200, sent.reply);

    await invoke(addNetworkDevice, {
      connection,
      ipAddress: "10.10.20.51",
      deviceType: undefined,
      cliCredentials: {
        userName: undefined,
        password: undefined,
        enablePassword: undefined,
        cliTransport: undefined,
      },
      snmpCredentials: undefined as never,
      httpCredentials: {
        httpUserName: undefined,
        httpPassword: undefined,
        httpPort: undefined,
        httpSecure: true,
      },
      netconfPort: undefined,
    });

    expect(sent.requests).toHaveLength(1);
    expect(sent.requests[0].body).toEqual({
      ipAddress: ["10.10.20.51"],
      httpSecure: true,
    });
  });
});
