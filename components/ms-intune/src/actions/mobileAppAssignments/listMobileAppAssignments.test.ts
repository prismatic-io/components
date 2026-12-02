import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { msIntuneOAuth2 } from "../../connections";
import { listMobileAppAssignmentsExamplePayload } from "../../examplePayloads";
import { listMobileAppAssignments } from "./listMobileAppAssignments";

const HOST = "https://graph.microsoft.com";
const MOBILE_APP_ID = "0177548a-548a-0177-8a54-77018a547701";
const PATH = `/v1.0/deviceAppManagement/mobileApps/${MOBILE_APP_ID}/assignments`;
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

const listReply = listMobileAppAssignmentsExamplePayload.data;
const [firstAssignment] = listReply.value;
const secondAssignment = {
  ...firstAssignment,
  id: "591620b7-20b7-5916-b720-1659b7201660",
};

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

describe("listMobileAppAssignments", () => {
  afterEach(() => nock.cleanAll());

  test("returns a single page of assignments when Fetch All is false", async () => {
    const scope = nock(HOST)
      .get(PATH)
      .query({ $count: "false", $top: 1 })
      .reply(200, listReply);

    const { result } = await invoke(listMobileAppAssignments, {
      connection,
      mobileAppId: MOBILE_APP_ID,
      fetchAll: false,
      pagination: { ...emptyPagination, $top: 1 },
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
        value: [firstAssignment],
        "@odata.nextLink": `${HOST}${PATH}?$skiptoken=page-2`,
      });
    nock(HOST)
      .get(PATH)
      .query({ $skiptoken: "page-2" })
      .reply(200, { value: [secondAssignment] });

    const { result } = await invoke(listMobileAppAssignments, {
      connection,
      mobileAppId: MOBILE_APP_ID,
      fetchAll: true,
      pagination: { ...emptyPagination, $top: 1 },
      filters: emptyFilters,
    });

    expect(result.data).toEqual({
      value: [firstAssignment, secondAssignment],
    });
  });

  test("sends only $count=false when every optional input is blank", async () => {
    const scope = nock(HOST)
      .get(PATH)
      .query({ $count: "false" })
      .reply(200, listReply);

    await invoke(listMobileAppAssignments, {
      connection,
      mobileAppId: MOBILE_APP_ID,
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
        $filter: "intent eq 'required'",
        $select: "id,intent",
        $expand: "target",
        $orderBy: "id desc",
        $top: 5,
        $skip: 10,
        $count: "true",
        $search: '"intent:required"',
        $format: "json",
        $skipToken: "page-token",
      })
      .reply(200, listReply);

    await invoke(listMobileAppAssignments, {
      connection,
      mobileAppId: MOBILE_APP_ID,
      fetchAll: false,
      pagination: { $top: 5, $skip: 10, $skipToken: "page-token" },
      filters: {
        $filter: "intent eq 'required'",
        $select: "id,intent",
        $expand: "target",
        $orderBy: "id desc",
        $count: true,
        $search: '"intent:required"',
        $format: "json",
      },
    });

    expect(scope.isDone()).toBe(true);
  });

  test("keeps the Filters params but drops every Pagination child on the first request when Fetch All is true", async () => {
    const firstPage = nock(HOST)
      .get(PATH)
      .query({
        $filter: "intent eq 'required'",
        $select: "id,intent",
        $count: "true",
      })
      .reply(200, {
        value: [firstAssignment],
        "@odata.nextLink": `${HOST}${PATH}?$skiptoken=page-2`,
      });
    const secondPage = nock(HOST)
      .get(PATH)
      .query({ $skiptoken: "page-2" })
      .reply(200, { value: [secondAssignment] });

    await invoke(listMobileAppAssignments, {
      connection,
      mobileAppId: MOBILE_APP_ID,
      fetchAll: true,
      pagination: { $top: 5, $skip: 10, $skipToken: "page-token" },
      filters: {
        ...emptyFilters,
        $filter: "intent eq 'required'",
        $select: "id,intent",
        $count: true,
      },
    });

    expect(firstPage.isDone()).toBe(true);
    expect(secondPage.isDone()).toBe(true);
  });

  test("interpolates the mobile app ID into the path without encoding it (current behavior)", async () => {
    const scope = nock(HOST)
      .get("/v1.0/deviceAppManagement/mobileApps/O'Brien%20")
      .query({ $count: "false" })
      .reply(200, listReply);

    await invoke(listMobileAppAssignments, {
      connection,
      mobileAppId: "O'Brien #1?",
      fetchAll: false,
      pagination: emptyPagination,
      filters: emptyFilters,
    });

    expect(scope.isDone()).toBe(true);
  });

  test("surfaces the failure when the mobile app does not exist", async () => {
    nock(HOST)
      .get(PATH)
      .query({ $count: "false" })
      .reply(404, { error: { code: "ResourceNotFound" } });

    await expect(
      invoke(listMobileAppAssignments, {
        connection,
        mobileAppId: MOBILE_APP_ID,
        fetchAll: false,
        pagination: emptyPagination,
        filters: emptyFilters,
      }),
    ).rejects.toThrow();
  });
});
