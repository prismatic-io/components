import type { ActionLogger, Connection } from "@prismatic-io/spectral";
import { type ClientError, GraphQLClient } from "graphql-request";
import { cleanUrl } from "./utils/cleanUrl";
import {
  describeErrors,
  describeRequestBody,
  describeShape,
} from "./utils/debug";
import { validateConnection } from "./utils/validateConnections";

export const createClient = ({
  connection,
  debug = false,
  logger,
}: {
  connection: Connection;
  debug: boolean;
  logger?: ActionLogger;
}) => {
  validateConnection(connection);

  const url = cleanUrl(connection.fields.baseUrl);
  return new GraphQLClient(`${url}/graphql`, {
    headers: {
      Authorization: `Bearer ${connection.token?.access_token || connection.fields.personalDeveloperToken}`,
      "Content-Type": "application/json",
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
      if (debug && logger) {
        logger.debug(
          response instanceof Error
            ? `GraphQL request failed: ${JSON.stringify({
                name: response.name,
                status: (response as ClientError).response?.status,
                errors: describeErrors(
                  (response as ClientError).response?.errors,
                ),
              })}`
            : `GraphQL response: ${JSON.stringify({ data: describeShape(response.data), errors: describeErrors(response.errors) })}`,
        );
      }
    },
  });
};
