import { ConnectionError } from "@prismatic-io/spectral";
import { createConnection } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { createClient, partialSuccessOf, resolveBaseUrl } from "./client";
import { apiClientCredentials, oauth2ClientCredentials } from "./connections";
import { FALCON_BASE, testConnection } from "./testHelpers";
import { getHostDetailsExamplePayload } from "./examplePayloads";
import component from "./index";

const deviceExample = getHostDetailsExamplePayload.data
  .resources?.[0] as Record<string, string>;

const PROBE_PATH = "/devices/entities/devices/v2";

const apiConnection = (memberCid = "") =>
  createConnection(apiClientCredentials, {
    baseUrl: FALCON_BASE,
    clientId: "client-id",
    clientSecret: "client-secret",
    memberCid,
  });

afterEach(() => {
  nock.cleanAll();
});

describe("resolveBaseUrl", () => {
  test("derives the API host from the OAuth token URL", () => {
    expect(resolveBaseUrl(testConnection)).toBe(FALCON_BASE);
    expect(
      resolveBaseUrl(
        createConnection(oauth2ClientCredentials, {
          tokenUrl: "https://api.eu-1.crowdstrike.com/oauth2/token/",
        }),
      ),
    ).toBe("https://api.eu-1.crowdstrike.com");
  });

  test("trims a trailing slash from the API client region", () => {
    expect(
      resolveBaseUrl(
        createConnection(apiClientCredentials, {
          baseUrl: " https://api.us-2.crowdstrike.com/ ",
        }),
      ),
    ).toBe("https://api.us-2.crowdstrike.com");
  });
});

describe("createClient connection handling", () => {
  test("rejects a connection this component does not recognize", async () => {
    await expect(
      createClient(
        createConnection(
          { key: "somethingElse" } as typeof oauth2ClientCredentials,
          { baseUrl: FALCON_BASE },
        ),
      ),
    ).rejects.toThrow("Unexpected connection type: somethingElse");
  });

  test("reads the OAuth token off the connection with no token round trip", async () => {
    const tokenScope = nock(FALCON_BASE)
      .post("/oauth2/token")
      .reply(200, { access_token: "should-not-be-used" });
    let authorization: string | undefined;

    nock(FALCON_BASE)
      .get(PROBE_PATH)
      .query(true)
      .reply(function () {
        authorization = this.req.headers.authorization as string;
        return [200, { resources: [deviceExample] }];
      });

    const client = await createClient(testConnection);
    await client.get(PROBE_PATH, { params: { ids: ["a"] } });

    expect(authorization).toBe("Bearer test-access-token");
    expect(tokenScope.isDone()).toBe(false);
  });

  test("exchanges the API client credentials for a token and uses it", async () => {
    let tokenBody: Record<string, unknown> = {};

    nock(FALCON_BASE)
      .post("/oauth2/token", (body) => {
        tokenBody = body as Record<string, string>;
        return true;
      })
      .reply(200, {
        access_token: "exchanged-token",
        expires_in: 1799,
        token_type: "bearer",
      });
    let authorization: string | undefined;
    nock(FALCON_BASE)
      .get(PROBE_PATH)
      .query(true)
      .reply(function () {
        authorization = this.req.headers.authorization as string;
        return [200, { resources: [deviceExample] }];
      });

    const client = await createClient(apiConnection());
    await client.get(PROBE_PATH, { params: { ids: ["a"] } });

    expect(tokenBody).toEqual({
      client_id: "client-id",
      client_secret: "client-secret",
    });
    expect(tokenBody).not.toHaveProperty("member_cid");
    expect(authorization).toBe("Bearer exchanged-token");
  });

  test("appends member_cid for an MSSP parent tenant", async () => {
    let tokenBody: Record<string, unknown> = {};

    nock(FALCON_BASE)
      .post("/oauth2/token", (body) => {
        tokenBody = body as Record<string, string>;
        return true;
      })
      .reply(200, { access_token: "exchanged-token" });

    await createClient(apiConnection("member-cid-1"));

    expect(tokenBody.member_cid).toBe("member-cid-1");
  });

  test("raises a connection error when the token response carries no token", async () => {
    nock(FALCON_BASE).post("/oauth2/token").reply(200, { expires_in: 1799 });

    await expect(createClient(apiConnection())).rejects.toThrow(
      /returned no access token/,
    );
  });

  test("raises a connection error when the OAuth connection carries no token", async () => {
    const noToken = createConnection(oauth2ClientCredentials, {
      tokenUrl: `${FALCON_BASE}/oauth2/token`,
    });

    await expect(createClient(noToken)).rejects.toThrow(ConnectionError);
  });

  test("raises a connection error carrying the API's own message when the exchange is refused", async () => {
    nock(FALCON_BASE)
      .post("/oauth2/token")
      .reply(401, {
        errors: [{ code: 401, message: "access denied, invalid bearer token" }],
      });

    await expect(createClient(apiConnection())).rejects.toThrow(
      /Failed to authenticate with CrowdStrike \(HTTP 401\)\. 401: access denied, invalid bearer token/,
    );
  });
});

