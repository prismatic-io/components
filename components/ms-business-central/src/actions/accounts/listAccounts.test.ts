import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { listAccountsExamplePayload } from "../../examplePayloads";
import { listAccounts } from "./listAccounts";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const LIST_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/accounts`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = listAccountsExamplePayload.data;

describe("listAccounts request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("sends every OData parameter when every optional input is filled (current behavior)", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      odataQueryParams: {
        $filter: "category eq 'Assets'",
        $select: "id,number,displayName",
        $expand: "defaultDimensions",
        $orderBy: "number asc",
        $top: "10",
        $skip: "5",
        $count: true,
        $search: "Balance",
        $format: "json",
        $skipToken: "token-1",
      },
    };

    const scope = nock(HOST)
      .get(LIST_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .query({
        $filter: "category eq 'Assets'",
        $select: "id,number,displayName",
        $expand: "defaultDimensions",
        $orderBy: "number asc",
        $top: "10",
        $skip: "5",
        $count: "true",
        $search: "Balance",
        $format: "json",
        $skipToken: "token-1",
      })
      .reply(200, fixture);

    const { result } = await invoke(listAccounts, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("sends only $count=false when every optional input is omitted (current behavior)", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      odataQueryParams: {
        $filter: undefined,
        $select: undefined,
        $expand: undefined,
        $orderBy: undefined,
        $top: undefined,
        $skip: undefined,
        $count: false,
        $search: undefined,
        $format: undefined,
        $skipToken: undefined,
      },
    };

    const scope = nock(HOST).get(LIST_PATH).query({ $count: "false" }).reply(200, fixture);

    const { result } = await invoke(listAccounts, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("sends no OData parameter when the odataQueryParams group is absent", async () => {
    const params = { connection, companyId: COMPANY_ID };

    const scope = nock(HOST).get(LIST_PATH).reply(200, fixture);

    const { result } = await invoke(listAccounts, params as never);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 404", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      odataQueryParams: {
        $filter: undefined,
        $select: undefined,
        $expand: undefined,
        $orderBy: undefined,
        $top: undefined,
        $skip: undefined,
        $count: false,
        $search: undefined,
        $format: undefined,
        $skipToken: undefined,
      },
    };

    const scope = nock(HOST)
      .get(LIST_PATH)
      .query(true)
      .reply(404, { error: { code: "BadRequest_NotFound", message: "The company was not found" } });

    await expect(invoke(listAccounts, params)).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
