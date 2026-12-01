import { inspect } from "node:util";
import type { ActionLogger } from "@prismatic-io/spectral";
import { createConnection } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createGraphQLClient } from "./client";
import { oauthClientCredentials } from "./connections/oauthClientCredentials";
import { AUTH_SERVERS } from "./constants";

const [{ authEndpoint, apiUrl }] = AUTH_SERVERS;
const API = new URL(apiUrl);
const TOKEN = "fake-access-token-debug-logging";
const QUERY = "query { purchaseOrders(first: 1) { edges { node { id } } } }";

const createLogger = () =>
  ({
    debug: vi.fn(),
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
    metric: vi.fn(),
  }) as unknown as ActionLogger & { debug: ReturnType<typeof vi.fn> };

const connection = createConnection(
  oauthClientCredentials,
  { authEndpoint },
  { access_token: TOKEN },
);

describe("createGraphQLClient debug logging", () => {
  afterEach(() => {
    nock.cleanAll();
    vi.restoreAllMocks();
  });

  test("logs the request body through the logger, never the token", async () => {
    nock(API.origin)
      .post(API.pathname)
      .reply(200, {
        data: { purchaseOrders: { edges: [{ node: { id: "po-7" } }] } },
      });
    const logger = createLogger();
    const consoleLog = vi.spyOn(console, "log").mockImplementation(() => {});

    await createGraphQLClient(connection, true, logger).request(QUERY);

    const logged = inspect([logger.debug.mock.calls, consoleLog.mock.calls], {
      depth: 10,
    });
    expect(logged).not.toContain(TOKEN);
    expect(consoleLog).not.toHaveBeenCalled();
    expect(logger.debug).toHaveBeenCalledWith(
      expect.stringContaining('"operationType":"query"'),
    );
  });

  test("logs nothing when debug is off", async () => {
    nock(API.origin).post(API.pathname).reply(200, { data: {} });
    const logger = createLogger();
    const consoleLog = vi.spyOn(console, "log").mockImplementation(() => {});

    await createGraphQLClient(connection, false, logger).request(QUERY);

    expect(logger.debug).not.toHaveBeenCalled();
    expect(consoleLog).not.toHaveBeenCalled();
  });
});

describe("createGraphQLClient shape-only debug logging", () => {
  afterEach(() => {
    nock.cleanAll();
    vi.restoreAllMocks();
  });

  const logged = (logger: ReturnType<typeof createLogger>) =>
    inspect(logger.debug.mock.calls, { depth: 10 });

  test("never logs variable values or the query text, but logs the operation type and length", async () => {
    nock(API.origin).post(API.pathname).reply(200, { data: {} });
    const logger = createLogger();

    await createGraphQLClient(connection, true, logger).request(
      "query Q($pw: String) { x(pw: $pw) }",
      { pw: "fake-password-123" },
    );

    expect(logged(logger)).not.toContain("fake-password-123");
    expect(logged(logger)).not.toContain("query Q($pw: String)");
    expect(logged(logger)).toContain('"operationType":"query"');
    expect(logged(logger)).toContain('"queryLength":35');
    expect(logged(logger)).toContain("pw");
  });

  test("a GraphQL error response logs the failure by trace id, status and error code, never variables, data or messages", async () => {
    nock(API.origin)
      .post(API.pathname)
      .reply(
        200,
        {
          data: { leak: "fake-token-abc" },
          errors: [
            {
              message: 'Variable "$pw" got invalid value "hunter2-fake"',
              path: ["purchaseOrders"],
              extensions: { code: "INVALID_VARIABLE", value: "hunter2-fake" },
            },
          ],
        },
        { "x-b3-trace-id": "trace-abc-123" },
      );
    const logger = createLogger();

    await expect(
      createGraphQLClient(connection, true, logger).request(QUERY, {
        pw: "fake-password-123",
      }),
    ).rejects.toThrow();

    const text = logged(logger);
    expect(logger.debug).toHaveBeenCalledWith(
      expect.stringContaining("trace-abc-123"),
    );
    expect(text).toContain("200");
    expect(text).toContain("INVALID_VARIABLE");
    expect(text).toContain("purchaseOrders");
    expect(text).not.toContain("fake-password-123");
    expect(text).not.toContain("fake-token-abc");
    expect(text).not.toContain("hunter2-fake");
    expect(text).not.toContain("Variable");
  });

  test("never logs a secret from the query text when the query has no variables", async () => {
    nock(API.origin).post(API.pathname).reply(200, { data: {} });
    const logger = createLogger();
    const mutation = 'mutation { login(password: "hunter2-fake") { ok } }';

    await createGraphQLClient(connection, true, logger).request(mutation);

    expect(logged(logger)).not.toContain("hunter2-fake");
    expect(logged(logger)).toContain('"operationType":"mutation"');
    expect(logged(logger)).toContain(`"queryLength":${mutation.length}`);
  });

  test("an HTTP error response never logs variables or data", async () => {
    nock(API.origin)
      .post(API.pathname)
      .reply(500, {
        data: { leak: "fake-token-abc" },
        errors: [{ message: "Kaput" }],
      });
    const logger = createLogger();

    await expect(
      createGraphQLClient(connection, true, logger).request(QUERY, {
        pw: "fake-password-123",
      }),
    ).rejects.toThrow();

    const text = logged(logger);
    expect(text).toContain("500");
    expect(text).not.toContain("fake-password-123");
    expect(text).not.toContain("fake-token-abc");
    expect(text).not.toContain("Kaput");
  });
});
