import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { msIntuneOAuth2 } from "../../connections";
import { updateManagedAppExamplePayload } from "../../examplePayloads";
import { updateManagedApp } from "./updateManagedApp";

const HOST = "https://graph.microsoft.com";
const MOBILE_APP_ID = "9b263b46-3b46-9b26-463b-269b463b269b";
const PATH = `/beta/deviceAppManagement/mobileApps/${MOBILE_APP_ID}`;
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

const appReply = updateManagedAppExamplePayload.data;

const emptyAdditionalFields = {
  publisher: undefined,
  largeIconType: undefined,
  largeIconValue: undefined,
  privacyInformationUrl: undefined,
  informationUrl: undefined,
  owner: undefined,
  developer: undefined,
  notes: undefined,
  specificPlatformProperties: undefined,
};

describe("updateManagedApp", () => {
  afterEach(() => nock.cleanAll());

  test("patches only the supplied fields and merges the nested platform properties", async () => {
    const scope = nock(HOST)
      .patch(PATH, {
        "@odata.type": "#microsoft.graph.officeSuiteApp",
        displayName: "Office Suite App",
        description: "This is an Office Suite app.",
        isFeatured: false,
        notes: "An example note.",
        roleScopeTagIds: ["0"],
      })
      .reply(200, appReply);

    const { result } = await invoke(updateManagedApp, {
      connection,
      mobileAppId: MOBILE_APP_ID,
      odataTypeApp: "#microsoft.graph.officeSuiteApp",
      isFeatured: false,
      displayName: "Office Suite App",
      description: "This is an Office Suite app.",
      additionalFields: {
        ...emptyAdditionalFields,
        notes: "An example note.",
        largeIconType: undefined,
        specificPlatformProperties: { roleScopeTagIds: ["0"] },
      },
    });

    expect(scope.isDone()).toBe(true);
    expect(result.data).toEqual(appReply);
  });

  test("patches only the OData type and Is Featured when every optional input is blank (current behavior)", async () => {
    const scope = nock(HOST)
      .patch(PATH, {
        "@odata.type": "#microsoft.graph.officeSuiteApp",
        isFeatured: false,
      })
      .reply(200, appReply);

    await invoke(updateManagedApp, {
      connection,
      mobileAppId: MOBILE_APP_ID,
      odataTypeApp: "#microsoft.graph.officeSuiteApp",
      isFeatured: false,
      displayName: undefined,
      description: undefined,
      additionalFields: emptyAdditionalFields,
    });

    expect(scope.isDone()).toBe(true);
  });

  test("patches every Additional Fields child and assembles the large icon when all are filled", async () => {
    const scope = nock(HOST)
      .patch(PATH, {
        "@odata.type": "#microsoft.graph.officeSuiteApp",
        displayName: "Office Suite App",
        description: "This is an Office Suite app.",
        publisher: "Microsoft",
        largeIcon: {
          "@odata.type": "microsoft.graph.mimeContent",
          type: "image/png",
          value: "dmFsdWU=",
        },
        isFeatured: true,
        privacyInformationUrl: "https://example.com/privacyInformationUrl/",
        informationUrl: "https://example.com/informationUrl/",
        owner: "John Doe",
        developer: "Microsoft",
        notes: "An example note.",
        roleScopeTagIds: ["0"],
      })
      .reply(200, appReply);

    await invoke(updateManagedApp, {
      connection,
      mobileAppId: MOBILE_APP_ID,
      odataTypeApp: "#microsoft.graph.officeSuiteApp",
      isFeatured: true,
      displayName: "Office Suite App",
      description: "This is an Office Suite app.",
      additionalFields: {
        publisher: "Microsoft",
        largeIconType: "image/png",
        largeIconValue: "dmFsdWU=",
        privacyInformationUrl: "https://example.com/privacyInformationUrl/",
        informationUrl: "https://example.com/informationUrl/",
        owner: "John Doe",
        developer: "Microsoft",
        notes: "An example note.",
        specificPlatformProperties: { roleScopeTagIds: ["0"] },
      },
    });

    expect(scope.isDone()).toBe(true);
  });

  test("lets a Specific Platform Properties key override a named input", async () => {
    const scope = nock(HOST)
      .patch(PATH, {
        "@odata.type": "#microsoft.graph.officeSuiteApp",
        displayName: "From Platform Properties",
        isFeatured: false,
      })
      .reply(200, appReply);

    await invoke(updateManagedApp, {
      connection,
      mobileAppId: MOBILE_APP_ID,
      odataTypeApp: "#microsoft.graph.officeSuiteApp",
      isFeatured: false,
      displayName: "Office Suite App",
      description: undefined,
      additionalFields: {
        ...emptyAdditionalFields,
        specificPlatformProperties: { displayName: "From Platform Properties" },
      },
    });

    expect(scope.isDone()).toBe(true);
  });

  test("interpolates the mobile app ID into the path without encoding it (current behavior)", async () => {
    const scope = nock(HOST)
      .patch("/beta/deviceAppManagement/mobileApps/O'Brien%20", {
        "@odata.type": "#microsoft.graph.officeSuiteApp",
        isFeatured: false,
      })
      .reply(200, appReply);

    await invoke(updateManagedApp, {
      connection,
      mobileAppId: "O'Brien #1?",
      odataTypeApp: "#microsoft.graph.officeSuiteApp",
      isFeatured: false,
      displayName: undefined,
      description: undefined,
      additionalFields: emptyAdditionalFields,
    });

    expect(scope.isDone()).toBe(true);
  });

  test("surfaces the failure when the managed app does not exist", async () => {
    nock(HOST)
      .patch(PATH)
      .reply(404, { error: { code: "ResourceNotFound" } });

    await expect(
      invoke(updateManagedApp, {
        connection,
        mobileAppId: MOBILE_APP_ID,
        odataTypeApp: "#microsoft.graph.officeSuiteApp",
        isFeatured: false,
        displayName: "Office Suite App",
        description: "This is an Office Suite app.",
        additionalFields: emptyAdditionalFields,
      }),
    ).rejects.toThrow();
  });
});
