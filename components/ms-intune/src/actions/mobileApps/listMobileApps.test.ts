import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { msIntuneOAuth2 } from "../../connections";
import { listMobileAppsExamplePayload } from "../../examplePayloads";
import { listMobileApps } from "./listMobileApps";

const HOST = "https://graph.microsoft.com";
const PATH = "/v1.0/deviceAppManagement/mobileApps";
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

const listReply = listMobileAppsExamplePayload.data;
const [firstApp] = listReply.value;
const secondApp = { ...firstApp, id: "0177548a-548a-0177-8a54-77018a547702" };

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

describe("listMobileApps", () => {
  afterEach(() => nock.cleanAll());

  test("returns a single page of mobile apps when Fetch All is false", async () => {
    const scope = nock(HOST)
      .get(PATH)
      .query({ $count: "false", $top: 1, $skip: 0 })
      .reply(200, listReply);

    const { result } = await invoke(listMobileApps, {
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
        value: [firstApp],
        "@odata.nextLink": `${HOST}${PATH}?$skiptoken=page-2`,
      });
    nock(HOST)
      .get(PATH)
      .query({ $skiptoken: "page-2" })
      .reply(200, { value: [secondApp] });

    const { result } = await invoke(listMobileApps, {
      connection,
      fetchAll: true,
      pagination: { ...emptyPagination, $top: 1, $skip: 0 },
      filters: emptyFilters,
    });

    expect(result.data).toEqual({ value: [firstApp, secondApp] });
  });

  test("sends only $count=false when every optional input is blank", async () => {
    const scope = nock(HOST)
      .get(PATH)
      .query({ $count: "false" })
      .reply(200, listReply);

    await invoke(listMobileApps, {
      connection,
      fetchAll: false,
      pagination: emptyPagination,
      filters: emptyFilters,
    });

    expect(scope.isDone()).toBe(true);
  });

  test("forwards every Pagination and Filters child as exact OData query params when Fetch All is false", async () => {
    const scope = nock(HOST)
      .get(PATH)
      .query({
        $filter: "isAssigned eq true",
        $select: "id,displayName",
        $expand: "assignments",
        $orderBy: "displayName desc",
        $top: 5,
        $skip: 10,
        $count: "true",
        $search: '"displayName:Office"',
        $format: "json",
        $skipToken: "page-token",
      })
      .reply(200, listReply);

    await invoke(listMobileApps, {
      connection,
      fetchAll: false,
      pagination: { $top: 5, $skip: 10, $skipToken: "page-token" },
      filters: {
        $filter: "isAssigned eq true",
        $select: "id,displayName",
        $expand: "assignments",
        $orderBy: "displayName desc",
        $count: true,
        $search: '"displayName:Office"',
        $format: "json",
      },
    });

    expect(scope.isDone()).toBe(true);
  });

  test("keeps the Filters params but drops every Pagination child on the first request when Fetch All is true", async () => {
    const firstPage = nock(HOST)
      .get(PATH)
      .query({
        $filter: "isAssigned eq true",
        $select: "id,displayName",
        $count: "true",
      })
      .reply(200, {
        value: [firstApp],
        "@odata.nextLink": `${HOST}${PATH}?$skiptoken=page-2`,
      });
    const secondPage = nock(HOST)
      .get(PATH)
      .query({ $skiptoken: "page-2" })
      .reply(200, { value: [secondApp] });

    await invoke(listMobileApps, {
      connection,
      fetchAll: true,
      pagination: { $top: 5, $skip: 10, $skipToken: "page-token" },
      filters: {
        ...emptyFilters,
        $filter: "isAssigned eq true",
        $select: "id,displayName",
        $count: true,
      },
    });

    expect(firstPage.isDone()).toBe(true);
    expect(secondPage.isDone()).toBe(true);
  });

  test("surfaces the failure when the API rejects the request", async () => {
    nock(HOST)
      .get(PATH)
      .query({ $count: "false" })
      .reply(403, { error: { code: "Authorization_RequestDenied" } });

    await expect(
      invoke(listMobileApps, {
        connection,
        fetchAll: false,
        pagination: emptyPagination,
        filters: emptyFilters,
      }),
    ).rejects.toThrow();
  });
});
