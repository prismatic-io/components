import { inspect } from "node:util";
import type { ActionLogger } from "@prismatic-io/spectral";
import { createConnection } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createClient } from "./client";
import connections from "./connections";

const BASE_URL = "https://example.frontify.com";
const TOKEN = "fake-developer-token-debug-logging";
const QUERY = "query { currentUser { id } }";

const createLogger = () =>
  ({
    debug: vi.fn(),
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
    metric: vi.fn(),
  }) as unknown as ActionLogger & { debug: ReturnType<typeof vi.fn> };

const personalDeveloperToken = connections.find(
  ({ key }) => key === "personalDeveloperToken",
);
if (!personalDeveloperToken) {
  throw new Error("personalDeveloperToken connection not found");
}

const connection = createConnection(personalDeveloperToken, {
  baseUrl: BASE_URL,
  personalDeveloperToken: TOKEN,
});

describe("createClient debug logging", () => {
  afterEach(() => {
    nock.cleanAll();
    vi.restoreAllMocks();
  });

  test("never logs a webhook signing secret from the response, but logs its key", async () => {
    nock(BASE_URL)
      .post("/graphql")
      .reply(200, {
        data: {
          webhooks: [{ id: "wh-1", secret: "fake-webhook-secret-123" }],
        },
      });
    const logger = createLogger();

    await createClient({ connection, debug: true, logger }).request(QUERY);

    const logged = inspect(logger.debug.mock.calls, { depth: 10 });
    expect(logged).not.toContain("fake-webhook-secret-123");
    expect(logged).toContain("secret");
  });

  test("never logs request variables or the query text, but logs the operation type and length", async () => {
    nock(BASE_URL).post("/graphql").reply(200, { data: {} });
    const logger = createLogger();

    await createClient({ connection, debug: true, logger }).request(
      "mutation Login($password: String!) { login(password: $password) { id } }",
      { password: "fake-password-123" },
    );

    const logged = inspect(logger.debug.mock.calls, { depth: 10 });
    expect(logged).not.toContain("fake-password-123");
    expect(logged).not.toContain("mutation Login");
    expect(logged).toContain('"operationType":"mutation"');
  });

  test("a failing request never logs variables or response data, and logs the status", async () => {
    nock(BASE_URL)
      .post("/graphql")
      .reply(500, { data: { secret: "fake-webhook-secret-123" } });
    const logger = createLogger();

    await expect(
      createClient({ connection, debug: true, logger }).request(QUERY, {
        password: "fake-password-123",
      }),
    ).rejects.toThrow();

    const logged = inspect(logger.debug.mock.calls, { depth: 10 });
    expect(logged).not.toContain("fake-password-123");
    expect(logged).not.toContain("fake-webhook-secret-123");
    expect(logged).toContain("500");
  });

  test("a GraphQL error response logs the error code but never the variables or message", async () => {
    nock(BASE_URL)
      .post("/graphql")
      .reply(200, {
        data: null,
        errors: [{ message: "Not allowed", extensions: { code: "FORBIDDEN" } }],
      });
    const logger = createLogger();

    await expect(
      createClient({ connection, debug: true, logger }).request(QUERY, {
        password: "fake-password-123",
      }),
    ).rejects.toThrow();

    const logged = inspect(logger.debug.mock.calls, { depth: 10 });
    expect(logged).not.toContain("fake-password-123");
    expect(logged).toContain("FORBIDDEN");
    expect(logged).not.toContain("Not allowed");
  });

  test("logs the request query and the response shape through the logger, never the token", async () => {
    nock(BASE_URL)
      .post("/graphql")
      .reply(200, { data: { currentUser: { id: "user-42" } } });
    const logger = createLogger();
    const consoleLog = vi.spyOn(console, "log").mockImplementation(() => {});

    await createClient({ connection, debug: true, logger }).request(QUERY);

    const logged = inspect([logger.debug.mock.calls, consoleLog.mock.calls], {
      depth: 10,
    });
    expect(logged).not.toContain(TOKEN);
    expect(consoleLog).not.toHaveBeenCalled();
    expect(logger.debug).toHaveBeenCalledWith(
      expect.stringContaining('"operationType":"query"'),
    );
    expect(logger.debug).toHaveBeenCalledWith(
      expect.stringContaining("currentUser"),
    );
    expect(logged).not.toContain("user-42");
  });

  test("never logs a secret from the query text when the query has no variables", async () => {
    nock(BASE_URL).post("/graphql").reply(200, { data: {} });
    const logger = createLogger();
    const mutation = 'mutation { login(password: "hunter2-fake") { ok } }';

    await createClient({ connection, debug: true, logger }).request(mutation);

    const logged = inspect(logger.debug.mock.calls, { depth: 10 });
    expect(logged).not.toContain("hunter2-fake");
    expect(logged).toContain('"operationType":"mutation"');
    expect(logged).toContain(`"queryLength":${mutation.length}`);
  });

  test("logs the code and path of errors, never their message or extensions.value", async () => {
    nock(BASE_URL)
      .post("/graphql")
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
      createClient({ connection, debug: true, logger }).request(QUERY),
    ).rejects.toThrow();

    const logged = inspect(logger.debug.mock.calls, { depth: 10 });
    expect(logged).not.toContain("hunter2-fake");
    expect(logged).toContain("INVALID_VARIABLE");
    expect(logged).toContain("login");
  });

  test("logs the code and path of errors on a failed request too, never their message", async () => {
    nock(BASE_URL)
      .post("/graphql")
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
      createClient({ connection, debug: true, logger }).request(QUERY),
    ).rejects.toThrow();

    const logged = inspect(logger.debug.mock.calls, { depth: 10 });
    expect(logged).not.toContain("hunter2-fake");
    expect(logged).toContain("BAD_REQUEST");
  });

  test("logs nothing when debug is off", async () => {
    nock(BASE_URL).post("/graphql").reply(200, { data: {} });
    const logger = createLogger();
    const consoleLog = vi.spyOn(console, "log").mockImplementation(() => {});

    await createClient({ connection, debug: false, logger }).request(QUERY);

    expect(logger.debug).not.toHaveBeenCalled();
    expect(consoleLog).not.toHaveBeenCalled();
  });

  test("an unsupported connection throws without printing the connection's token", () => {
    const consoleLog = vi.spyOn(console, "log").mockImplementation(() => {});
    const unsupported = { ...connection, key: "unsupportedConnection" };

    expect(() =>
      createClient({ connection: unsupported, debug: false }),
    ).toThrow("Unsupported connection unsupportedConnection.");
    expect(inspect(consoleLog.mock.calls, { depth: 10 })).not.toContain(TOKEN);
  });
});
