import { type Connection, ConnectionError, util } from "@prismatic-io/spectral";
import { CONNECTION_KEYS } from "../constants";

export const getAccessToken = (connection: Connection): string => {
  const accessToken = util.types.toString(connection.token?.access_token);
  if (!accessToken) {
    throw new ConnectionError(
      connection,
      "Connection is missing an OAuth access token.",
    );
  }
  return accessToken;
};

export const validateConnection = (connection: Connection): void => {
  if (!CONNECTION_KEYS.includes(connection.key)) {
    throw new ConnectionError(
      connection,
      `Unsupported connection method ${connection.key}.`,
    );
  }
};
