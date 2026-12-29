import { type Connection, ConnectionError, util } from "@prismatic-io/spectral";
import {
  createClient as createHttpClient,
  type HttpClient,
} from "@prismatic-io/spectral/dist/clients/http";
import { apiClientCredentials, oauth2ClientCredentials } from "./connections";
import { TOKEN_PATH } from "./constants";
import type {
  FalconError,
  FalconErrorResponse,
  FalconResponse,
  FalconTokenResponse,
} from "./types";

export const partialSuccessOf = (
  error: unknown,
): FalconErrorResponse | undefined => {
  const response = (error as { response?: FalconErrorResponse })?.response;
  return response?.status === 400 && response.data?.resources?.length
    ? response
    : undefined;
};

const summarizeErrors = (errors: FalconError[]): string =>
  errors.map((error) => `${error.code}: ${error.message}`).join("; ");

const describeResponseBody = (data: unknown): string => {
  const body = data as FalconResponse | undefined;
  if (body?.errors?.length) {
    return summarizeErrors(body.errors);
  }
  return typeof data === "string" ? data : "";
};

export const resolveBaseUrl = (connection: Connection): string => {
  if (connection.key === oauth2ClientCredentials.key) {
    const tokenUrl = util.types.toString(connection.fields.tokenUrl).trim();
    return tokenUrl.replace(new RegExp(`${TOKEN_PATH}/?$`), "");
  }
  const baseUrl = util.types.toString(connection.fields.baseUrl);
  return baseUrl.trim().replace(/\/$/, "");
};

const fetchAccessToken = async (connection: Connection): Promise<string> => {
  const baseUrl = resolveBaseUrl(connection);
  const clientId = util.types.toString(connection.fields.clientId).trim();
  const clientSecret = util.types.toString(connection.fields.clientSecret);
  const memberCid = util.types.toString(connection.fields.memberCid).trim();

  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
  });
  if (memberCid !== "") {
    body.append("member_cid", memberCid);
  }

  const authClient = createHttpClient({ baseUrl, responseType: "json" });

  try {
    const { data } = await authClient.post<FalconTokenResponse>(
      TOKEN_PATH,
      body,
      { headers: { "Content-Type": "application/x-www-form-urlencoded" } },
    );
    if (!data?.access_token) {
      throw new ConnectionError(
        connection,
        "CrowdStrike returned no access token. Confirm the client ID and secret belong to the selected Falcon cloud region.",
      );
    }
    return data.access_token;
  } catch (error) {
    if (error instanceof ConnectionError) {
      throw error;
    }
    const status = (error as { response?: { status?: number } })?.response
      ?.status;
    const detail = describeResponseBody(
      (error as { response?: { data?: unknown } })?.response?.data,
    );
    throw new ConnectionError(
      connection,
      `Failed to authenticate with CrowdStrike${status ? ` (HTTP ${status})` : ""}. ${
        detail ||
        "Confirm the client ID, client secret, member CID, and Falcon cloud region."
      }`,
    );
  }
};

const getAccessToken = async (connection: Connection): Promise<string> => {
  switch (connection.key) {
    case oauth2ClientCredentials.key: {
      const token = util.types.toString(connection.token?.access_token);
      if (token === "") {
        throw new ConnectionError(
          connection,
          "The OAuth 2.0 connection carries no access token. Reconnect and confirm the client ID, client secret, and Falcon cloud region.",
        );
      }
      return token;
    }
    case apiClientCredentials.key:
      return await fetchAccessToken(connection);
    default:
      throw new ConnectionError(
        connection,
        `Unexpected connection type: ${connection.key}`,
      );
  }
};

export const createClient = async (
  connection: Connection,
  debug = false,
): Promise<HttpClient> => {
  const accessToken = await getAccessToken(connection);
  const client = createHttpClient({
    baseUrl: resolveBaseUrl(connection),
    responseType: "json",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/json",
    },
    debug,
    retryConfig: {
      retries: 3,
      useExponentialBackoff: true,
      retryAllErrors: false,
    },
  });

  client.defaults.paramsSerializer = { indexes: null };

  client.interceptors.response.use(
    (response) => {
      const body = response.data as FalconResponse | undefined;
      if (body?.errors?.length && !body?.resources?.length) {
        throw new Error(
          `CrowdStrike rejected the request: ${summarizeErrors(body.errors)}`,
        );
      }
      return response;
    },
    (error) => {
      const status = error?.response?.status;
      const detail = describeResponseBody(error?.response?.data);

      if (status === 401 || status === 403) {
        throw new ConnectionError(
          connection,
          `CrowdStrike denied the request (HTTP ${status}). ${
            detail ||
            "The API client is valid but may be missing the required scope for this endpoint. Scopes are granted per API client in the Falcon console."
          }`,
        );
      }

      throw error;
    },
  );

  return client;
};
