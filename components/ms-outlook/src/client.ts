import { type Connection, util } from "@prismatic-io/spectral";
import { createClient as createHttpClient, type HttpClient } from "@prismatic-io/spectral/http";
import { requireAccessToken, validateConnection } from "./util";

export const BASE_URL = "https://graph.microsoft.com";

export const createClient = (connection: Connection, debug = false): HttpClient => {
  validateConnection(connection);

  const baseUrl = `${util.types.toString(connection.fields.baseUrl) || BASE_URL}/v1.0`;

  const token = requireAccessToken(connection);

  const client = createHttpClient({
    baseUrl,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      "Content-type": "application/json",
    },
    debug,
  });

  return client;
};
