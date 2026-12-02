import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { msIntuneOAuth2 } from "../../connections";
import { reprocessUserLicenseAssignmentExamplePayload } from "../../examplePayloads";
import { reprocessUserLicenseAssignment } from "./reprocessUserLicenseAssignment";

const HOST = "https://graph.microsoft.com";
const USER_ID = "87d349ed-44d7-43e1-9a83-5f2406dee5bd";
const PATH = `/v1.0/users/${USER_ID}/reprocessLicenseAssignment`;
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

const reprocessedUser = reprocessUserLicenseAssignmentExamplePayload.data;

describe("reprocessUserLicenseAssignment", () => {
  afterEach(() => nock.cleanAll());

  test("posts to the reprocess endpoint with no body and returns the user", async () => {
    const scope = nock(HOST).post(PATH).reply(202, reprocessedUser);

    const { result } = await invoke(reprocessUserLicenseAssignment, {
      connection,
      userId: USER_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(result.data).toEqual(reprocessedUser);
  });

  test("puts a user principal name in the path unencoded", async () => {
    const scope = nock(HOST)
      .post("/v1.0/users/adele.vance@contoso.com/reprocessLicenseAssignment")
      .reply(202, reprocessedUser);

    await invoke(reprocessUserLicenseAssignment, {
      connection,
      userId: "adele.vance@contoso.com",
    });

    expect(scope.isDone()).toBe(true);
  });

  test("truncates a guest user principal name and the action segment at the first # (current behavior)", async () => {
    const scope = nock(HOST)
      .post("/v1.0/users/adele_contoso.com")
      .reply(202, reprocessedUser);

    await invoke(reprocessUserLicenseAssignment, {
      connection,
      userId: "adele_contoso.com#EXT#@fabrikam.onmicrosoft.com",
    });

    expect(scope.isDone()).toBe(true);
  });

  test("surfaces the failure when the user does not exist", async () => {
    nock(HOST)
      .post(PATH)
      .reply(404, { error: { code: "Request_ResourceNotFound" } });

    await expect(
      invoke(reprocessUserLicenseAssignment, {
        connection,
        userId: USER_ID,
      }),
    ).rejects.toThrow();
  });
});
