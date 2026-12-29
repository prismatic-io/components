import type { HttpClient } from "@prismatic-io/spectral/dist/clients/http";
import nock from "nock";
import { createClient } from "../client";
import { DEVICE_PAGE_CURSOR } from "../constants";
import { FALCON_BASE, testConnection } from "../testHelpers";
import { collectPaged, collectPagedByToken } from "./pagination";
import {
  getHostDetailsExamplePayload,
  getVulnerabilitiesExamplePayload,
} from "../examplePayloads";

const deviceExample = getHostDetailsExamplePayload.data
  .resources?.[0] as Record<string, string>;
const vulnerabilityExample = getVulnerabilitiesExamplePayload.data
  .resources?.[0] as Record<string, string>;

const DEVICES_PATH = "/devices/combined/devices/v1";
const SPOTLIGHT_PATH = "/spotlight/combined/vulnerabilities/v1";

const devicePage = (ids: string[]) =>
  ids.map((id) => ({ ...deviceExample, device_id: id }));

let client: HttpClient;

beforeAll(async () => {
  client = await createClient(testConnection);
});

afterEach(() => {
  nock.cleanAll();
});

describe("collectPaged with a maximum offset window", () => {
  const pageRequests = (requested: [string, string][]) =>
    nock(FALCON_BASE)
      .get(DEVICES_PATH)
      .query(true)
      .times(5)
      .reply(200, (uri) => {
        const search = new URL(uri, FALCON_BASE).searchParams;
        const offset = search.get("offset") ?? "0";
        const limit = search.get("limit") ?? "0";
        requested.push([offset, limit]);
        return {
          resources: devicePage(
            Array.from({ length: Number(limit) }, (_, i) => `d${offset}-${i}`),
          ),
          meta: { pagination: { offset: Number(offset), total: 1000 } },
        };
      });

  test("shortens the last page so offset plus limit never passes the window", async () => {
    const requested: [string, string][] = [];
    pageRequests(requested);

    const result = await collectPaged(
      client,
      DEVICES_PATH,
      { limit: 100 },
      true,
      undefined,
      250,
    );

    expect(requested).toEqual([
      ["0", "100"],
      ["100", "100"],
      ["200", "50"],
    ]);
    expect(result.resources).toHaveLength(250);
  });

  test("stops without another request once the window is reached exactly", async () => {
    const requested: [string, string][] = [];
    pageRequests(requested);

    const result = await collectPaged(
      client,
      DEVICES_PATH,
      { limit: 100 },
      true,
      undefined,
      200,
    );

    expect(requested).toEqual([
      ["0", "100"],
      ["100", "100"],
    ]);
    expect(result.resources).toHaveLength(200);
  });
});

describe("collectPaged", () => {
  test("issues exactly one request and hands back the API's own pagination block", async () => {
    const scope = nock(FALCON_BASE)
      .get(DEVICES_PATH)
      .query(true)
      .times(2)
      .reply(200, {
        resources: devicePage(["a", "b"]),
        meta: { pagination: { offset: 0, limit: 2, total: 40 } },
      });

    const result = await collectPaged(
      client,
      DEVICES_PATH,
      { limit: 2 },
      false,
    );

    expect(result.resources).toHaveLength(2);
    expect(result.meta?.pagination?.total).toBe(40);
    expect(scope.isDone()).toBe(false);
  });

  test("advances the offset by the records actually returned, not by the limit", async () => {
    const offsets: (string | undefined)[] = [];

    nock(FALCON_BASE)
      .get(DEVICES_PATH)
      .query((actual) => {
        offsets.push((actual as Record<string, string>).offset);
        return true;
      })
      .reply(200, {
        resources: devicePage(["a", "b", "c"]),
        meta: { pagination: { offset: 0, limit: 10, total: 5 } },
      });
    nock(FALCON_BASE)
      .get(DEVICES_PATH)
      .query((actual) => {
        offsets.push((actual as Record<string, string>).offset);
        return true;
      })
      .reply(200, {
        resources: devicePage(["d", "e"]),
        meta: { pagination: { offset: 3, limit: 10, total: 5 } },
      });

    const result = await collectPaged(
      client,
      DEVICES_PATH,
      { limit: 10 },
      true,
    );

    expect(offsets).toEqual([undefined, "3"]);
    expect(
      result.resources.map((r) => (r as { device_id: string }).device_id),
    ).toEqual(["a", "b", "c", "d", "e"]);
  });

  test("stops on a zero-length page even when the reported total says more remains", async () => {
    nock(FALCON_BASE)
      .get(DEVICES_PATH)
      .query(true)
      .reply(200, {
        resources: devicePage(["a"]),
        meta: { pagination: { offset: 0, limit: 1, total: 500 } },
      });
    nock(FALCON_BASE)
      .get(DEVICES_PATH)
      .query(true)
      .reply(200, {
        resources: [],
        meta: { pagination: { offset: 1, limit: 1, total: 500 } },
      });

    const result = await collectPaged(client, DEVICES_PATH, { limit: 1 }, true);

    expect(result.resources).toHaveLength(1);
    expect(nock.isDone()).toBe(true);
  });

  test("gives up at the page cap when the API reports a total it never delivers", async () => {
    let requests = 0;

    nock(FALCON_BASE)
      .persist()
      .get(DEVICES_PATH)
      .query(() => {
        requests += 1;
        return true;
      })
      .reply(200, {
        resources: devicePage(["a"]),
        meta: { pagination: { offset: 0, limit: 1, total: 1_000_000 } },
      });

    const result = await collectPaged(client, DEVICES_PATH, { limit: 1 }, true);

    expect(requests).toBe(200);
    expect(result.resources).toHaveLength(200);
  }, 30_000);

  test("stops at a caller-supplied page cap below the default", async () => {
    let requests = 0;

    nock(FALCON_BASE)
      .persist()
      .get(DEVICES_PATH)
      .query(() => {
        requests += 1;
        return true;
      })
      .reply(200, {
        resources: devicePage(["a"]),
        meta: { pagination: { offset: 0, limit: 1, total: 1_000_000 } },
      });

    const result = await collectPaged(
      client,
      DEVICES_PATH,
      { limit: 1 },
      true,
      3,
    );

    expect(requests).toBe(3);
    expect(result.resources).toHaveLength(3);
  });
});

