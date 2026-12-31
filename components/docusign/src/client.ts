import { type Connection, ConnectionError, util } from "@prismatic-io/spectral";
import { type HttpClient, createClient } from "@prismatic-io/spectral/http";
import { docusignOauthConnection } from "./connections";
import { DEVELOPMENT_API_URL, LIVE_API_URL } from "./constants";

export const validateConnection = (connection: Connection) => {
  if (connection.key !== docusignOauthConnection.key) {
    throw new ConnectionError(
      connection,
      `Unsupported connection type: ${connection.key}`,
    );
  }
};

export const getAuthHeader = (connection: Connection): string => {
  const token = connection.token?.access_token;
  if (!token) {
    throw new ConnectionError(
      connection,
      "DocuSign OAuth access token is missing or expired",
    );
  }
  return `Bearer ${token}`;
};

export const getBaseUrl = async (
  connection: Connection,
  appendAccountId: boolean,
): Promise<string> => {
  const accountBaseUrl = util.types.toBool(connection.fields.useLiveEnvironment)
    ? LIVE_API_URL
    : DEVELOPMENT_API_URL;
  const client = createClient({ baseUrl: accountBaseUrl });
  const { data } = await client.get("/oauth/userinfo", {
    headers: { Authorization: getAuthHeader(connection) },
  });

  const baseUri = util.types.toString(data.accounts[0].base_uri);
  const accountId = util.types.toString(data.accounts[0].account_id);
  return `${baseUri}/restapi/v2.1/accounts${appendAccountId ? `/${accountId}` : ""}`;
};

export const getDocuSignClient = async (
  connection: Connection,
  appendAccountId = true,
  debug = false,
): Promise<HttpClient> => {
  validateConnection(connection);
  const baseUrl = await getBaseUrl(connection, appendAccountId);
  return createClient({
    baseUrl,
    headers: {
      authorization: getAuthHeader(connection),
    },
    debug,
    retryConfig: {
      retries: 3,
      retryDelay: 1000,
      useExponentialBackoff: true,
      retryCondition: (error) => error.response?.status === 429,
    },
  });
};
