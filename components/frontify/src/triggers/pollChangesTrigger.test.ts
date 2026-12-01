import type { ActionContext } from "@prismatic-io/spectral";
import {
  createConnection,
  defaultTriggerPayload,
  invokeTrigger,
} from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterEach, describe, expect, test, vi } from "vitest";
import connections from "../connections";
import type { AssetResponse, FrontifyChangesObject } from "../types";
import { pollChangesTrigger } from "./pollChangesTrigger";

const BASE_URL = "https://example.frontify.com";

const personalDeveloperToken = connections.find(
  ({ key }) => key === "personalDeveloperToken",
);
if (!personalDeveloperToken) {
  throw new Error("personalDeveloperToken connection not found");
}

const connection = createConnection(personalDeveloperToken, {
  baseUrl: BASE_URL,
  personalDeveloperToken: "fake-developer-token",
});

const makeAsset = (
  id: string,
  createdAt: string,
  modifiedAt: string,
): AssetResponse =>
  ({
    id,
    title: `Asset ${id}`,
    status: "FINISHED",
    createdAt,
    modifiedAt,
  }) as unknown as AssetResponse;

const assetsPage = (
  page: number,
  hasNextPage: boolean,
  items: AssetResponse[],
) => ({
  data: {
    library: {
      id: "library-1",
      name: "Example Library",
      assets: { limit: 25, page, total: 2, hasNextPage, items },
    },
  },
});

const createPollingContext = (seedState: Record<string, unknown>) => {
  let state = seedState;
  return {
    polling: {
      getState: () => state,
      setState: (newState: Record<string, unknown>) => {
        state = newState;
      },
      invokeAction: () => {
        throw new Error("not stubbed");
      },
    },
    debug: { enabled: false },
  } as unknown as Partial<ActionContext>;
};

const triggerUnderTest = {
  perform: pollChangesTrigger.perform,
} as unknown as Parameters<typeof invokeTrigger>[0];

describe("pollChangesTrigger batching declaration", () => {
  test("New and Updated Assets is opt-in batchable with a default batch size", () => {
    expect(pollChangesTrigger.triggerResolverSupport).toBe("valid");
    expect(pollChangesTrigger.batchConfig).toEqual({ batchSize: 50 });
    expect(pollChangesTrigger.triggerResolver?.resolveItems).toBeInstanceOf(
      Function,
    );
  });

  test("resolveItems flattens the payload shape perform actually returns", () => {
    const created = makeAsset(
      "asset-created",
      "2026-02-01T00:00:00.000Z",
      "2026-02-01T00:00:00.000Z",
    );
    const updated = makeAsset(
      "asset-updated",
      "2025-12-01T00:00:00.000Z",
      "2026-02-02T00:00:00.000Z",
    );
    const data: FrontifyChangesObject = {
      created: [created],
      updated: [updated],
    };
    const payload = { ...defaultTriggerPayload(), body: { data } };

    expect(
      pollChangesTrigger.triggerResolver?.resolveItems?.(
        {} as never,
        {
          payload,
        } as never,
      ),
    ).toEqual([
      { changeType: "created", record: created },
      { changeType: "updated", record: updated },
    ]);
  });
});

describe("pollChangesTrigger perform", () => {
  afterEach(() => {
    nock.cleanAll();
    vi.restoreAllMocks();
  });

  test("emits an asset that appears on two offset pages exactly once", async () => {
    const repeated = makeAsset(
      "asset-repeated",
      "2026-02-01T00:00:00.000Z",
      "2026-02-01T00:00:00.000Z",
    );
    const other = makeAsset(
      "asset-other",
      "2026-02-03T00:00:00.000Z",
      "2026-02-03T00:00:00.000Z",
    );
    nock(BASE_URL)
      .post("/graphql")
      .reply(200, assetsPage(1, true, [repeated]))
      .post("/graphql")
      .reply(200, assetsPage(2, false, [repeated, other]));

    const { result } = await invokeTrigger(
      triggerUnderTest,
      createPollingContext({ lastPolledAt: "2026-01-15T00:00:00.000Z" }),
      undefined,
      {
        connection,
        libraryId: "library-1",
        lookBackDate: undefined,
        showNewRecords: true,
        showUpdatedRecords: true,
      } as Record<string, unknown>,
    );

    const created = (
      result as unknown as {
        payload: { body: { data: FrontifyChangesObject } };
      }
    ).payload.body.data.created;
    expect(nock.isDone()).toBe(true);
    expect(created.filter(({ id }) => id === "asset-repeated")).toHaveLength(1);
    expect(created.map(({ id }) => id)).toEqual([
      "asset-repeated",
      "asset-other",
    ]);
  });
});
