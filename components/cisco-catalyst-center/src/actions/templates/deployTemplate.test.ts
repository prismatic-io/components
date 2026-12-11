import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { deployTemplateExamplePayload } from "../../examplePayloads/templates";
import { catalystFixture, recordRequest } from "../../testHelpers";
import { deployTemplate } from "./deployTemplate";

const TEMPLATE_ID = "b2c3d4e5-f6a7-4890-8b1c-2d3e4f5a6b7c";
const TARGET_INFO = [
  {
    id: "10.10.20.51",
    type: "MANAGED_DEVICE_IP",
    params: { vlanId: "100" },
  },
];
const PATH = `${INTENT_API_BASE}/template-programmer/template/deploy`;

const inputs = {
  templateId: TEMPLATE_ID,
  targetInfo: TARGET_INFO,
  deploymentOptions: {
    isComposite: false,
    mainTemplateId: undefined,
    forcePushTemplate: true,
  },
};

describe("deployTemplate", () => {
  afterEach(() => nock.cleanAll());

  test("flattens the deployment options into the request body", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .post(PATH, {
        templateId: TEMPLATE_ID,
        targetInfo: TARGET_INFO,
        isComposite: false,
        forcePushTemplate: true,
      })
      .reply(200, deployTemplateExamplePayload.data);

    const { result } = await invoke(deployTemplate, { connection, ...inputs });

    expect(result.data).toEqual(deployTemplateExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.post(PATH).reply(400, { message: "invalid target" });

    await expect(
      invoke(deployTemplate, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("deployTemplate request construction", () => {
  afterEach(() => nock.cleanAll());

  test("omits mainTemplateId when unset, and sends unchecked flags as false", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .post(`${INTENT_API_BASE}/template-programmer/template/deploy`)
      .query(true)
      .reply(200, sent.reply);

    await invoke(deployTemplate, {
      connection,
      templateId: "b2c3d4e5",
      targetInfo: [{ id: "10.10.20.51", type: "MANAGED_DEVICE_IP" }],
      deploymentOptions: {
        isComposite: false,
        mainTemplateId: undefined,
        forcePushTemplate: false,
      },
    });

    expect(sent.requests).toHaveLength(1);
    expect(sent.requests[0].body).toEqual({
      templateId: "b2c3d4e5",
      targetInfo: [{ id: "10.10.20.51", type: "MANAGED_DEVICE_IP" }],
      isComposite: false,
      forcePushTemplate: false,
    });
  });
});
