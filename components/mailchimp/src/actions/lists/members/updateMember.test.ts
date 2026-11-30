import { invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { updateMemberExamplePayload } from "../../../examplePayloads";
import { API_HOST, apiKeyConnection } from "../../../testHelpers";
import updateMember from "./updateMember";

const LIST_ID = "a1b2c3d4e5";
const SUBSCRIBER_HASH = "62eeb292278cc15f5817cb78f7790b08";

describe("updateMember", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("patches the member at the exact list and subscriber path", async () => {
    const scope = nock(API_HOST)
      .patch(`/3.0/lists/${LIST_ID}/members/${SUBSCRIBER_HASH}`, {
        status: "subscribed",
        vip: false,
      })
      .query({ skip_merge_validation: "false" })
      .reply(200, updateMemberExamplePayload.data);

    const {
      result: { data },
    } = await invoke(updateMember, {
      connection: apiKeyConnection,
      skipMerged: false,
      listId: LIST_ID,
      subscriberHash: SUBSCRIBER_HASH,
      email: "",
      language: "",
      status: "subscribed",
      emailType: "",
      mergeFields: {},
      interests: {},
      vip: false,
      marketingPermissionsArray: undefined,
    });

    expect(scope.isDone()).toBe(true);
    expect(data).toEqual(updateMemberExamplePayload.data);
  });
});