describe("createClient response envelope handling", () => {
  test("raises a 2xx whose envelope carries only errors", async () => {
    nock(FALCON_BASE)
      .get(PROBE_PATH)
      .query(true)
      .reply(200, {
        resources: [],
        errors: [{ code: 404, message: "device not found" }],
      });

    const client = await createClient(testConnection);

    await expect(
      client.get(PROBE_PATH, { params: { ids: ["missing"] } }),
    ).rejects.toThrow(
      "CrowdStrike rejected the request: 404: device not found",
    );
  });

  test("passes a partial success through so the caller keeps the resolved records", async () => {
    nock(FALCON_BASE)
      .get(PROBE_PATH)
      .query(true)
      .reply(200, {
        resources: [deviceExample],
        errors: [{ code: 404, message: "device not found" }],
      });

    const client = await createClient(testConnection);
    const { data } = await client.get(PROBE_PATH, {
      params: { ids: ["good", "missing"] },
    });

    expect(data).toEqual({
      resources: [deviceExample],
      errors: [{ code: 404, message: "device not found" }],
    });
  });

  test("rejects an HTTP 400 that carries resources, leaving the choice to the caller", async () => {
    const errors = [
      {
        code: 400,
        message: "invalid device id [ffffffffffffffffffffffffffffffff]",
      },
    ];
    nock(FALCON_BASE)
      .get(PROBE_PATH)
      .query(true)
      .reply(400, { resources: [deviceExample], errors });

    const client = await createClient(testConnection);
    const error = await client
      .get(PROBE_PATH, {
        params: { ids: ["good", "ffffffffffffffffffffffffffffffff"] },
      })
      .catch((caught) => caught);

    expect(error.message).toBe("Request failed with status code 400");
    expect(partialSuccessOf(error)?.data).toEqual({
      resources: [deviceExample],
      errors,
    });
  });

  describe("partialSuccessOf", () => {
    const failure = (status: number, data: unknown) => ({
      response: { status, data },
    });

    test.each([
      ["a 400 with empty resources", failure(400, { resources: [] })],
      ["a 400 with no resources key", failure(400, { errors: [] })],
      [
        "a 404 with non-empty resources",
        failure(404, { resources: [deviceExample] }),
      ],
      ["a non-object error", new Error("x")],
    ])("returns undefined for %s", (_label, error) => {
      expect(partialSuccessOf(error)).toBeUndefined();
    });

    test("returns the response for a 400 with non-empty resources", () => {
      const error = failure(400, { resources: [deviceExample] });
      expect(partialSuccessOf(error)).toBe(error.response);
    });
  });

  test.each(["post", "patch", "delete"] as const)(
    "still rejects an HTTP 400 on %s even when it carries resources",
    async (method) => {
      nock(FALCON_BASE)
        .intercept(PROBE_PATH, method.toUpperCase())
        .query(true)
        .reply(400, {
          resources: [deviceExample],
          errors: [{ code: 400, message: "invalid id [b]" }],
        });

      const client = await createClient(testConnection);

      await expect(
        client.request({ method, url: PROBE_PATH, params: { ids: ["a"] } }),
      ).rejects.toThrow("Request failed with status code 400");
    },
  );

  test("still rejects an HTTP 400 on a GET whose resources are empty", async () => {
    nock(FALCON_BASE)
      .get(PROBE_PATH)
      .query(true)
      .reply(400, {
        resources: [],
        errors: [{ code: 400, message: "invalid device id [a]" }],
      });

    const client = await createClient(testConnection);

    await expect(
      client.get(PROBE_PATH, { params: { ids: ["a"] } }),
    ).rejects.toThrow("Request failed with status code 400");
  });

  test.each([404, 500])(
    "still rejects HTTP %i even when it carries resources",
    async (status) => {
      nock(FALCON_BASE)
        .post(PROBE_PATH)
        .reply(status, {
          resources: [deviceExample],
          errors: [{ code: status, message: "failed" }],
        });

      const client = await createClient(testConnection);

      await expect(client.post(PROBE_PATH, { ids: ["a"] })).rejects.toThrow(
        `Request failed with status code ${status}`,
      );
    },
  );

  test.each([401, 403])(
    "maps HTTP %i to a connection error even when it carries resources",
    async (status) => {
      nock(FALCON_BASE)
        .post(PROBE_PATH)
        .reply(status, {
          resources: [deviceExample],
          errors: [{ code: status, message: "access denied" }],
        });

      const client = await createClient(testConnection);

      await expect(client.post(PROBE_PATH, { ids: ["a"] })).rejects.toThrow(
        ConnectionError,
      );
    },
  );
});

