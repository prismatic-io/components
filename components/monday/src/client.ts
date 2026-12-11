import {
  type ActionLogger,
  type Connection,
  ConnectionError,
  util,
} from "@prismatic-io/spectral";
import { GraphQLClient } from "graphql-request";
import { apiKey, oauth, oauth21 } from "./connections";
import { API_BASE_URL, CURRENT_API_VERSION } from "./constants";
import { describeErrors, describeRequestBody, describeShape } from "./util";

const getAccessToken = (connection: Connection): string => {
  if (connection.key === apiKey.key) {
    const token = util.types.toString(connection.fields.apiKey);
    if (!token) {
      throw new ConnectionError(
        connection,
        "Received valid Connection type but did not receive an API key.",
      );
    }
    return token;
  }

  if (connection.key === oauth.key || connection.key === oauth21.key) {
    if (!connection.token?.access_token) {
      throw new ConnectionError(
        connection,
        "Received valid Connection type but did not receive a valid access token.",
      );
    }

    return util.types.toString(connection.token.access_token);
  }

  throw new ConnectionError(connection, "Unknown Connection type provided.");
};

export const getMondayClient = (
  connection: Connection,
  debug = false,
  logger?: ActionLogger,
  apiVersion = CURRENT_API_VERSION,
): GraphQLClient => {
  const accessToken = getAccessToken(connection);
  const client = new GraphQLClient(API_BASE_URL, {
    headers: {
      Accept: "application/json",
      authorization: `Bearer ${accessToken}`,
      "API-Version": apiVersion,
    },
    requestMiddleware: (request) => {
      if (debug) {
        logger?.debug(
          JSON.stringify({
            request: describeRequestBody(request.body as string | undefined),
          }),
        );
      }
      return request;
    },
    responseMiddleware: (response) => {
      if (debug) {
        if (response instanceof Error) {
          const errorResponse = response as Error & {
            response?: { status?: number; errors?: unknown };
          };
          logger?.debug(
            JSON.stringify({
              error: {
                name: errorResponse.name,
                status: errorResponse.response?.status,
                errors: describeErrors(errorResponse.response?.errors),
              },
            }),
          );
        } else if ("body" in response && typeof response.body === "string") {
          try {
            const parsed = JSON.parse(response.body) as Record<string, unknown>;
            logger?.debug(
              JSON.stringify({
                response: {
                  status: response.status,
                  dataShape: parsed.data
                    ? describeShape(parsed.data)
                    : undefined,
                  errors: describeErrors(parsed.errors),
                },
              }),
            );
          } catch {
            logger?.debug(
              JSON.stringify({ response: { status: response.status } }),
            );
          }
        } else {
          logger?.debug(
            JSON.stringify({
              response: {
                status: (response as unknown as Record<string, unknown>).status,
              },
            }),
          );
        }
      }
    },
  });
  return client;
};
