import { type Connection, ConnectionError, util } from "@prismatic-io/spectral";
import { Auth, google, type pubsub_v1 } from "googleapis";
import { googleConnection, googlePrivateKeyConnection } from "./connections";
import type { Version } from "./types";

const validKeys = [googleConnection.key, googlePrivateKeyConnection.key];
const validateConnection = (connection: Connection) => {
  if (!validKeys.includes(connection.key)) {
    throw new ConnectionError(connection, `Unknown Connection type provided: ${connection.key}.`);
  }

  if (connection.key === googleConnection.key && !connection.token?.access_token) {
    throw new ConnectionError(
      connection,
      `Received valid Connection type (${connection.key}) but did not find valid access token.`,
    );
  }
};

const getPrivateKeyAuth = (connection: Connection): Auth.GoogleAuth => {
  const cleanedScopesString = util.types.toString(connection.fields.scopes).replace(/\s+/g, " ");
  const scopesArray = cleanedScopesString.split(" ");
  return new Auth.GoogleAuth({
    projectId: util.types.toString(connection.fields.projectId),
    credentials: {
      client_email: util.types.toString(connection.fields.clientEmail),
      private_key: util.types.toString(connection.fields.privateKey).replace(/\\n/g, "\n"),
    },
    scopes: scopesArray,
  });
};

const getOAuth2Client = (connection: Connection): Auth.OAuth2Client => {
  const oauth2Client = new google.auth.OAuth2(
    util.types.toString(connection.fields.clientId),
    util.types.toString(connection.fields.clientSecret),
  );

  const token = util.types.toString(connection.token?.access_token);
  oauth2Client.setCredentials({
    access_token: token,
  });
  return oauth2Client;
};

export const getGoogleAuth = (connection: Connection): Auth.GoogleAuth | Auth.OAuth2Client => {
  switch (connection.key) {
    case googleConnection.key: {
      return getOAuth2Client(connection);
    }
    case googlePrivateKeyConnection.key: {
      const auth = getPrivateKeyAuth(connection);
      return auth;
    }
    default:
      throw new ConnectionError(connection, `Unknown Connection type provided: ${connection.key}.`);
  }
};

export const getAccessToken = async (connection: Connection): Promise<string> => {
  validateConnection(connection);
  let accessToken = "";
  if (connection.key === googlePrivateKeyConnection.key) {
    accessToken = util.types.toString(await getPrivateKeyAuth(connection).getAccessToken());
  } else {
    const { token } = await getOAuth2Client(connection).getAccessToken();
    accessToken = util.types.toString(token);
  }
  if (!accessToken) {
    throw new ConnectionError(
      connection,
      `Could not obtain an access token from the ${connection.key} connection.`,
    );
  }
  return accessToken;
};

function getClient(connection: Connection, version: Version = "v1"): pubsub_v1.Pubsub {
  const auth = getGoogleAuth(connection);
  return google.pubsub({
    version,
    auth,
  });
}

export const createClient = (connection: Connection, version: Version = "v1") => {
  validateConnection(connection);
  return getClient(connection, version);
};
