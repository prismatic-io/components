import { type Connection, ConnectionError, util } from "@prismatic-io/spectral";
import connections from "../connections";

export const validateConnection = (
  connection: Connection,
): connection is Connection => {
  if (!connections.map((c) => c.key).includes(connection.key)) {
    throw new ConnectionError(connection, "Invalid connection");
  }
  return true;
};

export const getAuthToken = (connection: Connection): string => {
  const apiKey = util.types.toString(connection.fields?.apiKey);

  if (!apiKey) {
    throw new ConnectionError(connection, "API Key is required");
  }

  return apiKey;
};
