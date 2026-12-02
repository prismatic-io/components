import { util } from "@prismatic-io/spectral";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { msIntuneOAuth2 } from "../../connections";
import { updateSoftwareUpdateStatusSummaryExamplePayload } from "../../examplePayloads";
import { updateSoftwareUpdateStatusSummary } from "./updateSoftwareUpdateStatusSummary";

const HOST = "https://graph.microsoft.com";
const PATH = "/v1.0/deviceManagement/softwareUpdateStatusSummary";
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

const summary = updateSoftwareUpdateStatusSummaryExamplePayload.data;

const deviceCounts = {
  compliantDeviceCount: 4,
  nonCompliantDeviceCount: 7,
  remediatedDeviceCount: 5,
  errorDeviceCount: 0,
  unknownDeviceCount: 2,
  conflictDeviceCount: 3,
  notApplicableDeviceCount: 8,
};

const userCounts = {
  compliantUserCount: 2,
  nonCompliantUserCount: 5,
  remediatedUserCount: 3,
  errorUserCount: 14,
  unknownUserCount: 0,
  conflictUserCount: 1,
  notApplicableUserCount: 6,
};

describe("updateSoftwareUpdateStatusSummary", () => {
  afterEach(() => nock.cleanAll());

  test("flattens the count groups into the PATCH body and returns the updated summary", async () => {
    const scope = nock(HOST)
      .patch(PATH, {
        displayName: "Display Name value",
        ...deviceCounts,
        ...userCounts,
      })
      .reply(200, summary);

    const { result } = await invoke(updateSoftwareUpdateStatusSummary, {
      connection,
      displayName: "Display Name value",
      deviceCounts,
      userCounts,
    });

    expect(scope.isDone()).toBe(true);
    expect(result.data).toEqual(summary);
  });

  test("sends an empty display name and zero counts when every input is blank (current behavior)", async () => {
    const scope = nock(HOST)
      .patch(PATH, {
        displayName: "",
        compliantDeviceCount: 0,
        nonCompliantDeviceCount: 0,
        remediatedDeviceCount: 0,
        errorDeviceCount: 0,
        unknownDeviceCount: 0,
        conflictDeviceCount: 0,
        notApplicableDeviceCount: 0,
        compliantUserCount: 0,
        nonCompliantUserCount: 0,
        remediatedUserCount: 0,
        errorUserCount: 0,
        unknownUserCount: 0,
        conflictUserCount: 0,
        notApplicableUserCount: 0,
      })
      .reply(200, summary);

    await invoke(updateSoftwareUpdateStatusSummary, {
      connection,
      displayName: util.types.toString(undefined),
      deviceCounts: {
        compliantDeviceCount: util.types.toNumber(""),
        nonCompliantDeviceCount: util.types.toNumber(""),
        remediatedDeviceCount: util.types.toNumber(""),
        errorDeviceCount: util.types.toNumber(""),
        unknownDeviceCount: util.types.toNumber(""),
        conflictDeviceCount: util.types.toNumber(""),
        notApplicableDeviceCount: util.types.toNumber(""),
      },
      userCounts: {
        compliantUserCount: util.types.toNumber(""),
        nonCompliantUserCount: util.types.toNumber(""),
        remediatedUserCount: util.types.toNumber(""),
        errorUserCount: util.types.toNumber(""),
        unknownUserCount: util.types.toNumber(""),
        conflictUserCount: util.types.toNumber(""),
        notApplicableUserCount: util.types.toNumber(""),
      },
    });

    expect(scope.isDone()).toBe(true);
  });

  test("surfaces the failure when the API rejects the update", async () => {
    nock(HOST)
      .patch(PATH)
      .reply(400, { error: { code: "BadRequest" } });

    await expect(
      invoke(updateSoftwareUpdateStatusSummary, {
        connection,
        displayName: "Display Name value",
        deviceCounts,
        userCounts,
      }),
    ).rejects.toThrow();
  });
});
