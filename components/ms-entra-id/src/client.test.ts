import { createConnection } from "@prismatic-io/spectral/dist/testing";
import { createClient } from "./client";
import { msEntraIdOauth2 } from "./connections";
import { API_PATH, connection, mockGraph, resetNock } from "./testHelpers";

describe("createClient", () => {
  afterEach(resetNock);

  test("sends the connection's access token as a Bearer header", async () => {
    const scope = mockGraph().get(`${API_PATH}/users`).reply(200, {});
    await createClient(connection).get("/users");
    expect(scope.isDone()).toBe(true);
  });

  test("refuses to build a client when the connection has no access token", () => {
    const withoutToken = createConnection(msEntraIdOauth2, {}, {});
    expect(() => createClient(withoutToken)).toThrow(
      "Connection is missing an OAuth access token.",
    );
  });
});
