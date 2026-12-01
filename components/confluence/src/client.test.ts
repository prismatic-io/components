import { inspect } from "node:util";
import type { ActionLogger } from "@prismatic-io/spectral";
import { createConnection } from "@prismatic-io/spectral/testing";
import { GraphQLClient } from "graphql-request";
import nock from "nock";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createGraphClient } from "./client";
import { basicConnection } from "./connections";

const HOST = "example.atlassian.net";
const EMAIL = "debug-test@example.com";
const API_TOKEN = "fake-api-token-debug-logging";
const BASIC_CREDENTIAL = Buffer.from(`${EMAIL}:${API_TOKEN}`).toString(
  "base64",
);
const QUERY = "query { tenantContexts { cloudId } }";

const createLogger = () =>
  ({
    debug: vi.fn(),
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
    metric: vi.fn(),
  }) as unknown as ActionLogger & { debug: ReturnType<typeof vi.fn> };

const connection = createConnection(basicConnection, {
  email: EMAIL,
  apiToken: API_TOKEN,
  host: HOST,
});

describe("createGraphClient debug logging", () => {
  afterEach(() => {
    nock.cleanAll();
    vi.restoreAllMocks();
  });

  test("logs the request body and response data through the logger, never the credential", async () => {
    nock(`https://${HOST}`)
      .post("/gateway/api/graphql")
      .reply(200, { data: { tenantContexts: [{ cloudId: "cloud-1" }] } });
    const logger = createLogger();
    const consoleLog = vi.spyOn(console, "log").mockImplementation(() => {});

    await createGraphClient(connection, true, logger).request(QUERY);

    const logged = inspect([logger.debug.mock.calls, consoleLog.mock.calls], {
      depth: 10,
    });
    expect(logged).not.toContain(BASIC_CREDENTIAL);
    expect(logged).not.toContain(API_TOKEN);
    expect(consoleLog).not.toHaveBeenCalled();
    expect(logger.debug).toHaveBeenCalledWith(
      expect.stringContaining('"operationType":"query"'),
    );
    expect(logger.debug).toHaveBeenCalledWith(
      expect.stringContaining("cloudId"),
    );
    expect(inspect(logger.debug.mock.calls)).not.toContain("cloud-1");
  });

  test("returns a GraphQLClient instance", () => {
    expect(createGraphClient(connection)).toBeInstanceOf(GraphQLClient);
  });

  test("logs the operation type and length, never the query text or the variable values", async () => {
    nock(`https://${HOST}`)
      .post("/gateway/api/graphql")
      .reply(200, { data: { ok: true } });
    const logger = createLogger();

    await createGraphClient(connection, true, logger).request(
      "query Q($pw: String!) { ok(pw: $pw) }",
      { pw: "fake-password-123" },
    );

    const logged = inspect(logger.debug.mock.calls, { depth: 10 });
    expect(logged).not.toContain("fake-password-123");
    expect(logged).not.toContain("query Q($pw: String!)");
    expect(logged).toContain('"operationType":"query","queryLength":37');
    expect(logged).toContain("pw");
  });

  test("logs response keys but never response values", async () => {
    nock(`https://${HOST}`)
      .post("/gateway/api/graphql")
      .reply(200, {
        data: { session: { token: "fake-api-token-in-response" } },
      });
    const logger = createLogger();

    await createGraphClient(connection, true, logger).request(QUERY);

    const logged = inspect(logger.debug.mock.calls, { depth: 10 });
    expect(logged).not.toContain("fake-api-token-in-response");
    expect(logged).toContain("token");
    expect(logged).toContain("string");
  });

  test("logs GraphQL errors returned with a 200 status by code and path only", async () => {
    nock(`https://${HOST}`)
      .post("/gateway/api/graphql")
      .reply(200, {
        data: null,
        errors: [
          { message: "partial failure", extensions: { code: "PARTIAL" } },
        ],
      });
    const logger = createLogger();

    await expect(
      createGraphClient(connection, true, logger).request(QUERY),
    ).rejects.toThrow();

    const logged = inspect(logger.debug.mock.calls, { depth: 10 });
    expect(logged).toContain("PARTIAL");
    expect(logged).not.toContain("partial failure");
  });

  test("a failed request logs status and GraphQL errors, never variables or data", async () => {
    nock(`https://${HOST}`)
      .post("/gateway/api/graphql")
      .reply(400, {
        data: { leaked: "fake-api-token-in-data" },
        errors: [{ message: "Bad thing" }],
      });
    const logger = createLogger();

    await expect(
      createGraphClient(connection, true, logger).request(
        "query Q($pw: String!) { ok }",
        {
          pw: "fake-password-123",
        },
      ),
    ).rejects.toThrow();

    const logged = inspect(logger.debug.mock.calls, { depth: 10 });
    expect(logged).not.toContain("fake-password-123");
    expect(logged).not.toContain("fake-api-token-in-data");
    expect(logged).toContain("400");
    expect(logged).not.toContain("Bad thing");
  });

  test("never logs a secret from the query text when the query has no variables", async () => {
    nock(`https://${HOST}`)
      .post("/gateway/api/graphql")
      .reply(200, { data: {} });
    const logger = createLogger();
    const mutation = 'mutation { login(password: "hunter2-fake") { ok } }';

    await createGraphClient(connection, true, logger).request(mutation);

    const logged = inspect(logger.debug.mock.calls, { depth: 10 });
    expect(logged).not.toContain("hunter2-fake");
    expect(logged).toContain('"operationType":"mutation"');
    expect(logged).toContain(`"queryLength":${mutation.length}`);
  });

  test("logs the code and path of errors, never their message or extensions.value", async () => {
    nock(`https://${HOST}`)
      .post("/gateway/api/graphql")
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
      createGraphClient(connection, true, logger).request(QUERY),
    ).rejects.toThrow();

    const logged = inspect(logger.debug.mock.calls, { depth: 10 });
    expect(logged).not.toContain("hunter2-fake");
    expect(logged).toContain("INVALID_VARIABLE");
    expect(logged).toContain("login");
  });

  test("logs the code and path of errors on a failed request too, never their message", async () => {
    nock(`https://${HOST}`)
      .post("/gateway/api/graphql")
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
      createGraphClient(connection, true, logger).request(QUERY),
    ).rejects.toThrow();

    const logged = inspect(logger.debug.mock.calls, { depth: 10 });
    expect(logged).not.toContain("hunter2-fake");
    expect(logged).toContain("BAD_REQUEST");
  });

  test("logs nothing when debug is off", async () => {
    nock(`https://${HOST}`)
      .post("/gateway/api/graphql")
      .reply(200, { data: {} });
    const logger = createLogger();
    const consoleLog = vi.spyOn(console, "log").mockImplementation(() => {});

    await createGraphClient(connection, false, logger).request(QUERY);

    expect(logger.debug).not.toHaveBeenCalled();
    expect(consoleLog).not.toHaveBeenCalled();
  });
});
