import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { updateHostTagsExamplePayload } from "../../examplePayloads/hosts";
import { cleanGroupingTags } from "../../utils";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { updateHostTags } from "./updateHostTags";
import { getHostDetailsExamplePayload } from "../../examplePayloads/hosts";

const deviceExample = getHostDetailsExamplePayload.data
  .resources?.[0] as Record<string, string>;

const TAGS_PATH = "/devices/entities/devices/tags/v1";

const params = {
  connection: testConnection,
  hostIds: [deviceExample.device_id],
  action: "add",
  tags: ["Finance"],
};

afterEach(() => {
  nock.cleanAll();
});

describe("updateHostTags", () => {
  test("sends the tags as cleaned, without altering them", async () => {
    let body: Record<string, unknown> = {};

    nock(FALCON_BASE)
      .patch(TAGS_PATH, (actual) => {
        body = actual as Record<string, string>;
        return true;
      })
      .reply(200, updateHostTagsExamplePayload.data);

    const { result } = await invoke(updateHostTags, {
      ...params,
      tags: ["FalconGroupingTags/Finance", "FalconGroupingTags/Legal"],
    });

    expect(body).toEqual({
      action: "add",
      device_ids: [deviceExample.device_id],
      tags: ["FalconGroupingTags/Finance", "FalconGroupingTags/Legal"],
    });
    expect(result.data).toEqual(updateHostTagsExamplePayload.data);
  });

  test("refuses an empty Host IDs list, before any request", async () => {
    const scope = nock(FALCON_BASE)
      .patch(TAGS_PATH)
      .reply(200, updateHostTagsExamplePayload.data);

    await expect(
      invoke(updateHostTags, { ...params, hostIds: [] }),
    ).rejects.toThrow(/Host IDs requires at least one value/);
    expect(scope.isDone()).toBe(false);
  });

  test("refuses an empty Tags list, before any request", async () => {
    const scope = nock(FALCON_BASE)
      .patch(TAGS_PATH)
      .reply(200, updateHostTagsExamplePayload.data);

    await expect(
      invoke(updateHostTags, { ...params, tags: cleanGroupingTags([]) }),
    ).rejects.toThrow(/Tags requires at least one value/);
    expect(scope.isDone()).toBe(false);
  });

  test("surfaces a rejected update", async () => {
    nock(FALCON_BASE)
      .patch(TAGS_PATH)
      .reply(400, falconError(400, "invalid tag"));

    await expect(invoke(updateHostTags, params)).rejects.toThrow(
      /status code 400/,
    );
  });
});
