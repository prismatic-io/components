import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { executeCommandExamplePayload } from "../../examplePayloads/realTimeResponse";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { executeCommand } from "./executeCommand";

const COMMAND_PATH = "/real-time-response/entities/command/v1";
const SESSION_ID = "01234567-89ab-cdef-0123-456789abcdef";

const params = {
  connection: testConnection,
  sessionId: SESSION_ID,
  baseCommand: "ls",
  commandString: "ls C:\\Windows\\Temp",
};

afterEach(() => {
  nock.cleanAll();
});

describe("executeCommand", () => {
  test("queues the command against the session", async () => {
    let body: Record<string, unknown> = {};

    nock(FALCON_BASE)
      .post(COMMAND_PATH, (actual) => {
        body = actual as Record<string, string>;
        return true;
      })
      .reply(200, executeCommandExamplePayload.data);

    const { result } = await invoke(executeCommand, params);

    expect(body).toEqual({
      session_id: SESSION_ID,
      base_command: "ls",
      command_string: "ls C:\\Windows\\Temp",
    });
    expect(result.data).toEqual(executeCommandExamplePayload.data);
  });

  test("refuses a command string that does not begin with the base command", async () => {
    const scope = nock(FALCON_BASE)
      .post(COMMAND_PATH)
      .reply(200, executeCommandExamplePayload.data);

    await expect(
      invoke(executeCommand, { ...params, commandString: "ps -ef" }),
    ).rejects.toThrow(
      'Base Command is "ls" but Command String begins with "ps".',
    );
    expect(scope.isDone()).toBe(false);
  });

  test("surfaces a rejected command", async () => {
    nock(FALCON_BASE)
      .post(COMMAND_PATH)
      .reply(400, falconError(400, "session has expired"));

    await expect(invoke(executeCommand, params)).rejects.toThrow(
      /status code 400/,
    );
  });
});
