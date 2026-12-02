import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { msIntuneOAuth2 } from "../../connections";
import { createManagedAppExamplePayload } from "../../examplePayloads";
import { createManagedApp } from "./createManagedApp";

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

const appReply = createManagedAppExamplePayload.data;

const emptyAdditionalFields = {
  publisher: undefined,
  largeIconType: undefined,
  largeIconValue: undefined,
  privacyInformationUrl: undefined,
  informationUrl: undefined,
  owner: undefined,
  developer: undefined,
  notes: undefined,
};

const specificPlatformProperties = {
  autoAcceptEula: true,
  productIds: ["o365BusinessRetail"],
};

describe("createManagedApp", () => {
  afterEach(() => nock.cleanAll());

  test("assembles the largeIcon from its two Additional Fields children and merges the platform properties", async () => {
    const scope = nock(HOST)
      .post(PATH, {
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
        autoAcceptEula: true,
        productIds: ["o365BusinessRetail"],
      })
      .reply(201, appReply);

    const { result } = await invoke(createManagedApp, {
      connection,
      odataTypeApp: "#microsoft.graph.officeSuiteApp",
      displayName: "Office Suite App",
      description: "This is an Office Suite app.",
      isFeatured: true,
      specificPlatformProperties,
      additionalFields: {
        ...emptyAdditionalFields,
        publisher: "Microsoft",
        largeIconType: "image/png",
        largeIconValue: "dmFsdWU=",
      },
    });

    expect(scope.isDone()).toBe(true);
    expect(result.data).toEqual(appReply);
  });

  test("posts no Additional Fields keys when they are all blank", async () => {
    const scope = nock(HOST)
      .post(PATH, {
        "@odata.type": "#microsoft.graph.officeSuiteApp",
        displayName: "Office Suite App",
        description: "This is an Office Suite app.",
        isFeatured: false,
        autoAcceptEula: true,
        productIds: ["o365BusinessRetail"],
      })
      .reply(201, appReply);

    await invoke(createManagedApp, {
      connection,
      odataTypeApp: "#microsoft.graph.officeSuiteApp",
      displayName: "Office Suite App",
      description: "This is an Office Suite app.",
      isFeatured: false,
      specificPlatformProperties,
      additionalFields: emptyAdditionalFields,
    });

    expect(scope.isDone()).toBe(true);
  });

  test("posts every Additional Fields child when all are filled", async () => {
    const scope = nock(HOST)
      .post(PATH, {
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
        privacyInformationUrl: "https://example.com/privacy",
        informationUrl: "https://example.com/info",
        owner: "John Doe",
        developer: "Microsoft",
        notes: "This app is used by the sales team.",
        autoAcceptEula: true,
        productIds: ["o365BusinessRetail"],
      })
      .reply(201, appReply);

    await invoke(createManagedApp, {
      connection,
      odataTypeApp: "#microsoft.graph.officeSuiteApp",
      displayName: "Office Suite App",
      description: "This is an Office Suite app.",
      isFeatured: true,
      specificPlatformProperties,
      additionalFields: {
        publisher: "Microsoft",
        largeIconType: "image/png",
        largeIconValue: "dmFsdWU=",
        privacyInformationUrl: "https://example.com/privacy",
        informationUrl: "https://example.com/info",
        owner: "John Doe",
        developer: "Microsoft",
        notes: "This app is used by the sales team.",
      },
    });

    expect(scope.isDone()).toBe(true);
  });

  test("drops the large icon when only the icon image type is supplied (current behavior)", async () => {
    const scope = nock(HOST)
      .post(PATH, {
        "@odata.type": "#microsoft.graph.officeSuiteApp",
        displayName: "Office Suite App",
        description: "This is an Office Suite app.",
        isFeatured: false,
        autoAcceptEula: true,
        productIds: ["o365BusinessRetail"],
      })
      .reply(201, appReply);

    await invoke(createManagedApp, {
      connection,
      odataTypeApp: "#microsoft.graph.officeSuiteApp",
      displayName: "Office Suite App",
      description: "This is an Office Suite app.",
      isFeatured: false,
      specificPlatformProperties,
      additionalFields: {
        ...emptyAdditionalFields,
        largeIconType: "image/png",
      },
    });

    expect(scope.isDone()).toBe(true);
  });

  test("lets a Specific Platform Properties key override a named input", async () => {
    const scope = nock(HOST)
      .post(PATH, {
        "@odata.type": "#microsoft.graph.officeSuiteApp",
        displayName: "From Platform Properties",
        description: "This is an Office Suite app.",
        isFeatured: false,
      })
      .reply(201, appReply);

    await invoke(createManagedApp, {
      connection,
      odataTypeApp: "#microsoft.graph.officeSuiteApp",
      displayName: "Office Suite App",
      description: "This is an Office Suite app.",
      isFeatured: false,
      specificPlatformProperties: { displayName: "From Platform Properties" },
      additionalFields: emptyAdditionalFields,
    });

    expect(scope.isDone()).toBe(true);
  });

  test("surfaces the failure when the API rejects the request", async () => {
    nock(HOST)
      .post(PATH)
      .reply(400, { error: { code: "BadRequest" } });

    await expect(
      invoke(createManagedApp, {
        connection,
        odataTypeApp: "#microsoft.graph.officeSuiteApp",
        displayName: "Office Suite App",
        description: "This is an Office Suite app.",
        isFeatured: true,
        specificPlatformProperties,
        additionalFields: emptyAdditionalFields,
      }),
    ).rejects.toThrow();
  });
});
