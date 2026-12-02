import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { msIntuneOAuth2 } from "../../connections";
import { listUsersExamplePayload } from "../../examplePayloads";
import { listUsers } from "./listUsers";

const HOST = "https://graph.microsoft.com";
const PATH = "/v1.0/users";
const ACCESS_TOKEN = "test-access-token";

const connection = createConnection(
  msIntuneOAuth2,
  {
    authorizeUrl:
      "https://login.microsoftonline.com/common/oauth2/v2.0/authorize",
    tokenUrl: "https://login.microsoftonline.com/common/oauth2/v2.0/token",
    clientId: "test-client-id",
    clientSecret: "test-client-secret",
  },
  { access_token: ACCESS_TOKEN },
);

const listReply = listUsersExamplePayload.data;
const [firstUser, secondUser] = listReply.value;

const emptyPagination = {
  $top: undefined,
  $skip: undefined,
  $skipToken: undefined,
};
const emptyFilters = {
  $filter: undefined,
  $select: undefined,
  $expand: undefined,
  $orderBy: undefined,
  $count: false,
  $search: undefined,
  $format: undefined,
};

describe("listUsers", () => {
  afterEach(() => nock.cleanAll());

  test("returns a single page of users when Fetch All is false", async () => {
    const scope = nock(HOST)
      .get(PATH)
      .query({ $count: "false", $top: 1, $skip: 0 })
      .reply(200, listReply);

    const { result } = await invoke(listUsers, {
      connection,
      fetchAll: false,
      pagination: { ...emptyPagination, $top: 1, $skip: 0 },
      filters: emptyFilters,
    });

    expect(scope.isDone()).toBe(true);
    expect(result.data).toEqual(listReply);
  });

  test("follows @odata.nextLink and concatenates every page when Fetch All is true", async () => {
    nock(HOST)
      .get(PATH)
      .query({ $count: "false" })
      .reply(200, {
        value: [firstUser],
        "@odata.nextLink": `${HOST}${PATH}?$skiptoken=page-2`,
      });
    nock(HOST)
      .get(PATH)
      .query({ $skiptoken: "page-2" })
      .reply(200, { value: [secondUser] });

    const { result } = await invoke(listUsers, {
      connection,
      fetchAll: true,
      pagination: { ...emptyPagination, $top: 1, $skip: 0 },
      filters: emptyFilters,
    });

    expect(result.data).toEqual({ value: [firstUser, secondUser] });
  });

  test("forwards every filled OData input as a query parameter", async () => {
    const scope = nock(HOST)
      .get(PATH)
      .query({
        $filter: "accountEnabled eq true",
        $select: "id,displayName",
        $expand: "manager",
        $orderBy: "displayName",
        $top: 5,
        $skip: 10,
        $count: "false",
        $format: "json",
        $skipToken: "token-1",
      })
      .reply(200, listReply);

    await invoke(listUsers, {
      connection,
      fetchAll: false,
      pagination: { $top: 5, $skip: 10, $skipToken: "token-1" },
      filters: {
        ...emptyFilters,
        $filter: "accountEnabled eq true",
        $select: "id,displayName",
        $expand: "manager",
        $orderBy: "displayName",
        $format: "json",
      },
    });

    expect(scope.isDone()).toBe(true);
  });

  test("sends the ConsistencyLevel eventual header when Search is filled", async () => {
    const scope = nock(HOST)
      .get(PATH)
      .matchHeader("ConsistencyLevel", "eventual")
      .query({ $count: "false", $search: '"displayName:Adele"' })
      .reply(200, listReply);

    await invoke(listUsers, {
      connection,
      fetchAll: false,
      pagination: emptyPagination,
      filters: { ...emptyFilters, $search: '"displayName:Adele"' },
    });

    expect(scope.isDone()).toBe(true);
  });

  test("sends the ConsistencyLevel eventual header when Count is true", async () => {
    const scope = nock(HOST)
      .get(PATH)
      .matchHeader("ConsistencyLevel", "eventual")
      .query({ $count: "true" })
      .reply(200, { ...listReply, "@odata.count": 2 });

    const { result } = await invoke(listUsers, {
      connection,
      fetchAll: false,
      pagination: emptyPagination,
      filters: { ...emptyFilters, $count: true },
    });

    expect(scope.isDone()).toBe(true);
    expect(result.data).toEqual({ ...listReply, "@odata.count": 2 });
  });

  test("sends no ConsistencyLevel header when Search is blank and Count is false", async () => {
    const scope = nock(HOST, { badheaders: ["consistencylevel"] })
      .get(PATH)
      .query({ $count: "false" })
      .reply(200, listReply);

    await invoke(listUsers, {
      connection,
      fetchAll: false,
      pagination: emptyPagination,
      filters: emptyFilters,
    });

    expect(scope.isDone()).toBe(true);
  });

  test("surfaces the failure when the API rejects the request", async () => {
    nock(HOST)
      .get(PATH)
      .query({ $count: "false" })
      .reply(403, { error: { code: "Authorization_RequestDenied" } });

    await expect(
      invoke(listUsers, {
        connection,
        fetchAll: false,
        pagination: emptyPagination,
        filters: emptyFilters,
      }),
    ).rejects.toThrow();
  });
});
