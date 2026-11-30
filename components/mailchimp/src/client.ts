import {
  createClient as createHttpClient,
  type HttpClient,
} from "@prismatic-io/spectral/http";
import { type Connection, ConnectionError, util } from "@prismatic-io/spectral";
import { mailchimpConnection, mailchimpOAuthConnection } from "./connections";
import { OAUTH_METADATA_URL } from "./constants";

interface ParsedConnection {
  baseUrl: string;
  basicAuth: string;
}

export const parseConnection = async (
  connection: Connection,
): Promise<ParsedConnection> => {
  let dc: string, apiKey: string;

  if (connection.key === mailchimpConnection.key) {
    apiKey = util.types.toString(connection.fields.apiKey);
    const apiKeyRegex = /.+-.+/;
    if (!apiKeyRegex.test(apiKey)) {
      throw new ConnectionError(connection, "API Key is missing or invalid");
    }
    dc = apiKey.split("-")[1];
  }

  if (connection.key === mailchimpOAuthConnection.key) {
    apiKey = util.types.toString(connection.token?.access_token);
    if (!apiKey) {
      throw new ConnectionError(
        connection,
        "OAuth access token is missing. Reconnect the connection.",
      );
    }
    const client = createHttpClient({
      baseUrl: OAUTH_METADATA_URL,
      responseType: "json",
    });
    const { data } = await client.get("", {
      headers: { Authorization: `OAuth ${apiKey}` },
    });
    if (!data?.dc) {
      throw new ConnectionError(
        connection,
        "Mailchimp OAuth metadata returned no data center (dc).",
      );
    }
    dc = util.types.toString(data.dc);
  }

  return Promise.resolve({
    baseUrl: `https://${dc}.api.mailchimp.com/3.0`,
    basicAuth: Buffer.from(`_:${apiKey}`).toString("base64"),
  });
};

export const createClient = async (
  connection: Connection,
  debug = false,
): Promise<HttpClient> => {
  const { baseUrl, basicAuth } = await parseConnection(connection);
  const client = createHttpClient({
    baseUrl,
    headers: {
      Authorization: `Basic ${basicAuth}`,
      Accept: "application/json",
    },
    responseType: "json",
    debug,
  });

  return client;
};