describe("collectPagedByToken", () => {
  test("issues exactly one request when not fetching every page", async () => {
    nock(FALCON_BASE)
      .get(SPOTLIGHT_PATH)
      .query(true)
      .reply(200, {
        resources: [vulnerabilityExample],
        meta: { pagination: { limit: 1, total: 9, after: "token-1" } },
      });

    const result = await collectPagedByToken(
      client,
      SPOTLIGHT_PATH,
      { limit: 1 },
      false,
    );

    expect(result.resources).toHaveLength(1);
    expect(result.meta?.pagination?.after).toBe("token-1");
    expect(nock.isDone()).toBe(true);
  });

  test("threads the after token forward and exits once the API stops issuing one", async () => {
    const tokens: (string | undefined)[] = [];

    nock(FALCON_BASE)
      .get(SPOTLIGHT_PATH)
      .query((actual) => {
        tokens.push((actual as Record<string, string>).after);
        return true;
      })
      .reply(200, {
        resources: [{ ...vulnerabilityExample, id: "vuln-1" }],
        meta: { pagination: { limit: 1, after: "token-1" } },
      });
    nock(FALCON_BASE)
      .get(SPOTLIGHT_PATH)
      .query((actual) => {
        tokens.push((actual as Record<string, string>).after);
        return true;
      })
      .reply(200, {
        resources: [{ ...vulnerabilityExample, id: "vuln-2" }],
        meta: { pagination: { limit: 1, after: "token-2" } },
      });
    nock(FALCON_BASE)
      .get(SPOTLIGHT_PATH)
      .query((actual) => {
        tokens.push((actual as Record<string, string>).after);
        return true;
      })
      .reply(200, {
        resources: [{ ...vulnerabilityExample, id: "vuln-3" }],
        meta: { pagination: { limit: 1 } },
      });

    const result = await collectPagedByToken(
      client,
      SPOTLIGHT_PATH,
      { limit: 1 },
      true,
    );

    expect(tokens).toEqual([undefined, "token-1", "token-2"]);
    expect(result.resources.map((r) => (r as { id: string }).id)).toEqual([
      "vuln-1",
      "vuln-2",
      "vuln-3",
    ]);
  });

  test("stops on a zero-length page even while the API keeps issuing tokens", async () => {
    nock(FALCON_BASE)
      .get(SPOTLIGHT_PATH)
      .query(true)
      .reply(200, {
        resources: [vulnerabilityExample],
        meta: { pagination: { limit: 1, after: "token-1" } },
      });
    nock(FALCON_BASE)
      .get(SPOTLIGHT_PATH)
      .query(true)
      .reply(200, {
        resources: [],
        meta: { pagination: { limit: 1, after: "token-2" } },
      });

    const result = await collectPagedByToken(
      client,
      SPOTLIGHT_PATH,
      { limit: 1 },
      true,
    );

    expect(result.resources).toHaveLength(1);
    expect(nock.isDone()).toBe(true);
  });
});

describe("collectPagedByToken with the host offset token", () => {
  test("sends each page's next value as the offset and stops once next is empty", async () => {
    const offsets: (string | undefined)[] = [];
    const record = (query: object) => {
      offsets.push((query as Record<string, string>).offset);
      return true;
    };

    nock(FALCON_BASE)
      .get(DEVICES_PATH)
      .query(record)
      .reply(200, {
        resources: devicePage(["a"]),
        meta: {
          pagination: { offset: "o-1", limit: 1, total: 2, next: "n-1" },
        },
      });
    nock(FALCON_BASE)
      .get(DEVICES_PATH)
      .query(record)
      .reply(200, {
        resources: devicePage(["b"]),
        meta: { pagination: { offset: "n-1", limit: 1, total: 2, next: "" } },
      });

    const result = await collectPagedByToken<{ device_id: string }>(
      client,
      DEVICES_PATH,
      { limit: 1 },
      true,
      DEVICE_PAGE_CURSOR,
    );

    expect(result.resources.map((record) => record.device_id)).toEqual([
      "a",
      "b",
    ]);
    expect(offsets).toEqual([undefined, "n-1"]);
    expect(nock.isDone()).toBe(true);
  });

  test("stops at the page cap a caller passes", async () => {
    const scope = nock(FALCON_BASE)
      .get(DEVICES_PATH)
      .query(true)
      .times(2)
      .reply(200, {
        resources: devicePage(["a"]),
        meta: { pagination: { offset: "o", limit: 1, total: 9, next: "n" } },
      });

    const result = await collectPagedByToken(
      client,
      DEVICES_PATH,
      { limit: 1 },
      true,
      DEVICE_PAGE_CURSOR,
      2,
    );

    expect(result.resources).toHaveLength(2);
    expect(scope.isDone()).toBe(true);
  });
});
