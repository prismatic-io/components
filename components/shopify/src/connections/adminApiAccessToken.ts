import { connection, input } from "@prismatic-io/spectral";
import { DEFAULT_SHOPIFY_GRAPHQL_API_VERSION } from "../constants";

export const adminApiAccessToken = connection({
  key: "adminApiAccessToken",
  display: {
    label: "Access Token",
    description: "Authenticate requests to Shopify using an Admin API access token.",
  },
  inputs: {
    adminApiAccessToken: input({
      label: "Admin API Access Token",
      placeholder: "Enter Admin API Access Token",
      type: "password",
      required: true,
      shown: true,
      comments:
        "Reveal it from the app's page in the Shopify admin, under **Settings > Apps > Develop apps**. Requires an existing admin-created custom app. Learn more at [Shopify admin-created custom apps](https://shopify.dev/docs/apps/build/authentication-authorization/legacy/admin-custom-apps).",
      example: "shpat_a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6",
    }),
    host: {
      label: "Host",
      placeholder: "Enter Shopify domain",
      type: "string",
      required: true,
      shown: true,
      comments:
        "The store handle (e.g., `my-store`). The full `my-store.myshopify.com` domain is also accepted, and any `https://` prefix or trailing path is ignored. Custom domains are not supported. Find the handle in the Shopify admin URL bar or under **Settings > Domains**.",
      example: "my-store",
      default: "YOUR-SHOPIFY-DOMAIN.myshopify.com",
    },
    apiVersion: {
      label: "API Version",
      placeholder: "Enter API Version",
      type: "string",
      required: false,
      shown: true,
      comments:
        "Shopify API version to use. See [Shopify API versioning](https://shopify.dev/docs/api/usage/versioning) for available versions.",
      example: DEFAULT_SHOPIFY_GRAPHQL_API_VERSION,
      default: DEFAULT_SHOPIFY_GRAPHQL_API_VERSION,
    },
  },
});
