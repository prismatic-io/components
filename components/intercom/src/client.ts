import { type Connection, ConnectionError, util } from "@prismatic-io/spectral";
import {
  createClient as createHttpClient,
  type HttpClient,
} from "@prismatic-io/spectral/http";
import { accessTokenAuth, intercomConnection } from "./connections";
import {
  API_VERSION_HEADER,
  DEFAULT_REGION,
  REGION_BASE_URLS,
} from "./constants";

export const getBaseUrl = (connection: Connection): string => {
  const region =
    util.types.toString(connection.fields.region).trim().toLowerCase() ||
    DEFAULT_REGION;
  const baseUrl = REGION_BASE_URLS[region];

  if (!baseUrl) {
    throw new ConnectionError(
      connection,
      `Unsupported region "${region}". Expected one of: ${Object.keys(REGION_BASE_URLS).join(", ")}.`,
    );
  }

  return baseUrl;
};

export const validateConnection = (connection: Connection): void => {
  if (
    connection.key !== intercomConnection.key &&
    connection.key !== accessTokenAuth.key
  ) {
    throw new ConnectionError(
      connection,
      "Received unexpected connection type",
    );
  }
};

export const getAccessToken = (connection: Connection): string => {
  validateConnection(connection);

  const ERROR_MESSAGE =
    "Did not receive a connection containing an access token.";
  const isIntercomConnection = connection.key === intercomConnection.key;
  const isAccessTokenAuth = connection.key === accessTokenAuth.key;

  if (isIntercomConnection || isAccessTokenAuth) {
    const accessToken = isIntercomConnection
      ? connection.token?.access_token
      : connection.fields.accessToken;

    if (!accessToken) {
      throw new ConnectionError(connection, ERROR_MESSAGE);
    }

    return util.types.toString(accessToken);
  }

  throw new ConnectionError(connection, ERROR_MESSAGE);
};

export const getRequestHeaders = (
  connection: Connection,
): Record<string, string> => {
  const headers: Record<string, string> = {
    Authorization: `Bearer ${getAccessToken(connection)}`,
    Accept: "application/json",
  };
  const apiVersion = util.types.toString(connection.fields.apiVersion).trim();

  if (apiVersion) {
    headers[API_VERSION_HEADER] = apiVersion;
  }

  return headers;
};

export const createClient = (
  connection: Connection,
  debug: boolean,
): HttpClient =>
  createHttpClient({
    baseUrl: getBaseUrl(connection),
    headers: getRequestHeaders(connection),
    responseType: "json",
    debug,
  });
