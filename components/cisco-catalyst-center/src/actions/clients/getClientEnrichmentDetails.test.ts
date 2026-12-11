import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { getClientEnrichmentDetailsExamplePayload } from "../../examplePayloads/clients";
import { catalystFixture, recordRequest } from "../../testHelpers";
import { getClientEnrichmentDetails } from "./getClientEnrichmentDetails";

const MAC_ADDRESS = "f8:7b:20:67:62:80";
const PATH = `${INTENT_API_BASE}/client-enrichment-details`;

const inputs = {
  entityType: "mac_address",
  entityValue: MAC_ADDRESS,
  issueCategory: "connectivity",
};

describe("getClientEnrichmentDetails", () => {
  afterEach(() => nock.cleanAll());

  test("sends the lookup on request headers rather than the query string", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .matchHeader("entity_type", "mac_address")
      .matchHeader("entity_value", MAC_ADDRESS)
      .matchHeader("issueCategory", "connectivity")
      .matchHeader("__persistbapioutput", "true")
      .reply(200, getClientEnrichmentDetailsExamplePayload.data);

    const { result } = await invoke(getClientEnrichmentDetails, {
      connection,
      ...inputs,
    });

    expect(result.data).toEqual(getClientEnrichmentDetailsExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(404, { message: "client not found" });

    await expect(
      invoke(getClientEnrichmentDetails, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("getClientEnrichmentDetails request construction", () => {
  afterEach(() => nock.cleanAll());

  test("omits the issue category header when it is not set", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest([]);
    scope
      .get(`${INTENT_API_BASE}/client-enrichment-details`)
      .query(true)
      .reply(200, sent.reply);

    await invoke(getClientEnrichmentDetails, {
      connection,
      entityType: "mac_address",
      entityValue: "f8:7b:20:67:62:80",
      issueCategory: undefined,
    });

    expect(sent.requests).toHaveLength(1);
    const { headers } = sent.requests[0];
    expect(headers.entity_type).toBe("mac_address");
    expect(headers.entity_value).toBe("f8:7b:20:67:62:80");
    expect(Object.keys(headers)).not.toContain("issuecategory");
  });
});
