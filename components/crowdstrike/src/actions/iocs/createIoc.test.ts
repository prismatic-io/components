import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { createIocExamplePayload } from "../../examplePayloads/iocs";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { createIoc } from "./createIoc";
import { getIocExamplePayload } from "../../examplePayloads/iocs";

const iocExample = getIocExamplePayload.data.resources?.[0] as Record<
  string,
  string
>;

const INDICATORS_PATH = "/iocs/entities/indicators/v1";

const params = {
  connection: testConnection,
  type: "sha256",
  value: iocExample.value,
  action: "detect",
  severity: "high",
  platforms: ["windows"],
  description: undefined,
  filename: undefined,
  applyGlobally: true,
  hostGroups: [] as string[],
  expiration: undefined,
  requestOptions: {
    comment: undefined,
    retrodetects: false,
    ignoreWarnings: false,
  },
};

afterEach(() => {
  nock.cleanAll();
});

describe("createIoc", () => {
  test("creates a globally applied indicator without a host group list", async () => {
    let body: Record<string, unknown> = {};
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .post(INDICATORS_PATH, (actual) => {
        body = actual as Record<string, string>;
        return true;
      })
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, createIocExamplePayload.data);

    const { result } = await invoke(createIoc, params);

    expect(body).toEqual({
      indicators: [
        {
          type: "sha256",
          value: iocExample.value,
          action: "detect",
          severity: "high",
          platforms: ["windows"],
          applied_globally: true,
        },
      ],
    });
    expect(query).toEqual({ retrodetects: "false", ignore_warnings: "false" });
    expect(result.data).toEqual(createIocExamplePayload.data);
  });

  test("scopes a non-global indicator to the selected host groups", async () => {
    let body: { indicators: Record<string, unknown>[] } = { indicators: [] };
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .post(INDICATORS_PATH, (actual) => {
        body = actual as { indicators: Record<string, unknown>[] };
        return true;
      })
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, createIocExamplePayload.data);

    await invoke(createIoc, {
      ...params,
      applyGlobally: false,
      hostGroups: ["0123456789abcdef0123456789abcdef"],
      requestOptions: {
        comment: "Added from the threat intelligence feed",
        retrodetects: true,
        ignoreWarnings: false,
      },
    });

    expect(body.indicators[0].host_groups).toEqual([
      "0123456789abcdef0123456789abcdef",
    ]);
    expect(query).toEqual({ retrodetects: "true", ignore_warnings: "false" });
  });

  test("refuses a detecting indicator with no severity, before any request", async () => {
    const scope = nock(FALCON_BASE)
      .post(INDICATORS_PATH)
      .query(true)
      .reply(200, createIocExamplePayload.data);

    await expect(
      invoke(createIoc, { ...params, severity: undefined }),
    ).rejects.toThrow(/A severity is required when the action is "detect"/);
    expect(scope.isDone()).toBe(false);
  });

  test("refuses a non-global indicator with no host groups, before any request", async () => {
    const scope = nock(FALCON_BASE)
      .post(INDICATORS_PATH)
      .query(true)
      .reply(200, createIocExamplePayload.data);

    await expect(
      invoke(createIoc, { ...params, applyGlobally: false, hostGroups: [] }),
    ).rejects.toThrow(/At least one host group is required/);
    expect(scope.isDone()).toBe(false);
  });

  test("sends only the required fields when every optional input is omitted", async () => {
    let body: Record<string, unknown> = {};
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .post(INDICATORS_PATH, (actual) => {
        body = actual as Record<string, string>;
        return true;
      })
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, createIocExamplePayload.data);

    await invoke(createIoc, {
      ...params,
      action: "allow",
      severity: undefined,
    });

    expect(body).toEqual({
      indicators: [
        {
          type: "sha256",
          value: iocExample.value,
          action: "allow",
          platforms: ["windows"],
          applied_globally: true,
        },
      ],
    });
    expect(query).toEqual({ retrodetects: "false", ignore_warnings: "false" });
  });

  test("refuses an empty Platforms list, before any request", async () => {
    const scope = nock(FALCON_BASE)
      .post(INDICATORS_PATH)
      .query(true)
      .reply(200, createIocExamplePayload.data);

    await expect(
      invoke(createIoc, { ...params, platforms: [] }),
    ).rejects.toThrow(/Platforms requires at least one value/);
    expect(scope.isDone()).toBe(false);
  });

  test("surfaces a rejected creation", async () => {
    nock(FALCON_BASE)
      .post(INDICATORS_PATH)
      .query(true)
      .reply(400, falconError(400, "indicator already exists"));

    await expect(invoke(createIoc, params)).rejects.toThrow(/status code 400/);
  });
});
