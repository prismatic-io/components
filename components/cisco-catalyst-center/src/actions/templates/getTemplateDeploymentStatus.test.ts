import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { getTemplateDeploymentStatusExamplePayload } from "../../examplePayloads/templates";
import {
  catalystFixture,
  FREE_TEXT,
  FREE_TEXT_ENCODED,
  recordRequest,
} from "../../testHelpers";
import { getTemplateDeploymentStatus } from "./getTemplateDeploymentStatus";

const DEPLOYMENT_ID = "d4e5f6a7-b8c9-4012-8d3e-4f5a6b7c8d9e";
const PATH = `${INTENT_API_BASE}/template-programmer/template/deploy/status/${DEPLOYMENT_ID}`;

const inputs = { deploymentId: DEPLOYMENT_ID };

describe("getTemplateDeploymentStatus", () => {
  afterEach(() => nock.cleanAll());

  test("returns the per-device deployment outcome", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(200, getTemplateDeploymentStatusExamplePayload.data);

    const { result } = await invoke(getTemplateDeploymentStatus, {
      connection,
      ...inputs,
    });

    expect(result.data).toEqual(getTemplateDeploymentStatusExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(404, { message: "deployment not found" });

    await expect(
      invoke(getTemplateDeploymentStatus, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("getTemplateDeploymentStatus request construction", () => {
  afterEach(() => nock.cleanAll());

  test("encodes a free-text deploymentId in the request path", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .get((uri) =>
        uri.startsWith(
          `${INTENT_API_BASE}/template-programmer/template/deploy/status/`,
        ),
      )
      .query(true)
      .reply(200, sent.reply);

    await invoke(getTemplateDeploymentStatus, {
      connection,
      deploymentId: FREE_TEXT,
    });

    expect(sent.requests.map((request) => request.uri.split("?")[0])).toEqual([
      `${INTENT_API_BASE}/template-programmer/template/deploy/status/${FREE_TEXT_ENCODED}`,
    ]);
  });
});
