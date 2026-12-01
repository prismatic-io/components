import { inspect } from "node:util";
import type { ActionLogger } from "@prismatic-io/spectral";
import { createConnection } from "@prismatic-io/spectral/testing";
import nock from "nock";
import {
  getConnectionHostname,
  getShopifyClient,
  getShopifyGraphQlClient,
  getShopifyHostname,
} from "./client";
import { adminApiAccessToken, shopifyConnection, shopifyTemplatedConnection } from "./connections";
import { DEFAULT_SHOPIFY_GRAPHQL_API_VERSION, DEFAULT_SHOPIFY_VERSION } from "./constants";

const HOST = "test-store.myshopify.com";

const createLogger = () =>
  ({
    debug: vi.fn(),
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
    metric: vi.fn(),
  }) as unknown as ActionLogger & { warn: ReturnType<typeof vi.fn> };

const connectionWithVersion = (apiVersion?: string) =>
  createConnection(adminApiAccessToken, {
    host: HOST,
    adminApiAccessToken: "shpat_test",
    apiVersion,
  });

const restVersion = (client: ReturnType<typeof getShopifyClient>) =>
  client.defaults.baseURL?.split("/admin/api/")[1];
const graphQlVersion = (client: ReturnType<typeof getShopifyGraphQlClient>) =>
  String(Reflect.get(client, "url")).split("/admin/api/")[1].replace("/graphql.json", "");

describe("API version resolution and outdated-version warning", () => {
  const factories = [
    {
      name: "getShopifyClient",
      defaultVersion: DEFAULT_SHOPIFY_VERSION,
      build: (apiVersion: string | undefined, override: string | undefined, logger: ActionLogger) =>
        restVersion(getShopifyClient(connectionWithVersion(apiVersion), override, false, logger)),
    },
    {
      name: "getShopifyGraphQlClient",
      defaultVersion: DEFAULT_SHOPIFY_GRAPHQL_API_VERSION,
      build: (apiVersion: string | undefined, override: string | undefined, logger: ActionLogger) =>
        graphQlVersion(
          getShopifyGraphQlClient(connectionWithVersion(apiVersion), override, false, logger),
        ),
    },
  ];

  describe.each(factories)("$name", ({ defaultVersion, build }) => {
    test("warns and keeps the connection's version when it is older than the default", () => {
      const logger = createLogger();
      expect(build("2026-01", undefined, logger)).toEqual("2026-01");
      expect(logger.warn).toHaveBeenCalledTimes(1);
      expect(logger.warn).toHaveBeenCalledWith(
        expect.stringContaining(
          `uses Shopify API version 2026-01, which is older than the current default (${defaultVersion})`,
        ),
      );
      expect(logger.warn).toHaveBeenCalledWith(
        expect.stringContaining(
          `Update the API Version field in your connection to ${defaultVersion} or later, or clear it to use the default`,
        ),
      );
    });

    test("does not warn when the connection's version equals the default", () => {
      const logger = createLogger();
      expect(build(defaultVersion, undefined, logger)).toEqual(defaultVersion);
      expect(logger.warn).not.toHaveBeenCalled();
    });

    test.each(["2099-01", "unstable"])(
      "does not warn when the connection's version is %s",
      (apiVersion) => {
        const logger = createLogger();
        expect(build(apiVersion, undefined, logger)).toEqual(apiVersion);
        expect(logger.warn).not.toHaveBeenCalled();
      },
    );

    test.each([undefined, ""])(
      "uses the default without warning when the connection's version is %j",
      (apiVersion) => {
        const logger = createLogger();
        expect(build(apiVersion, undefined, logger)).toEqual(defaultVersion);
        expect(logger.warn).not.toHaveBeenCalled();
      },
    );

    test("uses an explicit override without checking the connection's version", () => {
      const logger = createLogger();
      expect(build("2026-01", "2025-10", logger)).toEqual("2025-10");
      expect(logger.warn).not.toHaveBeenCalled();
    });
  });
});

