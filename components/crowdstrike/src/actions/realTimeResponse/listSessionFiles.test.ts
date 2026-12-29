import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { listSessionFilesExamplePayload } from "../../examplePayloads/realTimeResponse";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { listSessionFiles } from "./listSessionFiles";

const FILES_PATH = "/real-time-response/entities/file/v2";
const SESSION_ID = "01234567-89ab-cdef-0123-456789abcdef";

afterEach(() => {
  nock.cleanAll();
});

describe("listSessionFiles", () => {
  test("lists the files extracted during the session", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(FILES_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, listSessionFilesExamplePayload.data);

    const { result } = await invoke(listSessionFiles, {
      connection: testConnection,
      sessionId: SESSION_ID,
    });

    expect(query).toEqual({ session_id: SESSION_ID });
    expect(result.data).toEqual(listSessionFilesExamplePayload.data);
  });

  test("surfaces a rejected lookup", async () => {
    nock(FALCON_BASE)
      .get(FILES_PATH)
      .query(true)
      .reply(404, falconError(404, "session not found"));

    await expect(
      invoke(listSessionFiles, {
        connection: testConnection,
        sessionId: "missing",
      }),
    ).rejects.toThrow(/status code 404/);
  });
});