describe("createClient error mapping", () => {
  test.each([401, 403])(
    "maps HTTP %i to a connection error naming the scope requirement",
    async (status) => {
      nock(FALCON_BASE)
        .get(PROBE_PATH)
        .query(true)
        .reply(status, {
          errors: [{ code: status, message: "access denied" }],
        });

      const client = await createClient(testConnection);

      await expect(
        client.get(PROBE_PATH, { params: { ids: ["a"] } }),
      ).rejects.toThrow(ConnectionError);
    },
  );

  test("rethrows HTTP 429 as the original error, keeping the retry window on it", async () => {
    nock(FALCON_BASE)
      .post(PROBE_PATH)
      .reply(
        429,
        { errors: [{ code: 429, message: "too many requests" }] },
        { "x-ratelimit-retryafter": "1787097600" },
      );

    const client = await createClient(testConnection);

    const error = await client
      .post(PROBE_PATH, { ids: ["a"] })
      .catch((caught) => caught);

    expect(error.message).toBe("Request failed with status code 429");
    expect(error.response.status).toBe(429);
    expect(error.response.headers["x-ratelimit-retryafter"]).toBe("1787097600");
  });

  test("rethrows any other status as the original error, keeping the body on it", async () => {
    nock(FALCON_BASE)
      .post(PROBE_PATH)
      .reply(400, {
        errors: [
          { code: 400, message: "invalid ids" },
          { code: 400, message: "too many ids" },
        ],
      });

    const client = await createClient(testConnection);

    const error = await client
      .post(PROBE_PATH, { ids: ["a"] })
      .catch((caught) => caught);

    expect(error.message).toBe("Request failed with status code 400");
    expect(error.response.data.errors).toHaveLength(2);
  });

  test("surfaces the vendor's error message through the component's error hook", async () => {
    nock(FALCON_BASE)
      .get(PROBE_PATH)
      .query(true)
      .reply(400, { errors: [{ code: 400, message: "invalid device id" }] });

    const { perform } = component.actions.getHostDetails as unknown as {
      perform: (context: unknown, params: unknown) => Promise<unknown>;
    };

    const error = (await perform(
      { debug: { enabled: false }, logger: console },
      { connection: testConnection, hostIds: ["a"] },
    ).catch((caught) => caught)) as {
      message: string;
      status: number;
      data: { errors: { message: string }[] };
    };

    expect(error.message).toBe("Request failed with status code 400");
    expect(error.status).toBe(400);
    expect(error.data.errors[0].message).toBe("invalid device id");
  });

  test("rethrows the transport error untouched when the body says nothing", async () => {
    nock(FALCON_BASE).post(PROBE_PATH).reply(400);

    const client = await createClient(testConnection);

    await expect(client.post(PROBE_PATH, { ids: ["a"] })).rejects.toThrow(
      "Request failed with status code 400",
    );
  });
});

describe("createClient retry behavior", () => {
  test("retries a 5xx on an idempotent method three times before giving up", async () => {
    let attempts = 0;

    nock(FALCON_BASE)
      .get(PROBE_PATH)
      .query(true)
      .times(4)
      .reply(() => {
        attempts += 1;
        return [500, { errors: [{ code: 500, message: "internal error" }] }];
      });

    const client = await createClient(testConnection);

    await expect(
      client.get(PROBE_PATH, { params: { ids: ["a"] } }),
    ).rejects.toThrow(/status code 500/);
    expect(attempts).toBe(4);
  }, 20000);

  test("retries HTTP 429 on an idempotent method as well", async () => {
    let attempts = 0;

    nock(FALCON_BASE)
      .get(PROBE_PATH)
      .query(true)
      .times(4)
      .reply(() => {
        attempts += 1;
        return [429, { errors: [{ code: 429, message: "too many requests" }] }];
      });

    const client = await createClient(testConnection);

    await expect(
      client.get(PROBE_PATH, { params: { ids: ["a"] } }),
    ).rejects.toThrow("Request failed with status code 429");
    expect(attempts).toBe(4);
  }, 20000);

  test("does not retry a 5xx on a non-idempotent method", async () => {
    let attempts = 0;

    nock(FALCON_BASE)
      .post(PROBE_PATH)
      .times(4)
      .reply(() => {
        attempts += 1;
        return [500, { errors: [{ code: 500, message: "internal error" }] }];
      });

    const client = await createClient(testConnection);

    await expect(client.post(PROBE_PATH, { ids: ["a"] })).rejects.toThrow(
      /status code 500/,
    );
    expect(attempts).toBe(1);
  });
});
