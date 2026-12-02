import {
  createConnection,
  invokeDataSource,
} from "@prismatic-io/spectral/testing";
import nock from "nock";
import { msIntuneOAuth2 } from "../connections";
import { MANAGED_APPS_FILTER } from "../constants";
import { listMobileAppsExamplePayload } from "../examplePayloads";
import { selectManagedApp } from "./selectManagedApp";

const HOST = "https://graph.microsoft.com";
const PATH = "/beta/deviceAppManagement/mobileApps";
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

describe("selectManagedApp", () => {
  afterEach(() => nock.cleanAll());

  test("sends the managed app filter to the beta endpoint and maps apps to a bare array of label/key elements (current behavior)", async () => {
    const scope = nock(HOST)
      .get(PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .query({ $filter: MANAGED_APPS_FILTER })
      .reply(200, listReply);

    const result = await invokeDataSource(selectManagedApp, { connection });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([
      {
        label: "Microsoft 365 Apps for enterprise",
        key: "0177548a-548a-0177-8a54-77018a547701",
      },
    ]);
  });

  test("returns an empty array when the API returns no apps (current behavior)", async () => {
    nock(HOST)
      .get(PATH)
      .query({ $filter: MANAGED_APPS_FILTER })
      .reply(200, { value: [] });

    expect(await invokeDataSource(selectManagedApp, { connection })).toEqual(
      [],
    );
  });

  test("surfaces the failure when the API rejects the request", async () => {
    nock(HOST)
      .get(PATH)
      .query({ $filter: MANAGED_APPS_FILTER })
      .reply(403, { error: { code: "Authorization_RequestDenied" } });

    await expect(
      invokeDataSource(selectManagedApp, { connection }),
    ).rejects.toThrow();
  });
});
