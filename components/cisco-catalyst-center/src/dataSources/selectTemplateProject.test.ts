import { invokeDataSource } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../constants";
import { listTemplateProjectsExamplePayload } from "../examplePayloads/templates";
import { catalystFixture } from "../testHelpers";
import { selectTemplateProject } from "./selectTemplateProject";

const PATH = `${INTENT_API_BASE}/template-programmer/project`;

describe("selectTemplateProject", () => {
  afterEach(() => nock.cleanAll());

  test("returns key and label elements for every project", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(200, listTemplateProjectsExamplePayload.data);

    const { result } = await invokeDataSource(selectTemplateProject, {
      connection,
    });

    expect(result).toEqual([
      {
        key: "c3d4e5f6-a7b8-4901-9c2d-3e4f5a6b7c8d",
        label: "Onboarding Configuration",
      },
    ]);
    for (const element of result) {
      expect(element).toHaveProperty("key");
      expect(element).toHaveProperty("label");
    }
    expect(scope.isDone()).toBe(true);
  });

  test("falls back to the UUID for an unnamed project", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(200, [{ id: "project-1" }]);

    const { result } = await invokeDataSource(selectTemplateProject, {
      connection,
    });

    expect(result).toEqual([{ key: "project-1", label: "project-1" }]);
  });

  test("returns an empty list when no projects exist", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(200, []);

    const { result } = await invokeDataSource(selectTemplateProject, {
      connection,
    });

    expect(result).toEqual([]);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(500, { message: "internal error" });

    await expect(
      invokeDataSource(selectTemplateProject, { connection }),
    ).rejects.toThrow();
  });
});
