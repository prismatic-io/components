import { auth } from "@googleapis/drive";
import { type Connection, ConnectionError, util } from "@prismatic-io/spectral";

export const getToken = (connection: Connection): string => {
  const token = connection.token?.access_token;
  if (!token) {
    throw new ConnectionError(connection, "Did not receive a valid token.");
  }
  return util.types.toString(token);
};

export const getOauth = (token: string): InstanceType<typeof auth.OAuth2> => {
  const oauth2Client = new auth.OAuth2();
  oauth2Client.setCredentials({ access_token: `${token}` });

  return oauth2Client;
};
