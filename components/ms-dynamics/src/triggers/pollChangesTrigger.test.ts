import { util } from "@prismatic-io/spectral";
import { afterEach, describe, expect, test, vi } from "vitest";
import { BATCH_SIZE } from "../constants";
import { pollChangesTriggerExamplePayload } from "../examplePayloads";
import { createMockConnection, createMockContext } from "../testHelpers";
import type { DynamicsChangesObject } from "../types";

const getData = (result: { payload: { body: { data: unknown } } }) =>
  result.payload.body.data as DynamicsChangesObject;

const { mockRetrieveMultiple } = vi.hoisted(() => ({ mockRetrieveMultiple: vi.fn() }));

vi.mock("../client", () => ({
  createCrmClient: vi.fn().mockResolvedValue({
    retrieveMultiple: mockRetrieveMultiple,
  }),
}));

vi.mock("../util", async (importOriginal) => {
  const actual = (await importOriginal()) as Record<string, unknown>;
  return {
    ...actual,
    paginateQueryEntities: vi
      .fn()
      .mockImplementation(async (retrieveFn: (...args: unknown[]) => unknown) => {
        const data = await retrieveFn();
        return { data };
      }),
  };
});

import { pollChangesTrigger } from "./pollChangesTrigger";

const conn = createMockConnection();

const createPollingContext = (state: Record<string, unknown> = {}) => {
  let currentState = state;
  return {
    debug: { enabled: false },
    logger: { debug: () => {}, info: () => {} },
    polling: {
      getState: () => currentState,
      setState: (s: Record<string, unknown>) => {
        currentState = s;
      },
    },
    getCurrentState: () => currentState,
  } as any;
};

