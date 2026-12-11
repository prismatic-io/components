import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { getIssueEnrichmentDetailsExamplePayload } from "../../examplePayloads/assurance";
import { catalystFixture, recordRequest } from "../../testHelpers";
import { getIssueEnrichmentDetails } from "./getIssueEnrichmentDetails";

const ISSUE_ID = "d0e1f2a3-b4c5-4678-9d0e-1f2a3b4c5d6e";
const PATH = `${INTENT_API_BASE}/issue-enrichment-details`;

const inputs = { entityType: "issue_id", entityValue: ISSUE_ID };

describe("getIssueEnrichmentDetails", () => {
  afterEach(() => nock.cleanAll());

  test("sends the lookup on request headers rather than the query string", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .matchHeader("entity_type", "issue_id")
      .matchHeader("entity_value", ISSUE_ID)
      .matchHeader("__persistbapioutput", "true")
      .reply(200, getIssueEnrichmentDetailsExamplePayload.data);

    const { result } = await invoke(getIssueEnrichmentDetails, {
      connection,
      ...inputs,
    });

    expect(result.data).toEqual(getIssueEnrichmentDetailsExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("does not send a lookup header whose value is unset", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope.get(PATH).reply(200, sent.reply);

    await invoke(getIssueEnrichmentDetails, {
      connection,
      entityType: undefined as never,
      entityValue: ISSUE_ID,
    });

    expect(sent.requests).toHaveLength(1);
    expect(sent.requests[0].headers).not.toHaveProperty("entity_type");
    expect(sent.requests[0].headers.entity_value).toBe(ISSUE_ID);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(404, { message: "issue not found" });

    await expect(
      invoke(getIssueEnrichmentDetails, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});
