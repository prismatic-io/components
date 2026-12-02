import type { Connection } from "@prismatic-io/spectral";
import {
  createClient as createAxiosClient,
  type HttpClient,
} from "@prismatic-io/spectral/http";
import { API_URL } from "./constants";
import { getAccessToken, validateConnection } from "./util";

export const createClient = (
  connection: Connection,
  debug = false,
): HttpClient => {
  validateConnection(connection);

  return createAxiosClient({
    baseUrl: API_URL,
    responseType: "json",
    headers: {
      Authorization: `Bearer ${getAccessToken(connection)}`,
      Accept: "application/json",
    },
    debug,
  });
};