describe("pollChangesTrigger", () => {
  afterEach(() => vi.clearAllMocks());

  test("cursor/state advance: first poll with lookBackDate uses it as filter start", async () => {
    mockRetrieveMultiple.mockResolvedValueOnce({
      value: [
        {
          accountid: "id-1",
          name: "New Account",
          createdon: "2025-06-01T10:00:00Z",
          modifiedon: "2025-06-01T10:00:00Z",
        },
      ],
    });

    const ctx = createPollingContext({});
    const result = await pollChangesTrigger.perform(
      ctx,
      { body: {} } as any,
      {
        connection: conn,
        entityType: "accounts",
        lookBackDate: "2025-01-01",
        filterExpression: undefined,
        showNewRecords: true,
        showUpdatedRecords: true,
      } as any
    );

    const newState = ctx.polling.getState();
    expect(newState.lastPolledAt).toBe("2025-06-01T10:00:00Z");
    expect(getData(result).created).toHaveLength(1);
    expect(result.polledNoChanges).toBe(false);
  });

  test("dedup/classification: createdon > lastPolledAt is created, modifiedon > lastPolledAt is updated", async () => {
    const lastPolledAt = "2025-05-01T00:00:00Z";

    mockRetrieveMultiple.mockResolvedValueOnce({
      value: [
        {
          accountid: "new-1",
          createdon: "2025-05-15T10:00:00Z",
          modifiedon: "2025-05-15T10:00:00Z",
        },
        {
          accountid: "updated-1",
          createdon: "2025-01-01T10:00:00Z",
          modifiedon: "2025-05-15T12:00:00Z",
        },
      ],
    });

    const ctx = createPollingContext({ lastPolledAt });
    const result = await pollChangesTrigger.perform(
      ctx,
      { body: {} } as any,
      {
        connection: conn,
        entityType: "accounts",
        lookBackDate: undefined,
        filterExpression: undefined,
        showNewRecords: true,
        showUpdatedRecords: true,
      } as any
    );

    expect(getData(result).created).toHaveLength(1);
    expect(getData(result).created[0].accountid).toBe("new-1");
    expect(getData(result).updated).toHaveLength(1);
    expect(getData(result).updated[0].accountid).toBe("updated-1");
  });

  test("showNewRecords=false excludes created records", async () => {
    const lastPolledAt = "2025-05-01T00:00:00Z";

    mockRetrieveMultiple.mockResolvedValueOnce({
      value: [
        {
          accountid: "new-1",
          createdon: "2025-05-15T10:00:00Z",
          modifiedon: "2025-05-15T10:00:00Z",
        },
        {
          accountid: "updated-1",
          createdon: "2025-01-01T10:00:00Z",
          modifiedon: "2025-05-15T12:00:00Z",
        },
      ],
    });

    const ctx = createPollingContext({ lastPolledAt });
    const result = await pollChangesTrigger.perform(
      ctx,
      { body: {} } as any,
      {
        connection: conn,
        entityType: "accounts",
        lookBackDate: undefined,
        filterExpression: undefined,
        showNewRecords: false,
        showUpdatedRecords: true,
      } as any
    );

    expect(getData(result).created).toHaveLength(0);
    expect(getData(result).updated).toHaveLength(1);
  });

  test("cursor advances to max modifiedon from returned records", async () => {
    const lastPolledAt = "2025-05-01T00:00:00Z";

    mockRetrieveMultiple.mockResolvedValueOnce({
      value: [
        {
          accountid: "a",
          createdon: "2025-05-10T08:00:00Z",
          modifiedon: "2025-05-10T08:00:00Z",
        },
        {
          accountid: "b",
          createdon: "2025-05-12T09:00:00Z",
          modifiedon: "2025-05-15T14:00:00Z",
        },
        {
          accountid: "c",
          createdon: "2025-05-11T07:00:00Z",
          modifiedon: "2025-05-13T11:00:00Z",
        },
      ],
    });

    const ctx = createPollingContext({ lastPolledAt });
    await pollChangesTrigger.perform(
      ctx,
      { body: {} } as any,
      {
        connection: conn,
        entityType: "accounts",
        lookBackDate: undefined,
        filterExpression: undefined,
        showNewRecords: true,
        showUpdatedRecords: true,
      } as any
    );

    expect(ctx.polling.getState().lastPolledAt).toBe("2025-05-15T14:00:00Z");
  });

  test("a string timestamp with an offset is saved as a UTC cursor", async () => {
    mockRetrieveMultiple.mockResolvedValueOnce({
      value: [
        {
          accountid: "a",
          createdon: "2025-05-10T08:00:00Z",
          modifiedon: "2025-05-16T14:00:00+02:00",
        },
      ],
    });

    const ctx = createPollingContext({ lastPolledAt: "2025-05-01T00:00:00Z" });
    await pollChangesTrigger.perform(
      ctx,
      { body: {} } as any,
      {
        connection: conn,
        entityType: "accounts",
        lookBackDate: undefined,
        filterExpression: undefined,
        showNewRecords: true,
        showUpdatedRecords: true,
      } as any
    );

    expect(ctx.polling.getState().lastPolledAt).toBe("2025-05-16T12:00:00Z");
  });

  test("reads Date timestamps, as dynamics-web-api returns them: classifies and advances the cursor", async () => {
    mockRetrieveMultiple.mockResolvedValueOnce({
      value: [
        {
          accountid: "new",
          createdon: util.types.toDate("2025-05-10T08:00:00Z"),
          modifiedon: util.types.toDate("2025-05-10T08:00:00Z"),
        },
        {
          accountid: "changed",
          createdon: util.types.toDate("2025-01-01T09:00:00Z"),
          modifiedon: util.types.toDate("2025-05-15T14:00:00Z"),
        },
      ],
    });

    const ctx = createPollingContext({ lastPolledAt: "2025-05-01T00:00:00Z" });
    const result = await pollChangesTrigger.perform(
      ctx,
      { body: {} } as any,
      {
        connection: conn,
        entityType: "accounts",
        lookBackDate: undefined,
        filterExpression: undefined,
        showNewRecords: true,
        showUpdatedRecords: true,
      } as any
    );

    const data = getData(result);
    expect(data.created?.map((record) => record.accountid)).toEqual(["new"]);
    expect(data.updated?.map((record) => record.accountid)).toEqual(["changed"]);
    expect(ctx.polling.getState().lastPolledAt).toBe("2025-05-15T14:00:00Z");
  });

  test("initial sync seeds all records despite toggles=false", async () => {
    mockRetrieveMultiple.mockResolvedValueOnce({
      value: [
        {
          accountid: "new-1",
          createdon: "2025-06-01T10:00:00Z",
          modifiedon: "2025-06-01T10:00:00Z",
        },
        {
          accountid: "updated-1",
          createdon: "2024-06-01T10:00:00Z",
          modifiedon: "2025-06-01T12:00:00Z",
        },
      ],
    });

    const ctx = createPollingContext({});
    const result = await pollChangesTrigger.perform(
      ctx,
      { body: {} } as any,
      {
        connection: conn,
        entityType: "accounts",
        lookBackDate: "2025-01-01",
        filterExpression: undefined,
        showNewRecords: false,
        showUpdatedRecords: false,
      } as any
    );

    const total = getData(result).created.length + getData(result).updated.length;
    expect(total).toBeGreaterThan(0);
    expect(result.polledNoChanges).toBe(false);
  });

  test("steady-state respects toggles after initial sync", async () => {
    const lastPolledAt = "2025-05-01T00:00:00Z";

    mockRetrieveMultiple.mockResolvedValueOnce({
      value: [
        {
          accountid: "new-1",
          createdon: "2025-05-15T10:00:00Z",
          modifiedon: "2025-05-15T10:00:00Z",
        },
        {
          accountid: "updated-1",
          createdon: "2025-01-01T10:00:00Z",
          modifiedon: "2025-05-15T12:00:00Z",
        },
      ],
    });

    const ctx = createPollingContext({ lastPolledAt });
    const result = await pollChangesTrigger.perform(
      ctx,
      { body: {} } as any,
      {
        connection: conn,
        entityType: "accounts",
        lookBackDate: undefined,
        filterExpression: undefined,
        showNewRecords: false,
        showUpdatedRecords: false,
      } as any
    );

    expect(getData(result).created).toHaveLength(0);
    expect(getData(result).updated).toHaveLength(0);
    expect(result.polledNoChanges).toBe(true);
  });

  test("empty result keeps the stored cursor and returns polledNoChanges: true", async () => {
    mockRetrieveMultiple.mockResolvedValueOnce({ value: [] });

    const ctx = createPollingContext({ lastPolledAt: "2025-05-01T00:00:00Z" });
    const result = await pollChangesTrigger.perform(
      ctx,
      { body: {} } as any,
      {
        connection: conn,
        entityType: "accounts",
        lookBackDate: undefined,
        filterExpression: undefined,
        showNewRecords: true,
        showUpdatedRecords: true,
      } as any
    );

    expect(getData(result).created).toHaveLength(0);
    expect(getData(result).updated).toHaveLength(0);
    expect(result.polledNoChanges).toBe(true);
    expect(ctx.polling.getState().lastPolledAt).toBe("2025-05-01T00:00:00Z");
  });

  test("cross-poll: the cursor from poll 1 drives the filter of poll 2, and an empty poll 2 keeps it", async () => {
    const seed = "2025-05-01T00:00:00Z";
    const params = {
      connection: conn,
      entityType: "accounts",
      lookBackDate: undefined,
      filterExpression: undefined,
      showNewRecords: true,
      showUpdatedRecords: true,
    } as any;

    mockRetrieveMultiple.mockResolvedValueOnce({
      value: [
        {
          accountid: "a",
          createdon: "2025-05-10T08:00:00Z",
          modifiedon: "2025-05-10T08:00:00Z",
        },
        {
          accountid: "b",
          createdon: "2025-01-01T09:00:00Z",
          modifiedon: "2025-05-12T09:00:00Z",
        },
      ],
    });
    mockRetrieveMultiple.mockResolvedValueOnce({ value: [] });

    const ctx = createPollingContext({ lastPolledAt: seed });

    const first = await pollChangesTrigger.perform(ctx, { body: {} } as any, params);
    expect(mockRetrieveMultiple.mock.calls[0][0].filter).toBe(`modifiedon ge ${seed}`);
    expect(first.polledNoChanges).toBe(false);
    expect(ctx.polling.getState().lastPolledAt).toBe("2025-05-12T09:00:00Z");

    const second = await pollChangesTrigger.perform(ctx, { body: {} } as any, params);
    expect(mockRetrieveMultiple.mock.calls[1][0].filter).toBe("modifiedon ge 2025-05-12T09:00:00Z");
    expect(second.polledNoChanges).toBe(true);
    expect(getData(second)).toEqual({ created: [], updated: [] });
    expect(ctx.polling.getState().lastPolledAt).toBe("2025-05-12T09:00:00Z");
  });

  test("cross-poll: a record saved in the cursor's second after poll 1 is delivered by poll 2, and nothing is delivered twice", async () => {
    const params = {
      connection: conn,
      entityType: "accounts",
      lookBackDate: undefined,
      filterExpression: undefined,
      showNewRecords: true,
      showUpdatedRecords: true,
    } as any;
    const early = {
      "@odata.etag": 'W/"101"',
      accountid: "early",
      createdon: util.types.toDate("2025-05-12T09:00:00Z"),
      modifiedon: util.types.toDate("2025-05-12T09:00:00Z"),
    };
    const sameSecond = {
      "@odata.etag": 'W/"102"',
      accountid: "same-second",
      createdon: util.types.toDate("2025-05-12T09:00:00Z"),
      modifiedon: util.types.toDate("2025-05-12T09:00:00Z"),
    };

    mockRetrieveMultiple.mockResolvedValueOnce({ value: [early] });
    mockRetrieveMultiple.mockResolvedValueOnce({ value: [early, sameSecond] });
    mockRetrieveMultiple.mockResolvedValueOnce({ value: [early, sameSecond] });

    const ctx = createPollingContext({ lastPolledAt: "2025-05-01T00:00:00Z" });

    const first = await pollChangesTrigger.perform(ctx, { body: {} } as any, params);
    expect(getData(first).created?.map((record) => record.accountid)).toEqual(["early"]);

    const second = await pollChangesTrigger.perform(ctx, { body: {} } as any, params);
    expect(mockRetrieveMultiple.mock.calls[1][0].filter).toBe("modifiedon ge 2025-05-12T09:00:00Z");
    expect(getData(second).created?.map((record) => record.accountid)).toEqual(["same-second"]);
    expect(getData(second).updated).toEqual([]);
    expect(second.polledNoChanges).toBe(false);

    const third = await pollChangesTrigger.perform(ctx, { body: {} } as any, params);
    expect(getData(third)).toEqual({ created: [], updated: [] });
    expect(third.polledNoChanges).toBe(true);
    expect(ctx.polling.getState().lastPolledAt).toBe("2025-05-12T09:00:00Z");
  });
});

