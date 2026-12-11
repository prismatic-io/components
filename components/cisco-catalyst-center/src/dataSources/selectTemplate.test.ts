import { invokeDataSource } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../constants";
import { listTemplatesExamplePayload } from "../examplePayloads/templates";
import { catalystFixture } from "../testHelpers";
import { selectTemplate } from "./selectTemplate";

const PATH = `${INTENT_API_BASE}/template-programmer/template`;

describe("selectTemplate", () => {
  afterEach(() => nock.cleanAll());

  test("qualifies the template label with its project", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(200, listTemplatesExamplePayload.data);

    const { result } = await invokeDataSource(selectTemplate, { connection });

    expect(result).toEqual([
      {
        key: "b2c3d4e5-f6a7-4890-8b1c-2d3e4f5a6b7c",
        label: "Onboarding Configuration / Access Port VLAN",
      },
    ]);
    for (const element of result) {
      expect(element).toHaveProperty("key");
      expect(element).toHaveProperty("label");
    }
    expect(scope.isDone()).toBe(true);
  });

  test("falls back to the bare name and then the UUID", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .reply(200, [
        { templateId: "template-1", name: "Access Port VLAN" },
        { templateId: "template-2" },
      ]);

    const { result } = await invokeDataSource(selectTemplate, { connection });

    expect(result).toEqual([
      { key: "template-1", label: "Access Port VLAN" },
      { key: "template-2", label: "template-2" },
    ]);
  });

  test("returns an empty list when no templates exist", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(200, []);

    const { result } = await invokeDataSource(selectTemplate, { connection });

    expect(result).toEqual([]);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(500, { message: "internal error" });

    await expect(
      invokeDataSource(selectTemplate, { connection }),
    ).rejects.toThrow();
  });
});
