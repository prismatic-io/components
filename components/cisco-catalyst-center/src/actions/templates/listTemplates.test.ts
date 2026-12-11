import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { listTemplatesExamplePayload } from "../../examplePayloads/templates";
import { listTemplatesInputs } from "../../inputs";
import { catalystFixture, queryOf, recordRequest } from "../../testHelpers";
import { listTemplates } from "./listTemplates";

const PROJECT_ID = "c3d4e5f6-a7b8-4901-9c2d-3e4f5a6b7c8d";
const PATH = `${INTENT_API_BASE}/template-programmer/template`;

const inputs = {
  projectId: PROJECT_ID,
  filters: {
    projectNames: undefined,
    softwareType: "IOS-XE",
    productFamily: "Switches and Hubs",
    unCommitted: true as const,
  },
};

describe("listTemplates", () => {
  afterEach(() => nock.cleanAll());

  test("omits an empty project name list and sends the remaining filters", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query({
        projectId: PROJECT_ID,
        softwareType: "IOS-XE",
        productFamily: "Switches and Hubs",
        unCommitted: "true",
      })
      .reply(200, listTemplatesExamplePayload.data);

    const { result } = await invoke(listTemplates, { connection, ...inputs });

    expect(result.data).toEqual(listTemplatesExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).query(true).reply(500, { message: "internal error" });

    await expect(
      invoke(listTemplates, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("listTemplates request construction", () => {
  afterEach(() => nock.cleanAll());

  test("cleans a blank project name list to undefined and keeps a filled one", () => {
    const { inputs } = listTemplatesInputs.filters;
    expect(inputs.projectNames.clean?.([])).toBeUndefined();
    expect(inputs.projectNames.clean?.(["Onboarding"])).toEqual(["Onboarding"]);
  });

  test("cleans an unchecked uncommitted filter to undefined", () => {
    const { inputs } = listTemplatesInputs.filters;
    expect(inputs.unCommitted.clean?.(false)).toBeUndefined();
    expect(inputs.unCommitted.clean?.(true)).toBe(true);
  });

  test("omits the unset project and filters from the query", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest([]);
    scope
      .get(`${INTENT_API_BASE}/template-programmer/template`)
      .query(true)
      .reply(200, sent.reply);

    await invoke(listTemplates, {
      connection,
      projectId: undefined,
      filters: {
        projectNames: undefined,
        softwareType: undefined,
        productFamily: undefined,
        unCommitted: undefined,
      },
    });

    expect(sent.requests).toHaveLength(1);
    expect(queryOf(sent.requests[0].uri)).toEqual({});
  });
});
