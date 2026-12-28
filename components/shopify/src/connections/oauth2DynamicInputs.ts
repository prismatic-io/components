import { OAuth2Type, oauth2Connection, templateConnectionInputs } from "@prismatic-io/spectral";
import { DEFAULT_SHOPIFY_GRAPHQL_API_VERSION } from "../constants";

export const shopifyTemplatedConnection = oauth2Connection({
  oauth2Type: OAuth2Type.AuthorizationCode,
  key: "oauth2-dynamic-inputs",
  display: {
    label: "OAuth 2.0",
    description: "Authenticate requests to Shopify using OAuth 2.0.",
  },
  inputs: templateConnectionInputs(
    {
      domain: {
        label: "Shop Name",
        placeholder: "Enter shop name",
        type: "string",
        required: true,
        shown: true,
        comments:
          "The myshopify.com subdomain handle (the part before `.myshopify.com` in the store URL). Do not paste the `.myshopify.com` suffix, `https://`, a full URL, or a custom domain. Find it in the Shopify admin URL bar (`https://<handle>.myshopify.com/admin`) or under **Settings > Domains**.",
        example: "my-store",
      },
      scopes: {
        label: "Scopes",
        placeholder: "Enter space-separated scopes",
        type: "string",
        required: false,
        shown: true,
        comments:
          "Space-separated list of OAuth permission scopes. See [Shopify access scopes](https://shopify.dev/docs/api/usage/access-scopes) for all available scopes.",
        example: "read_customers read_draft_orders read_fulfillments read_orders",
        default: [
          "read_customers",
          "read_draft_orders",
          "read_fulfillments",
          "read_inventory",
          "read_orders",
          "read_products",
          "read_locations",
          "write_customers",
          "write_draft_orders",
          "write_fulfillments",
          "write_inventory",
          "write_orders",
          "write_products",
          "write_locations",
        ].join(" "),
      },
      clientId: {
        label: "Client ID (API Key)",
        placeholder: "Enter Client ID",
        type: "string",
        required: true,
        shown: true,
        comments: "The Client ID (also called API Key) from the Shopify app credentials.",
        example: "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6",
      },
      clientSecret: {
        label: "Client Secret (API Secret)",
        placeholder: "Enter API Secret",
        type: "password",
        required: true,
        shown: true,
        comments: "The Client Secret (also called API Secret) from the Shopify app credentials.",
        example: "shpss_a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6",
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
    {
      authorizeUrl: {
        label: "Authorize URL",
        placeholder: "Enter Authorize URL",
        type: "template",
        comments: "The OAuth 2.0 Authorization URL for Shopify.",
        templateValue: "https://{{#domain}}.myshopify.com/admin/oauth/authorize/",
      },
      tokenUrl: {
        label: "Token URL",
        placeholder: "Enter Token URL",
        type: "template",
        comments: "The OAuth 2.0 Token URL for Shopify.",
        templateValue: "https://{{#domain}}.myshopify.com/admin/oauth/access_token?expiring=1",
      },
      host: {
        label: "Host",
        placeholder: "Enter Host",
        type: "template",
        comments: "The domain of the Shopify store without the https:// prefix.",
        templateValue: "{{#domain}}.myshopify.com",
      },
    },
    OAuth2Type.AuthorizationCode,
  ),
});
