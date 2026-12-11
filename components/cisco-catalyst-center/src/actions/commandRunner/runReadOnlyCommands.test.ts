import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { runReadOnlyCommandsExamplePayload } from "../../examplePayloads/commandRunner";
import { catalystFixture, recordRequest } from "../../testHelpers";
import { runReadOnlyCommands } from "./runReadOnlyCommands";

const DEVICE_ID = "1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d";
const PATH = `${INTENT_API_BASE}/network-device-poller/cli/read-request`;

const inputs = {
  commands: ["show version"],
  deviceUuids: [DEVICE_ID],
  name: "getshowrun",
  description: "Collect running configuration for the change record",
  timeout: 60,
};

describe("runReadOnlyCommands", () => {
  afterEach(() => nock.cleanAll());

  test("posts the commands, targets, and metadata", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .post(PATH, {
        commands: ["show version"],
        deviceUuids: [DEVICE_ID],
        name: "getshowrun",
        description: "Collect running configuration for the change record",
        timeout: 60,
      })
      .reply(200, runReadOnlyCommandsExamplePayload.data);

    const { result } = await invoke(runReadOnlyCommands, {
      connection,
      ...inputs,
    });

    expect(result.data).toEqual(runReadOnlyCommandsExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.post(PATH).reply(400, { message: "command not permitted" });

    await expect(
      invoke(runReadOnlyCommands, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("runReadOnlyCommands request construction", () => {
  afterEach(() => nock.cleanAll());

  test("omits the name, description and timeout from the body when they are not set", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .post(`${INTENT_API_BASE}/network-device-poller/cli/read-request`)
      .query(true)
      .reply(200, sent.reply);

    await invoke(runReadOnlyCommands, {
      connection,
      commands: ["show version"],
      deviceUuids: ["1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d"],
      name: undefined,
      description: undefined,
      timeout: undefined,
    });

    expect(sent.requests).toHaveLength(1);
    expect(sent.requests[0].body).toEqual({
      commands: ["show version"],
      deviceUuids: ["1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d"],
    });
  });
});

describe("runReadOnlyCommands commands empty list", () => {
  afterEach(() => nock.cleanAll());

  test.each([
    [[]],
    [undefined],
  ])("refuses Commands of %j before contacting the appliance", async (empty) => {
    const { connection, scope } = catalystFixture();

    await expect(
      invoke(runReadOnlyCommands, {
        connection,
        ...inputs,
        commands: empty as never,
      }),
    ).rejects.toThrow("Commands must contain at least one value.");

    expect(scope.isDone()).toBe(false);
  });
});

describe("runReadOnlyCommands devices empty list", () => {
  afterEach(() => nock.cleanAll());

  test.each([
    [[]],
    [undefined],
  ])("refuses Device IDs of %j before contacting the appliance", async (empty) => {
    const { connection, scope } = catalystFixture();

    await expect(
      invoke(runReadOnlyCommands, {
        connection,
        ...inputs,
        deviceUuids: empty as never,
      }),
    ).rejects.toThrow("Device IDs must contain at least one value.");

    expect(scope.isDone()).toBe(false);
  });
});
