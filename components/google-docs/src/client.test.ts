import { getClient, getToken } from "./client";
import { googleDocsOauth2 } from "./connections";
import {
  ACCESS_TOKEN,
  connection,
  connectionWithoutToken,
} from "./testHelpers";

const unknownConnection = { ...connection, key: "someOtherConnection" };

describe("getClient", () => {
  test("returns a Docs client exposing the documents resource", () => {
    const client = getClient(connection);

    expect(client.documents.get).toBeTypeOf("function");
    expect(client.documents.create).toBeTypeOf("function");
    expect(client.documents.batchUpdate).toBeTypeOf("function");
  });

  test("rejects a connection of another type", () => {
    expect(() => getClient(unknownConnection)).toThrow(
      "Unknown Connection type provided: someOtherConnection",
    );
  });

  test("rejects a connection with no access token", () => {
    expect(() => getClient(connectionWithoutToken)).toThrow(
      "Received valid Connection type but did not find valid access token.",
    );
  });
});

describe("getToken", () => {
  test("returns the access token of the connection", () => {
    expect(connection.key).toBe(googleDocsOauth2.key);
    expect(getToken(connection)).toBe(ACCESS_TOKEN);
  });

  test("rejects a connection with no access token", () => {
    expect(() => getToken(connectionWithoutToken)).toThrow(
      "Received valid Connection type but did not find valid access token.",
    );
  });
});
