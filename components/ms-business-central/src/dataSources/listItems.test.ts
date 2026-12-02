import { createConnection, invokeDataSource } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../connections";
import { createItemExamplePayload } from "../examplePayloads";
import { listItems } from "./listItems";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const FILTER = "startswith(displayName,'A')";
const LIST_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/items`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const item = createItemExamplePayload.data;

describe("listItems", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("requests the company's items with $select and $filter and returns them keyed by id, labeled by displayName, sorted by label", async () => {
    const scope = nock(HOST)
      .get(LIST_PATH)
      .query({ $select: "id,displayName", $filter: FILTER })
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, {
        value: [
          item,
          { ...item, id: "7469fe8e-2f35-ef11-840b-002248241214", displayName: "SEATTLE Mouse" },
          { ...item, id: "6358fd7d-2f35-ef11-840b-002248241214", displayName: "ATHENS Desk" },
        ],
      });

    const { result } = await invokeDataSource(listItems, {
      connection,
      companyId: COMPANY_ID,
      $filter: FILTER,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([
      { key: "6358fd7d-2f35-ef11-840b-002248241214", label: "ATHENS Desk" },
      { key: "5247fc6c-2f35-ef11-840b-002248241214", label: "PARIS Guest Chair, black" },
      { key: "7469fe8e-2f35-ef11-840b-002248241214", label: "SEATTLE Mouse" },
    ]);
  });

  test("returns an empty result for an empty reply", async () => {
    const scope = nock(HOST)
      .get(LIST_PATH)
      .query({ $select: "id,displayName", $filter: FILTER })
      .reply(200, { value: [] });

    const { result } = await invokeDataSource(listItems, {
      connection,
      companyId: COMPANY_ID,
      $filter: FILTER,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([]);
  });

  test("rejects when Business Central answers 401", async () => {
    const scope = nock(HOST)
      .get(LIST_PATH)
      .query(true)
      .reply(401, {
        error: { code: "Unauthorized", message: "The credentials provided are incorrect" },
      });

    await expect(
      invokeDataSource(listItems, { connection, companyId: COMPANY_ID, $filter: FILTER }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });

  test("sends only $select when no filter is given", async () => {
    const scope = nock(HOST)
      .get(LIST_PATH)
      .query({ $select: "id,displayName" })
      .reply(200, { value: [item] });

    const { result } = await invokeDataSource(listItems, {
      connection,
      companyId: COMPANY_ID,
      $filter: undefined,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([
      { key: "5247fc6c-2f35-ef11-840b-002248241214", label: "PARIS Guest Chair, black" },
    ]);
  });
});
