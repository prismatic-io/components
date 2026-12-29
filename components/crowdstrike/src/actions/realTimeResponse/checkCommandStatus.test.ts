import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { checkCommandStatusExamplePayload } from "../../examplePayloads/realTimeResponse";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { checkCommandStatus } from "./checkCommandStatus";

const COMMAND_PATH = "/real-time-response/entities/command/v1";
const CLOUD_REQUEST_ID = "89abcdef-0123-4567-89ab-cdef01234567";

afterEach(() => {
  nock.cleanAll();
});

describe("checkCommandStatus", () => {
  test("collects the command output, defaulting the sequence to zero", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(COMMAND_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, checkCommandStatusExamplePayload.data);

    const { result } = await invoke(checkCommandStatus, {
      connection: testConnection,
      cloudRequestId: CLOUD_REQUEST_ID,
      sequenceId: undefined,
    });

    expect(query).toEqual({
      cloud_request_id: CLOUD_REQUEST_ID,
      sequence_id: "0",
    });
    expect(result.data).toEqual(checkCommandStatusExamplePayload.data);
  });

  test("requests a later output chunk when a sequence is supplied", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(COMMAND_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, checkCommandStatusExamplePayload.data);

    await invoke(checkCommandStatus, {
      connection: testConnection,
      cloudRequestId: CLOUD_REQUEST_ID,
      sequenceId: 2,
    });

    expect(query.sequence_id).toBe("2");
  });

  test("surfaces a rejected lookup", async () => {
    nock(FALCON_BASE)
      .get(COMMAND_PATH)
      .query(true)
      .reply(404, falconError(404, "cloud request not found"));

    await expect(
      invoke(checkCommandStatus, {
        connection: testConnection,
        cloudRequestId: "missing",
        sequenceId: undefined,
      }),
    ).rejects.toThrow(/status code 404/);
  });
});
