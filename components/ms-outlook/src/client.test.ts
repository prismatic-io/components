import { ConnectionError } from "@prismatic-io/spectral";
import nock from "nock";
import { createClient } from "./client";
import { delegatedConnection, GRAPH_HOST } from "./testHelpers";

beforeAll(() => nock.disableNetConnect());
afterAll(() => nock.enableNetConnect());
afterEach(() => nock.cleanAll());

describe("createClient", () => {
  test("sends the bearer token and an Accept: application/json header", async () => {
    const scope = nock(GRAPH_HOST)
      .matchHeader("authorization", "Bearer test-access-token")
      .matchHeader("accept", "application/json")
      .get("/v1.0/me")
      .reply(200, { id: "me" });

    const { data } = await createClient(delegatedConnection()).get("/me");

    expect(scope.isDone()).toBe(true);
    expect(data).toEqual({ id: "me" });
  });

  test("throws a ConnectionError when the connection has no access token", () => {
    const connection = { ...delegatedConnection(), token: { access_token: "" } };

    expect(() => createClient(connection)).toThrow(ConnectionError);
    expect(() => createClient(connection)).toThrow("Reconnect the Outlook connection");
  });

  test("throws a ConnectionError when the connection has no token at all", () => {
    const connection = { ...delegatedConnection(), token: undefined };

    expect(() => createClient(connection)).toThrow(ConnectionError);
  });
});
