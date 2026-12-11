import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { listLegalCommandsExamplePayload } from "../../examplePayloads/commandRunner";
import { catalystFixture } from "../../testHelpers";
import { listLegalCommands } from "./listLegalCommands";

const PATH = `${INTENT_API_BASE}/network-device-poller/cli/legit-reads`;

describe("listLegalCommands", () => {
  afterEach(() => nock.cleanAll());

  test("returns the permitted read-only commands", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(200, listLegalCommandsExamplePayload.data);

    const { result } = await invoke(listLegalCommands, { connection });

    expect(result.data).toEqual(listLegalCommandsExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(500, { message: "internal error" });

    await expect(invoke(listLegalCommands, { connection })).rejects.toThrow();
  });
});
