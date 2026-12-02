import { ConnectionError } from "@prismatic-io/spectral";
import { createConnection } from "@prismatic-io/spectral/dist/testing";
import { msEntraIdOauth2 } from "../connections";
import { ACCESS_TOKEN, connection } from "../testHelpers";
import { getAccessToken } from "./connection";

describe("getAccessToken", () => {
  test("returns the connection's access token", () => {
    expect(getAccessToken(connection)).toBe(ACCESS_TOKEN);
  });

  test("throws a ConnectionError when the connection has no access token", () => {
    const withoutToken = createConnection(msEntraIdOauth2, {}, {});
    expect(() => getAccessToken(withoutToken)).toThrow(ConnectionError);
    expect(() => getAccessToken(withoutToken)).toThrow(
      "Connection is missing an OAuth access token.",
    );
  });
});