describe("Test getShopifyHostname", () => {
  test.each([
    "YOUR-SHOPIFY-DOMAIN.myshopify.com",
    "https://YOUR-SHOPIFY-DOMAIN.myshopify.com",
    "https://YOUR-SHOPIFY-DOMAIN.myshopify.com/",
    "https://YOUR-SHOPIFY-DOMAIN.myshopify.com/some/other/path",
    "  YOUR-SHOPIFY-DOMAIN.myshopify.com  ",
    "http://YOUR-SHOPIFY-DOMAIN.myshopify.com",
    "YOUR-SHOPIFY-DOMAIN.MYSHOPIFY.COM",
    "https://YOUR-SHOPIFY-DOMAIN.myshopify.com:443/admin",
    "https://YOUR-SHOPIFY-DOMAIN.myshopify.com?foo=1",
    "https://YOUR-SHOPIFY-DOMAIN.myshopify.com#section",
    "YOUR-SHOPIFY-DOMAIN",
    "  your-shopify-domain  ",
    "https://YOUR-SHOPIFY-DOMAIN",
    "YOUR-SHOPIFY-DOMAIN/",
  ])("parses valid hostname %j", (value) => {
    const result = getShopifyHostname(value);
    expect(result).toEqual("your-shopify-domain.myshopify.com");
  });

  test.each([
    ["some bad value", "some bad value"],
    ["my-store.myshopify.com.example.com", "my-store.myshopify.com.example.com"],
    ["my-store.custom-domain.com", "my-store.custom-domain.com"],
    ["https://example.com/my-store.myshopify.com", "https://example.com/my-store.myshopify.com"],
    ["-bad-handle.myshopify.com", "-bad-handle.myshopify.com"],
    ["", ""],
  ])("throws for invalid hostname %j", (value, expectedInMessage) => {
    expect(() => getShopifyHostname(value)).toThrow(
      `Unable to parse hostname "${expectedInMessage}". It should look like "YOUR-SHOPIFY-DOMAIN" or "YOUR-SHOPIFY-DOMAIN.myshopify.com".`,
    );
  });
});

describe("Test getConnectionHostname", () => {
  test("accepts a bare store handle on the Access Token connection", () => {
    const connection = createConnection(adminApiAccessToken, { host: "my-store" });
    expect(getConnectionHostname(connection)).toEqual("my-store.myshopify.com");
  });

  test("parses the host the OAuth 2.0 connection builds from its shop name", () => {
    const connection = createConnection(shopifyTemplatedConnection, {
      host: "my-store.myshopify.com",
    });
    expect(getConnectionHostname(connection)).toEqual("my-store.myshopify.com");
  });

  test.each([
    ["https://My-Store.myshopify.com/admin", "My-Store.myshopify.com"],
    ["my-store.myshopify.com.example.com", "my-store.myshopify.com"],
  ])(
    "keeps the original parsing on the deprecated OAuth 2.0 connection for %j",
    (host, expected) => {
      const connection = createConnection(shopifyConnection, { host });
      expect(getConnectionHostname(connection)).toEqual(expected);
    },
  );

  test("still rejects a bare store handle on the deprecated OAuth 2.0 connection", () => {
    const connection = createConnection(shopifyConnection, { host: "my-store" });
    expect(() => getConnectionHostname(connection)).toThrow(
      'Unable to parse hostname "my-store". It should look like "YOUR-SHOPIFY-DOMAIN.myshopify.com".',
    );
  });
});

