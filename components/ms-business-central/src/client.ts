import {
  type ActionContext,
  type Connection,
  ConnectionError,
  type DataSourceContext,
  util,
} from "@prismatic-io/spectral";
import { createClient, type HttpClient } from "@prismatic-io/spectral/http";
import { businessCentralConnection, businessClientCredentials } from "./connections";
import { API_VERSION } from "./constants";

export const validateConnection = (connection: Connection): undefined | never => {
  if (
    connection.key !== businessClientCredentials.key &&
    connection.key !== businessCentralConnection.key
  ) {
    throw new ConnectionError(
      connection,
      `Received unexpected connection type: ${connection.key}. Please provide a valid Microsoft Business Central Connection.`,
    );
  }

  return;
};

export const getConnectionDetails = (
  connection: Connection,
  version = API_VERSION,
): { baseUrl: string; headers: Record<string, string> } => {
  validateConnection(connection);

  const webApiUrl = util.types.toString(connection.fields.webApiUrl);
  const accessToken = util.types.toString(connection.token?.access_token);

  return {
    baseUrl: `${webApiUrl}/api/${version}`,
    headers: { Authorization: `Bearer ${accessToken}`, Connection: "close" },
  };
};

export const getMsBusinessCentralClient = (
  receivedConnection: Connection,
  _context: ActionContext | DataSourceContext,
  debug = false,
  version = API_VERSION,
): HttpClient => {
  const { baseUrl, headers } = getConnectionDetails(receivedConnection, version);

  return createClient({ baseUrl, headers, debug, responseType: "json" });
};
