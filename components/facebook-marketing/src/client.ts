import type { Connection } from "@prismatic-io/spectral";
import {
  createClient as createHttpClient,
  type HttpClient,
} from "@prismatic-io/spectral/http";
import { DEFAULT_VERSION } from "./constants";
import {
  getAppSecretProofParams,
  getAuthHeaders,
  getBaseUrl,
  validateConnection,
} from "./util";

export const createClient = (
  connection: Connection,
  debug = false,
  version = DEFAULT_VERSION,
): HttpClient => {
  validateConnection(connection);
  const baseUrl = getBaseUrl(version);
  const headers = getAuthHeaders(connection);
  const params = getAppSecretProofParams(connection);
  return createHttpClient({
    baseUrl,
    headers,
    params,
    debug,
  });
};
