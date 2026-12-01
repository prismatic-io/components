import { type ActionLogger, type Connection, util } from "@prismatic-io/spectral";
import { createClient, type HttpClient } from "@prismatic-io/spectral/http";
import { GraphQLClient } from "graphql-request";
import { shopifyConnection as deprecatedOAuth2Connection } from "./connections/oauth2";
import {
  ADMIN_API_PATH,
  DEFAULT_SHOPIFY_GRAPHQL_API_VERSION,
  DEFAULT_SHOPIFY_VERSION,
  SHOPIFY_ACCESS_TOKEN_HEADER,
} from "./constants";
import { describeErrors, describeRequestBody, describeShape, gqlErrorsCheck } from "./util";

export const getShopifyHostname = (host: string): string => {
  const trimmed = host.trim();
  const hostnameRegex =
    /^(?:https?:\/\/)?([a-z\d][a-z\d-]*)(?:\.myshopify\.com)?(?::\d+)?(?:[/?#].*)?$/i;
  const result = hostnameRegex.exec(trimmed);
  if (!result) {
    throw new Error(
      `Unable to parse hostname "${trimmed}". It should look like "YOUR-SHOPIFY-DOMAIN" or "YOUR-SHOPIFY-DOMAIN.myshopify.com".`,
    );
  }
  return `${result[1].toLowerCase()}.myshopify.com`;
};

export const getLegacyShopifyHostname = (host: string): string => {
  const hostnameRegex = /(https:\/\/)?(.*\.myshopify.com)/;
  const result = hostnameRegex.exec(host);
  if (!result) {
    throw new Error(
      `Unable to parse hostname "${host}". It should look like "YOUR-SHOPIFY-DOMAIN.myshopify.com".`,
    );
  }
  return result[2];
};

export const getConnectionHostname = (connection: Connection): string => {
  const host = util.types.toString(connection.fields.host);
  return connection.key === deprecatedOAuth2Connection.key
    ? getLegacyShopifyHostname(host)
    : getShopifyHostname(host);
};

const getApiVersion = (
  shopifyConnection: Connection,
  defaultVersion: string,
  logger?: ActionLogger,
): string => {
  const connectionApiVersion = util.types.toString(shopifyConnection.fields.apiVersion);
  if (connectionApiVersion) {
    if (logger && connectionApiVersion < defaultVersion) {
      logger.warn(
        `This connection uses Shopify API version ${connectionApiVersion}, which is older than the current default (${defaultVersion}). ` +
          `Shopify supports each stable API version for a minimum of 12 months, after which requests fall forward to the oldest supported stable version. ` +
          `Update the API Version field in your connection to ${defaultVersion} or later, or clear it to use the default, to access current features including the new collections model. ` +
          `See https://shopify.dev/docs/api/usage/versioning`,
      );
    }
    return connectionApiVersion;
  }
  return defaultVersion;
};

export const getShopifyClient = (
  shopifyConnection: Connection,
  apiVersion?: string,
  debug?: boolean,
  logger?: ActionLogger,
): HttpClient => {
  const shopifyHostname = getConnectionHostname(shopifyConnection);
  const version = apiVersion ?? getApiVersion(shopifyConnection, DEFAULT_SHOPIFY_VERSION, logger);

  return createClient({
    debug,
    baseUrl: `https://${shopifyHostname}${ADMIN_API_PATH}/${version}`,
    headers: {
      [SHOPIFY_ACCESS_TOKEN_HEADER]: util.types.toString(
        shopifyConnection.token?.access_token || shopifyConnection.fields.adminApiAccessToken,
      ),
      Accept: "application/json",
      "Content-type": "application/json",
    },
  });
};

export const getShopifyGraphQlClient = (
  shopifyConnection: Connection,
  apiVersion: string | undefined,
  debug: boolean,
  logger: ActionLogger,
): GraphQLClient => {
  const shopifyHostname = getConnectionHostname(shopifyConnection);
  const version =
    apiVersion ?? getApiVersion(shopifyConnection, DEFAULT_SHOPIFY_GRAPHQL_API_VERSION, logger);
  const url = `https://${shopifyHostname}${ADMIN_API_PATH}/${version}/graphql.json`;
  return new GraphQLClient(url, {
    headers: {
      [SHOPIFY_ACCESS_TOKEN_HEADER]: util.types.toString(
        shopifyConnection.token?.access_token || shopifyConnection.fields.adminApiAccessToken,
      ),
      "Content-type": "application/json",
    },
    requestMiddleware: (request) => {
      if (debug)
        logger.debug(`GraphQL request: ${JSON.stringify(describeRequestBody(request.body))}`);
      return request;
    },
    responseMiddleware: (response) => {
      if (debug) {
        if (response instanceof Error) {
          const failure = response as Error & {
            response?: { status?: number; errors?: unknown };
          };
          logger.debug(
            `GraphQL request failed: ${JSON.stringify({
              name: failure.name,
              status: failure.response?.status,
              errors: describeErrors(failure.response?.errors),
            })}`,
          );
        } else {
          logger.debug(
            `GraphQL response: ${JSON.stringify({ data: describeShape(response.data), errors: describeErrors(response.errors) })}`,
          );
        }
      }
      gqlErrorsCheck(response);
      return response;
    },
  });
};
