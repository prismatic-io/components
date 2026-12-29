import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { getRemediationsExamplePayload } from "../../examplePayloads/vulnerabilities";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { getRemediations } from "./getRemediations";

const REMEDIATIONS_PATH = "/spotlight/entities/remediations/v2";
const REMEDIATION_ID = "0123456789abcdef0123456789abcdef";

afterEach(() => {
  nock.cleanAll();
});

describe("getRemediations", () => {
  test("returns the remediation records for the requested IDs", async () => {
    nock(FALCON_BASE)
      .get(REMEDIATIONS_PATH)
      .query({ ids: REMEDIATION_ID })
      .reply(200, getRemediationsExamplePayload.data);

    const { result } = await invoke(getRemediations, {
      connection: testConnection,
      remediationIds: [REMEDIATION_ID],
    });

    expect(result.data).toEqual(getRemediationsExamplePayload.data);
  });

  test("refuses an empty Remediation IDs list, before any request", async () => {
    const scope = nock(FALCON_BASE)
      .get(REMEDIATIONS_PATH)
      .query(true)
      .reply(200, getRemediationsExamplePayload.data);

    await expect(
      invoke(getRemediations, {
        connection: testConnection,
        remediationIds: [],
      }),
    ).rejects.toThrow(/Remediation IDs requires at least one value/);
    expect(scope.isDone()).toBe(false);
  });

  test("surfaces a rejected lookup", async () => {
    nock(FALCON_BASE)
      .get(REMEDIATIONS_PATH)
      .query(true)
      .reply(404, falconError(404, "remediation not found"));

    await expect(
      invoke(getRemediations, {
        connection: testConnection,
        remediationIds: ["missing"],
      }),
    ).rejects.toThrow(/status code 404/);
  });
});
