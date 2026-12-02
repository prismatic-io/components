import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { msIntuneOAuth2 } from "../../connections";
import { NO_RESPONSE_SUCCESSFUL_PAYLOAD } from "../../constants";
import { updateUser } from "./updateUser";

const HOST = "https://graph.microsoft.com";
const USER_ID = "87d349ed-44d7-43e1-9a83-5f2406dee5bd";
const PATH = `/v1.0/users/${USER_ID}`;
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

const baseParams = {
  connection,
  userId: USER_ID,
  accountEnabled: true,
  displayName: "Adele Vance",
  userPrincipalName: "AdeleV",
  domain: "contoso.com",
  name: { givenName: "Adele", surname: "Vance" },
  jobTitle: "Retail Manager",
  additionalProperties: { officeLocation: "18/2111" },
};

describe("updateUser", () => {
  afterEach(() => nock.cleanAll());

  test("joins the principal name to the domain, flattens the name group, and returns the confirmation", async () => {
    const scope = nock(HOST)
      .patch(PATH, {
        accountEnabled: true,
        displayName: "Adele Vance",
        userPrincipalName: "AdeleV@contoso.com",
        givenName: "Adele",
        surname: "Vance",
        jobTitle: "Retail Manager",
        officeLocation: "18/2111",
      })
      .reply(204);

    const { result } = await invoke(updateUser, baseParams);

    expect(scope.isDone()).toBe(true);
    expect(result.data).toEqual(NO_RESPONSE_SUCCESSFUL_PAYLOAD);
  });

  test("sends only Account Enabled and Display Name when every optional input is blank", async () => {
    const scope = nock(HOST)
      .patch(PATH, {
        accountEnabled: false,
        displayName: "Adele Vance",
      })
      .reply(204);

    await invoke(updateUser, {
      connection,
      userId: USER_ID,
      accountEnabled: false,
      displayName: "Adele Vance",
      userPrincipalName: undefined,
      domain: undefined,
      name: { givenName: undefined, surname: undefined },
      jobTitle: undefined,
      additionalProperties: undefined,
    });

    expect(scope.isDone()).toBe(true);
  });

  test("rejects a User Principal Name without a Domain and sends no request", async () => {
    const scope = nock(HOST).patch(PATH).reply(204);

    await expect(
      invoke(updateUser, { ...baseParams, domain: undefined }),
    ).rejects.toThrow(
      "'Domain' and 'User Principal Name' inputs must be provided together.",
    );
    expect(scope.isDone()).toBe(false);
  });

  test("rejects a Domain without a User Principal Name and sends no request", async () => {
    const scope = nock(HOST).patch(PATH).reply(204);

    await expect(
      invoke(updateUser, { ...baseParams, userPrincipalName: undefined }),
    ).rejects.toThrow(
      "'Domain' and 'User Principal Name' inputs must be provided together.",
    );
    expect(scope.isDone()).toBe(false);
  });

  test("puts a user principal name in the path unencoded", async () => {
    const scope = nock(HOST)
      .patch("/v1.0/users/adele.vance@contoso.com")
      .reply(204);

    await invoke(updateUser, {
      ...baseParams,
      userId: "adele.vance@contoso.com",
    });

    expect(scope.isDone()).toBe(true);
  });

  test("truncates a guest user principal name at the first # (current behavior)", async () => {
    const scope = nock(HOST).patch("/v1.0/users/adele_contoso.com").reply(204);

    await invoke(updateUser, {
      ...baseParams,
      userId: "adele_contoso.com#EXT#@fabrikam.onmicrosoft.com",
    });

    expect(scope.isDone()).toBe(true);
  });

  test("surfaces the failure when the API rejects the update", async () => {
    nock(HOST)
      .patch(PATH)
      .reply(400, { error: { code: "Request_BadRequest" } });

    await expect(invoke(updateUser, baseParams)).rejects.toThrow();
  });
});
