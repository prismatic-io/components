import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { initiatePathTraceExamplePayload } from "../../examplePayloads/pathTrace";
import { catalystFixture, recordRequest } from "../../testHelpers";
import { initiatePathTrace } from "./initiatePathTrace";

const PATH = `${INTENT_API_BASE}/flow-analysis`;

const inputs = {
  sourceIP: "10.10.20.51",
  destIP: "10.10.30.72",
  flowDetails: { sourcePort: 50000, destPort: 443, protocol: "TCP" },
  traceOptions: {
    inclusions: ["INTERFACE-STATS"],
    controlPath: false,
    periodicRefresh: false,
  },
};

describe("initiatePathTrace", () => {
  afterEach(() => nock.cleanAll());

  test("flattens the flow details and trace options into the request body", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .post(PATH, {
        sourceIP: "10.10.20.51",
        destIP: "10.10.30.72",
        sourcePort: 50000,
        destPort: 443,
        protocol: "TCP",
        inclusions: ["INTERFACE-STATS"],
        controlPath: false,
        periodicRefresh: false,
      })
      .reply(200, initiatePathTraceExamplePayload.data);

    const { result } = await invoke(initiatePathTrace, {
      connection,
      ...inputs,
    });

    expect(result.data).toEqual(initiatePathTraceExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.post(PATH).reply(400, { message: "invalid address" });

    await expect(
      invoke(initiatePathTrace, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("initiatePathTrace request construction", () => {
  afterEach(() => nock.cleanAll());

  test("omits the unset flow details and inclusions, and sends unchecked flags as false", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .post(`${INTENT_API_BASE}/flow-analysis`)
      .query(true)
      .reply(200, sent.reply);

    await invoke(initiatePathTrace, {
      connection,
      sourceIP: "10.10.20.51",
      destIP: "10.10.30.72",
      flowDetails: {
        sourcePort: undefined,
        destPort: undefined,
        protocol: undefined,
      },
      traceOptions: {
        inclusions: [],
        controlPath: false,
        periodicRefresh: false,
      },
    });

    expect(sent.requests).toHaveLength(1);
    expect(sent.requests[0].body).toEqual({
      sourceIP: "10.10.20.51",
      destIP: "10.10.30.72",
      controlPath: false,
      periodicRefresh: false,
    });
  });
});
