import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { deleteSessionExamplePayload } from "../../examplePayloads/realTimeResponse";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { deleteSession } from "./deleteSession";

const SESSIONS_PATH = "/real-time-response/entities/sessions/v1";
const SESSION_ID = "01234567-89ab-cdef-0123-456789abcdef";

afterEach(() => {
  nock.cleanAll();
});

describe("deleteSession", () => {
  test("closes the session", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .delete(SESSIONS_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(204);

    const { result } = await invoke(deleteSession, {
      connection: testConnection,
      sessionId: SESSION_ID,
    });

    expect(query).toEqual({ session_id: SESSION_ID });
    expect(result.data).toBe("");
    expect(deleteSessionExamplePayload.data).toBe("");
  });

  test("surfaces a rejected close", async () => {
    nock(FALCON_BASE)
      .delete(SESSIONS_PATH)
      .query(true)
      .reply(404, falconError(404, "session not found"));

    await expect(
      invoke(deleteSession, {
        connection: testConnection,
        sessionId: "missing",
      }),
    ).rejects.toThrow(/status code 404/);
  });
});
