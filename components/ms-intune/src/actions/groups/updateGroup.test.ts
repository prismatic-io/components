import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { msIntuneOAuth2 } from "../../connections";
import { NO_RESPONSE_SUCCESSFUL_PAYLOAD } from "../../constants";
import { updateGroupExamplePayload } from "../../examplePayloads";
import { cleanStringInput } from "../../util";
import { updateGroup } from "./updateGroup";

const HOST = "https://graph.microsoft.com";
const GROUP_ID = "02bd9fd6-8f93-4758-87c3-1fb73740a315";
const PATH = `/v1.0/groups/${GROUP_ID}`;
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

const emptyAdditionalFields = {
  description: undefined,
  assignedLabels: undefined,
  visibility: undefined,
};

describe("updateGroup", () => {
  afterEach(() => nock.cleanAll());

  test("patches the group and returns the fixed success payload rather than the API body", async () => {
    const scope = nock(HOST)
      .patch(PATH, {
        displayName: "HR Taskforce Renamed",
        mailNickname: "HRTaskforce",
        securityEnabled: true,
        visibility: "Private",
      })
      .reply(204);

    const { result } = await invoke(updateGroup, {
      connection,
      groupId: GROUP_ID,
      displayName: "HR Taskforce Renamed",
      mailNickname: "HRTaskforce",
      securityEnabled: true,
      additionalFields: { ...emptyAdditionalFields, visibility: "Private" },
      bodyFields: {},
    });

    expect(scope.isDone()).toBe(true);
    expect(result.data).toEqual(NO_RESPONSE_SUCCESSFUL_PAYLOAD);
    expect(result.data).toEqual(updateGroupExamplePayload.data);
  });

  test("patches an empty body when every optional input is blank", async () => {
    const scope = nock(HOST).patch(PATH, {}).reply(204);

    await invoke(updateGroup, {
      connection,
      groupId: GROUP_ID,
      displayName: undefined,
      mailNickname: undefined,
      securityEnabled: undefined,
      additionalFields: emptyAdditionalFields,
      bodyFields: {},
    });

    expect(scope.isDone()).toBe(true);
  });

  test("patches every named input and the description and visibility children when filled", async () => {
    const scope = nock(HOST)
      .patch(PATH, {
        description: "Welcome to the HR Taskforce team.",
        displayName: "HR Taskforce Renamed",
        mailNickname: "HRTaskforce",
        securityEnabled: false,
        visibility: "Public",
      })
      .reply(204);

    await invoke(updateGroup, {
      connection,
      groupId: GROUP_ID,
      displayName: "HR Taskforce Renamed",
      mailNickname: "HRTaskforce",
      securityEnabled: false,
      additionalFields: {
        ...emptyAdditionalFields,
        description: "Welcome to the HR Taskforce team.",
        visibility: "Public",
      },
      bodyFields: {},
    });

    expect(scope.isDone()).toBe(true);
  });

  test("patches Assigned Labels as the raw JSON string rather than an array (current behavior)", async () => {
    const labelsJson = JSON.stringify([
      { displayName: "Confidential", labelId: "label-1" },
    ]);
    const scope = nock(HOST)
      .patch(PATH, { assignedLabels: labelsJson })
      .reply(204);

    await invoke(updateGroup, {
      connection,
      groupId: GROUP_ID,
      displayName: undefined,
      mailNickname: undefined,
      securityEnabled: undefined,
      additionalFields: {
        ...emptyAdditionalFields,
        assignedLabels: cleanStringInput(labelsJson),
      },
      bodyFields: {},
    });

    expect(scope.isDone()).toBe(true);
  });

  test("merges Body Fields keys into the patch body", async () => {
    const scope = nock(HOST)
      .patch(PATH, {
        displayName: "HR Taskforce Renamed",
        classification: "Low",
      })
      .reply(204);

    await invoke(updateGroup, {
      connection,
      groupId: GROUP_ID,
      displayName: "HR Taskforce Renamed",
      mailNickname: undefined,
      securityEnabled: undefined,
      additionalFields: emptyAdditionalFields,
      bodyFields: { classification: "Low" },
    });

    expect(scope.isDone()).toBe(true);
  });

  test("lets a Body Fields key override a named input", async () => {
    const scope = nock(HOST)
      .patch(PATH, { displayName: "From Body Fields" })
      .reply(204);

    await invoke(updateGroup, {
      connection,
      groupId: GROUP_ID,
      displayName: "HR Taskforce Renamed",
      mailNickname: undefined,
      securityEnabled: undefined,
      additionalFields: emptyAdditionalFields,
      bodyFields: { displayName: "From Body Fields" },
    });

    expect(scope.isDone()).toBe(true);
  });

  test("interpolates the group ID into the path without encoding it (current behavior)", async () => {
    const scope = nock(HOST).patch("/v1.0/groups/O'Brien%20", {}).reply(204);

    await invoke(updateGroup, {
      connection,
      groupId: "O'Brien #1?",
      displayName: undefined,
      mailNickname: undefined,
      securityEnabled: undefined,
      additionalFields: emptyAdditionalFields,
      bodyFields: {},
    });

    expect(scope.isDone()).toBe(true);
  });

  test("surfaces the failure when the group cannot be updated", async () => {
    nock(HOST)
      .patch(PATH)
      .reply(404, { error: { code: "Request_ResourceNotFound" } });

    await expect(
      invoke(updateGroup, {
        connection,
        groupId: GROUP_ID,
        displayName: "HR Taskforce Renamed",
        mailNickname: "HRTaskforce",
        securityEnabled: true,
        additionalFields: emptyAdditionalFields,
        bodyFields: {},
      }),
    ).rejects.toThrow();
  });
});
