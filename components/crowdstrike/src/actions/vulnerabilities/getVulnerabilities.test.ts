import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { getVulnerabilitiesExamplePayload } from "../../examplePayloads/vulnerabilities";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { getVulnerabilities } from "./getVulnerabilities";

const vulnerabilityExample = getVulnerabilitiesExamplePayload.data
  .resources?.[0] as Record<string, string>;

const VULNERABILITIES_PATH = "/spotlight/entities/vulnerabilities/v2";

afterEach(() => {
  nock.cleanAll();
});

describe("getVulnerabilities", () => {
  test("returns the full records for the requested vulnerabilities", async () => {
    nock(FALCON_BASE)
      .get(VULNERABILITIES_PATH)
      .query({ ids: vulnerabilityExample.id })
      .reply(200, getVulnerabilitiesExamplePayload.data);

    const { result } = await invoke(getVulnerabilities, {
      connection: testConnection,
      vulnerabilityIds: [vulnerabilityExample.id],
    });

    expect(result.data).toEqual(getVulnerabilitiesExamplePayload.data);
  });

  test("refuses an empty Vulnerability IDs list, before any request", async () => {
    const scope = nock(FALCON_BASE)
      .get(VULNERABILITIES_PATH)
      .query(true)
      .reply(200, getVulnerabilitiesExamplePayload.data);

    await expect(
      invoke(getVulnerabilities, {
        connection: testConnection,
        vulnerabilityIds: [],
      }),
    ).rejects.toThrow(/Vulnerability IDs requires at least one value/);
    expect(scope.isDone()).toBe(false);
  });

  test("surfaces a rejected lookup", async () => {
    nock(FALCON_BASE)
      .get(VULNERABILITIES_PATH)
      .query(true)
      .reply(404, falconError(404, "vulnerability not found"));

    await expect(
      invoke(getVulnerabilities, {
        connection: testConnection,
        vulnerabilityIds: ["missing"],
      }),
    ).rejects.toThrow(/status code 404/);
  });
});