describe("getShopifyGraphQlClient debug logging", () => {
  const ACCESS_TOKEN = "shpat_fake_token_debug_logging";
  const QUERY = "query { shop { name } }";
  const connection = createConnection(adminApiAccessToken, {
    host: HOST,
    adminApiAccessToken: ACCESS_TOKEN,
  });
  const graphQlPath = `/admin/api/${DEFAULT_SHOPIFY_GRAPHQL_API_VERSION}/graphql.json`;

  afterEach(() => {
    nock.cleanAll();
    vi.restoreAllMocks();
  });

  test("logs the request body and the response shape, never the access token", async () => {
    nock(`https://${HOST}`)
      .post(graphQlPath)
      .reply(200, { data: { shop: { name: "Acme Outfitters" } } });
    const logger = createLogger();

    await getShopifyGraphQlClient(connection, undefined, true, logger).request(QUERY);

    const logged = inspect(vi.mocked(logger.debug).mock.calls, { depth: 10 });
    expect(logged).not.toContain(ACCESS_TOKEN);
    expect(logger.debug).toHaveBeenCalledWith(expect.stringContaining('"operationType":"query"'));
    expect(logger.debug).toHaveBeenCalledWith(
      expect.stringContaining('{"shop":{"name":"string"}}'),
    );
  });

  test("never logs response values, so a credential the API returns stays out of the log", async () => {
    const STOREFRONT_TOKEN = "shpat_storefront_token_from_response";
    const ACTIVATION_URL = "https://acme.myshopify.com/account/activate/123/abc-one-time";
    nock(`https://${HOST}`)
      .post(graphQlPath)
      .reply(200, {
        data: {
          storefrontAccessTokenCreate: {
            storefrontAccessToken: { accessToken: STOREFRONT_TOKEN, title: "Integration" },
            userErrors: [],
          },
          customerGenerateAccountActivationUrl: { accountActivationUrl: ACTIVATION_URL },
        },
      });
    const logger = createLogger();

    await getShopifyGraphQlClient(connection, undefined, true, logger).request(QUERY);

    const logged = inspect(vi.mocked(logger.debug).mock.calls, { depth: 10 });
    expect(logged).not.toContain(STOREFRONT_TOKEN);
    expect(logged).not.toContain(ACTIVATION_URL);
    expect(logged).not.toContain("Integration");
    expect(logger.debug).toHaveBeenCalledWith(expect.stringContaining('"accessToken":"string"'));
    expect(logger.debug).toHaveBeenCalledWith(expect.stringContaining('"userErrors":[]'));
  });

  test("describes a list by its length and the shape of its first item", async () => {
    nock(`https://${HOST}`)
      .post(graphQlPath)
      .reply(200, {
        data: {
          products: { nodes: [{ id: "gid://shopify/Product/1", tags: ["a"] }, { id: "x" }] },
        },
      });
    const logger = createLogger();

    await getShopifyGraphQlClient(connection, undefined, true, logger).request(QUERY);

    const logged = inspect(vi.mocked(logger.debug).mock.calls, { depth: 10 });
    expect(logged).not.toContain("gid://shopify/Product/1");
    expect(logger.debug).toHaveBeenCalledWith(
      expect.stringContaining(
        '"nodes":{"length":2,"firstItem":{"id":"string","tags":{"length":1,"firstItem":"string"}}}',
      ),
    );
  });

  test("logs the operation type and query length, never the query text or the request variables", async () => {
    const PASSWORD = "fake-password-123";
    nock(`https://${HOST}`)
      .post(graphQlPath)
      .reply(200, { data: { login: { ok: true } } });
    const logger = createLogger();
    const mutation = "mutation Login($password: String!) { login(password: $password) { ok } }";

    await getShopifyGraphQlClient(connection, undefined, true, logger).request(mutation, {
      password: PASSWORD,
      count: 3,
    });

    const logged = inspect(vi.mocked(logger.debug).mock.calls, { depth: 10 });
    expect(logged).not.toContain(PASSWORD);
    expect(logged).not.toContain("mutation Login");
    expect(logger.debug).toHaveBeenCalledWith(
      expect.stringContaining(`"operationType":"mutation","queryLength":${mutation.length}`),
    );
    expect(logger.debug).toHaveBeenCalledWith(
      expect.stringContaining('"variables":{"password":"string","count":"number"}'),
    );
  });

  test("logs only the type of a request body that is not a JSON string", () => {
    const logger = createLogger();
    const { requestMiddleware } = Reflect.get(
      getShopifyGraphQlClient(connection, undefined, true, logger),
      "requestConfig",
    );

    requestMiddleware({ body: "fake-password-123 not json", method: "POST", url: "x" });
    requestMiddleware({
      body: { password: "fake-password-123" } as unknown as BodyInit,
      method: "POST",
      url: "x",
    });

    const logged = inspect(vi.mocked(logger.debug).mock.calls, { depth: 10 });
    expect(logged).not.toContain("fake-password-123");
    expect(logger.debug).toHaveBeenCalledWith('GraphQL request: "string"');
    expect(logger.debug).toHaveBeenCalledWith('GraphQL request: "object"');
  });

  test("a failing request logs the status, never the variables or response data", async () => {
    const PASSWORD = "fake-password-123";
    const LEAKED = "shpat_fake_token_in_response";
    nock(`https://${HOST}`)
      .post(graphQlPath)
      .reply(500, { data: { token: LEAKED }, errors: [{ message: "Internal error" }] });
    const logger = createLogger();

    await expect(
      getShopifyGraphQlClient(connection, undefined, true, logger).request(QUERY, {
        password: PASSWORD,
      }),
    ).rejects.toThrow();

    const logged = inspect(vi.mocked(logger.debug).mock.calls, { depth: 10 });
    expect(logged).not.toContain(PASSWORD);
    expect(logged).not.toContain(LEAKED);
    expect(logged).toContain("500");
    expect(logged).not.toContain("Internal error");
  });

  test("never logs a secret from the query text when the query has no variables", async () => {
    nock(`https://${HOST}`).post(graphQlPath).reply(200, { data: {} });
    const logger = createLogger();
    const mutation = 'mutation { login(password: "hunter2-fake") { ok } }';

    await getShopifyGraphQlClient(connection, undefined, true, logger).request(mutation);

    const logged = inspect(vi.mocked(logger.debug).mock.calls, { depth: 10 });
    expect(logged).not.toContain("hunter2-fake");
    expect(logged).toContain('"operationType":"mutation"');
    expect(logged).toContain(`"queryLength":${mutation.length}`);
  });

  test("logs the code and path of errors, never their message or extensions.value", async () => {
    nock(`https://${HOST}`)
      .post(graphQlPath)
      .reply(200, {
        data: null,
        errors: [
          {
            message: 'Variable "$password" got invalid value "hunter2-fake"',
            path: ["login"],
            extensions: { code: "INVALID_VARIABLE", value: "hunter2-fake" },
          },
        ],
      });
    const logger = createLogger();

    await expect(
      getShopifyGraphQlClient(connection, undefined, true, logger).request(QUERY),
    ).rejects.toThrow();

    const logged = inspect(vi.mocked(logger.debug).mock.calls, { depth: 10 });
    expect(logged).not.toContain("hunter2-fake");
    expect(logged).toContain("INVALID_VARIABLE");
    expect(logged).toContain("login");
  });

  test("logs the code and path of errors on a failed request too, never their message", async () => {
    nock(`https://${HOST}`)
      .post(graphQlPath)
      .reply(400, {
        errors: [
          {
            message: "invalid value hunter2-fake",
            extensions: { code: "BAD_REQUEST", value: "hunter2-fake" },
          },
        ],
      });
    const logger = createLogger();

    await expect(
      getShopifyGraphQlClient(connection, undefined, true, logger).request(QUERY),
    ).rejects.toThrow();

    const logged = inspect(vi.mocked(logger.debug).mock.calls, { depth: 10 });
    expect(logged).not.toContain("hunter2-fake");
    expect(logged).toContain("BAD_REQUEST");
  });

  test("logs nothing when debug is off", async () => {
    nock(`https://${HOST}`)
      .post(graphQlPath)
      .reply(200, { data: { shop: { name: "Acme" } } });
    const logger = createLogger();

    await getShopifyGraphQlClient(connection, undefined, false, logger).request(QUERY);

    expect(logger.debug).not.toHaveBeenCalled();
  });
});
