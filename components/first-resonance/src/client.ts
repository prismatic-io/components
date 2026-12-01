import type { ActionLogger, Connection } from "@prismatic-io/spectral";
import { type ClientError, GraphQLClient } from "graphql-request";
import {
  describeErrors,
  describeRequestBody,
  getApiUrl,
  validConnection,
} from "./util";

export const createGraphQLClient = (
  connection: Connection,
  debug: boolean,
  logger?: ActionLogger,
) => {
  validConnection(connection);
  const apiUrl = getApiUrl(connection);
  return new GraphQLClient(apiUrl, {
    headers: {
      Authorization: `Bearer ${connection.token?.access_token}`,
      "Content-type": "application/json",
    },
    requestMiddleware: (request) => {
      if (debug && logger) {
        logger.debug(
          `GraphQL request: ${JSON.stringify(describeRequestBody(request.body))}`,
        );
      }
      return request;
    },
    responseMiddleware: (response) => {
      if (!debug || !logger) return;
      const failure =
        response instanceof Error
          ? (response as ClientError).response
          : response;
      if (!(response instanceof Error) && !response.errors) return;
      const traceId = failure?.headers?.get("x-b3-trace-id") || "unknown";
      logger.debug(
        `[${traceId}] Request error: ${JSON.stringify({
          status: failure?.status,
          errors: describeErrors(failure?.errors),
        })}`,
      );
    },
  });
};
