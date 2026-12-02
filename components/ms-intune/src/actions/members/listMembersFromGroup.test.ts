import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { msIntuneOAuth2 } from "../../connections";
import { listMembersFromGroupExamplePayload } from "../../examplePayloads";
import { listMembersFromGroup } from "./listMembersFromGroup";

const HOST = "https://graph.microsoft.com";
const GROUP_ID = "02bd9fd6-8f93-4758-87c3-1fb73740a315";
const PATH = `/v1.0/groups/${GROUP_ID}/members`;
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

const listReply = listMembersFromGroupExamplePayload.data;
const [firstMember] = listReply.value;
const secondMember = {
  id: "66666666-7777-8888-9999-000000000000",
  mail: "user2@contoso.com",
};

const emptyFilters = {
  $filter: undefined,
  $count: false,
  $select: undefined,
  $search: undefined,
  $expand: undefined,
};

describe("listMembersFromGroup", () => {
  afterEach(() => nock.cleanAll());

  test("returns a single page of members when Fetch All is false", async () => {
    const scope = nock(HOST)
      .get(PATH)
      .query({ $count: "false", $select: "id,mail" })
      .reply(200, listReply);

    const { result } = await invoke(listMembersFromGroup, {
      connection,
      fetchAll: false,
      groupId: GROUP_ID,
      $top: undefined,
      filters: { ...emptyFilters, $select: "id,mail" },
    });

    expect(scope.isDone()).toBe(true);
    expect(result.data).toEqual(listReply);
  });

  test("follows @odata.nextLink and concatenates every page when Fetch All is true", async () => {
    nock(HOST)
      .get(PATH)
      .query({ $count: "false" })
      .reply(200, {
        value: [firstMember],
        "@odata.nextLink": `${HOST}${PATH}?$skiptoken=page-2`,
      });
    nock(HOST)
      .get(PATH)
      .query({ $skiptoken: "page-2" })
      .reply(200, { value: [secondMember] });

    const { result } = await invoke(listMembersFromGroup, {
      connection,
      fetchAll: true,
      groupId: GROUP_ID,
      $top: 1,
      filters: emptyFilters,
    });

    expect(result.data).toEqual({ value: [firstMember, secondMember] });
  });

  test("forwards every filled OData input as a query parameter", async () => {
    const scope = nock(HOST)
      .get(PATH)
      .query({
        $filter: "accountEnabled eq true",
        $select: "id,mail",
        $expand: "manager",
        $count: "false",
        $top: 5,
      })
      .reply(200, listReply);

    await invoke(listMembersFromGroup, {
      connection,
      fetchAll: false,
      groupId: GROUP_ID,
      $top: 5,
      filters: {
        ...emptyFilters,
        $filter: "accountEnabled eq true",
        $select: "id,mail",
        $expand: "manager",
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

    await invoke(listMembersFromGroup, {
      connection,
      fetchAll: false,
      groupId: GROUP_ID,
      $top: undefined,
      filters: { ...emptyFilters, $search: '"displayName:Adele"' },
    });

    expect(scope.isDone()).toBe(true);
  });

  test("sends the ConsistencyLevel eventual header when Count is true", async () => {
    const scope = nock(HOST)
      .get(PATH)
      .matchHeader("ConsistencyLevel", "eventual")
      .query({ $count: "true" })
      .reply(200, { ...listReply, "@odata.count": 1 });

    const { result } = await invoke(listMembersFromGroup, {
      connection,
      fetchAll: false,
      groupId: GROUP_ID,
      $top: undefined,
      filters: { ...emptyFilters, $count: true },
    });

    expect(scope.isDone()).toBe(true);
    expect(result.data).toEqual({ ...listReply, "@odata.count": 1 });
  });

  test("sends no ConsistencyLevel header when Search is blank and Count is false", async () => {
    const scope = nock(HOST, { badheaders: ["consistencylevel"] })
      .get(PATH)
      .query({ $count: "false" })
      .reply(200, listReply);

    await invoke(listMembersFromGroup, {
      connection,
      fetchAll: false,
      groupId: GROUP_ID,
      $top: undefined,
      filters: emptyFilters,
    });

    expect(scope.isDone()).toBe(true);
  });

  test("surfaces the failure when the group does not exist", async () => {
    nock(HOST)
      .get(PATH)
      .query({ $count: "false" })
      .reply(404, { error: { code: "Request_ResourceNotFound" } });

    await expect(
      invoke(listMembersFromGroup, {
        connection,
        fetchAll: false,
        groupId: GROUP_ID,
        $top: undefined,
        filters: emptyFilters,
      }),
    ).rejects.toThrow();
  });
});
