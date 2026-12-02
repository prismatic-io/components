import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { msIntuneOAuth2 } from "../../connections";
import { getGroupExamplePayload } from "../../examplePayloads";
import { cleanStringInput } from "../../util";
import { createGroup } from "./createGroup";

const HOST = "https://graph.microsoft.com";
const PATH = "/v1.0/groups";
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

const groupReply = getGroupExamplePayload.data;

const emptyAdditionalFields = {
  description: undefined,
  assignedLabels: undefined,
  visibility: undefined,
};

describe("createGroup", () => {
  afterEach(() => nock.cleanAll());

  test("posts the flattened group body and returns the created group", async () => {
    const scope = nock(HOST)
      .post(PATH, {
        displayName: "HR Taskforce",
        mailEnabled: true,
        mailNickname: "HRTaskforce",
        securityEnabled: false,
        description: "Welcome to the HR Taskforce team.",
      })
      .reply(201, groupReply);

    const { result } = await invoke(createGroup, {
      connection,
      displayName: "HR Taskforce",
      mailNickname: "HRTaskforce",
      securityEnabled: false,
      mailEnabled: true,
      additionalFields: {
        ...emptyAdditionalFields,
        description: "Welcome to the HR Taskforce team.",
      },
      bodyFields: {},
    });

    expect(scope.isDone()).toBe(true);
    expect(result.data).toEqual(groupReply);
  });

  test("posts only the required inputs when Additional Fields and Body Fields are blank", async () => {
    const scope = nock(HOST)
      .post(PATH, {
        displayName: "HR Taskforce",
        mailEnabled: false,
        mailNickname: "HRTaskforce",
        securityEnabled: true,
      })
      .reply(201, groupReply);

    await invoke(createGroup, {
      connection,
      displayName: "HR Taskforce",
      mailNickname: "HRTaskforce",
      securityEnabled: true,
      mailEnabled: false,
      additionalFields: emptyAdditionalFields,
      bodyFields: {},
    });

    expect(scope.isDone()).toBe(true);
  });

  test("posts the description and visibility Additional Fields children when filled", async () => {
    const scope = nock(HOST)
      .post(PATH, {
        description: "Welcome to the HR Taskforce team.",
        displayName: "HR Taskforce",
        mailEnabled: true,
        mailNickname: "HRTaskforce",
        securityEnabled: false,
        visibility: "Private",
      })
      .reply(201, groupReply);

    await invoke(createGroup, {
      connection,
      displayName: "HR Taskforce",
      mailNickname: "HRTaskforce",
      securityEnabled: false,
      mailEnabled: true,
      additionalFields: {
        ...emptyAdditionalFields,
        description: "Welcome to the HR Taskforce team.",
        visibility: "Private",
      },
      bodyFields: {},
    });

    expect(scope.isDone()).toBe(true);
  });

  test("posts Assigned Labels as the raw JSON string rather than an array (current behavior)", async () => {
    const labelsJson = JSON.stringify([
      { displayName: "Confidential", labelId: "label-1" },
    ]);
    const scope = nock(HOST)
      .post(PATH, {
        assignedLabels: labelsJson,
        displayName: "HR Taskforce",
        mailEnabled: true,
        mailNickname: "HRTaskforce",
        securityEnabled: false,
      })
      .reply(201, groupReply);

    await invoke(createGroup, {
      connection,
      displayName: "HR Taskforce",
      mailNickname: "HRTaskforce",
      securityEnabled: false,
      mailEnabled: true,
      additionalFields: {
        ...emptyAdditionalFields,
        assignedLabels: cleanStringInput(labelsJson),
      },
      bodyFields: {},
    });

    expect(scope.isDone()).toBe(true);
  });

  test("merges Body Fields keys into the posted body", async () => {
    const scope = nock(HOST)
      .post(PATH, {
        displayName: "HR Taskforce",
        mailEnabled: true,
        mailNickname: "HRTaskforce",
        securityEnabled: false,
        groupTypes: ["Unified"],
        classification: "Low",
      })
      .reply(201, groupReply);

    await invoke(createGroup, {
      connection,
      displayName: "HR Taskforce",
      mailNickname: "HRTaskforce",
      securityEnabled: false,
      mailEnabled: true,
      additionalFields: emptyAdditionalFields,
      bodyFields: { groupTypes: ["Unified"], classification: "Low" },
    });

    expect(scope.isDone()).toBe(true);
  });

  test("lets a Body Fields key override a named input", async () => {
    const scope = nock(HOST)
      .post(PATH, {
        displayName: "From Body Fields",
        mailEnabled: true,
        mailNickname: "HRTaskforce",
        securityEnabled: false,
      })
      .reply(201, groupReply);

    await invoke(createGroup, {
      connection,
      displayName: "HR Taskforce",
      mailNickname: "HRTaskforce",
      securityEnabled: false,
      mailEnabled: true,
      additionalFields: emptyAdditionalFields,
      bodyFields: { displayName: "From Body Fields" },
    });

    expect(scope.isDone()).toBe(true);
  });

  test("surfaces the failure when the API rejects the request", async () => {
    nock(HOST)
      .post(PATH)
      .reply(400, { error: { code: "Request_BadRequest" } });

    await expect(
      invoke(createGroup, {
        connection,
        displayName: "HR Taskforce",
        mailNickname: "HRTaskforce",
        securityEnabled: false,
        mailEnabled: true,
        additionalFields: emptyAdditionalFields,
        bodyFields: {},
      }),
    ).rejects.toThrow();
  });
});
