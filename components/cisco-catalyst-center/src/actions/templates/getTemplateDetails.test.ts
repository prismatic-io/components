import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { getTemplateDetailsExamplePayload } from "../../examplePayloads/templates";
import {
  catalystFixture,
  FREE_TEXT,
  FREE_TEXT_ENCODED,
  recordRequest,
} from "../../testHelpers";
import { getTemplateDetails } from "./getTemplateDetails";

const TEMPLATE_ID = "b2c3d4e5-f6a7-4890-8b1c-2d3e4f5a6b7c";
const PATH = `${INTENT_API_BASE}/template-programmer/template/${TEMPLATE_ID}`;

const inputs = { templateId: TEMPLATE_ID };

describe("getTemplateDetails", () => {
  afterEach(() => nock.cleanAll());

  test("returns the template body and its variables", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(200, getTemplateDetailsExamplePayload.data);

    const { result } = await invoke(getTemplateDetails, {
      connection,
      ...inputs,
    });

    expect(result.data).toEqual(getTemplateDetailsExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(404, { message: "template not found" });

    await expect(
      invoke(getTemplateDetails, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("getTemplateDetails request construction", () => {
  afterEach(() => nock.cleanAll());

  test("encodes a free-text templateId in the request path", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .get((uri) =>
        uri.startsWith(`${INTENT_API_BASE}/template-programmer/template/`),
      )
      .query(true)
      .reply(200, sent.reply);

    await invoke(getTemplateDetails, { connection, templateId: FREE_TEXT });

    expect(sent.requests.map((request) => request.uri.split("?")[0])).toEqual([
      `${INTENT_API_BASE}/template-programmer/template/${FREE_TEXT_ENCODED}`,
    ]);
  });
});
