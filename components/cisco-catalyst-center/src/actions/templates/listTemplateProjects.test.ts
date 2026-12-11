import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { listTemplateProjectsExamplePayload } from "../../examplePayloads/templates";
import { catalystFixture } from "../../testHelpers";
import { listTemplateProjects } from "./listTemplateProjects";

const PATH = `${INTENT_API_BASE}/template-programmer/project`;

describe("listTemplateProjects", () => {
  afterEach(() => nock.cleanAll());

  test("returns the bare project array", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(200, listTemplateProjectsExamplePayload.data);

    const { result } = await invoke(listTemplateProjects, { connection });

    expect(result.data).toEqual(listTemplateProjectsExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(500, { message: "internal error" });

    await expect(
      invoke(listTemplateProjects, { connection }),
    ).rejects.toThrow();
  });
});