describe("pollChangesTrigger batching declaration", () => {
  test("declares valid resolver support, the batch size and resolveItems", () => {
    expect(pollChangesTrigger.triggerResolverSupport).toBe("valid");
    expect(pollChangesTrigger.batchConfig?.batchSize).toBe(BATCH_SIZE);
    expect(pollChangesTrigger.triggerResolver?.resolveItems).toBeInstanceOf(Function);
  });

  test("resolveItems flattens created and updated records from a realistic payload", () => {
    const { payload } = pollChangesTriggerExamplePayload;
    const changes: DynamicsChangesObject = payload.body.data;

    const items = pollChangesTrigger.triggerResolver?.resolveItems?.(createMockContext(), {
      payload,
    } as any);

    expect(items).toEqual([
      { changeType: "created", record: changes.created?.[0] },
      { changeType: "updated", record: changes.updated?.[0] },
    ]);
    expect(items).toHaveLength(2);
  });
  test("Date-valued timestamps from the SDK classify records and advance the cursor", async () => {
    mockRetrieveMultiple.mockResolvedValueOnce({
      value: [
        {
          accountid: "new-1",
          createdon: new Date("2025-05-15T10:00:00Z"),
          modifiedon: new Date("2025-05-15T10:00:00Z"),
        },
        {
          accountid: "updated-1",
          createdon: new Date("2025-01-01T10:00:00Z"),
          modifiedon: new Date("2025-05-16T12:00:00Z"),
        },
      ],
    });

    const ctx = createPollingContext({ lastPolledAt: "2025-05-01T00:00:00Z" });
    const result = await pollChangesTrigger.perform(
      ctx,
      { body: {} } as any,
      {
        connection: conn,
        entityType: "accounts",
        lookBackDate: undefined,
        filterExpression: undefined,
        showNewRecords: true,
        showUpdatedRecords: true,
      } as any
    );

    expect(getData(result).created.map((r) => r.accountid)).toEqual(["new-1"]);
    expect(getData(result).updated.map((r) => r.accountid)).toEqual(["updated-1"]);
    expect(ctx.polling.getState().lastPolledAt).toBe("2025-05-16T12:00:00Z");
  });

  test("an empty saved cursor is treated as no state", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2025-06-01T12:00:00.000Z"));
    mockRetrieveMultiple.mockResolvedValueOnce({ value: [] });

    try {
      const ctx = createPollingContext({ lastPolledAt: "" });
      await pollChangesTrigger.perform(
        ctx,
        { body: {} } as any,
        {
          connection: conn,
          entityType: "accounts",
          lookBackDate: "2025-01-01",
          filterExpression: undefined,
          showNewRecords: true,
          showUpdatedRecords: true,
        } as any
      );

      expect(mockRetrieveMultiple.mock.lastCall?.[0].filter).toBe(
        "modifiedon ge 2025-01-01T00:00:00Z"
      );
      expect(ctx.polling.getState().lastPolledAt).toBe("2025-01-01T00:00:00Z");
    } finally {
      vi.useRealTimers();
    }
  });
});
