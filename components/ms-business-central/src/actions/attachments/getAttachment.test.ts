import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { getAttachmentExamplePayload } from "../../examplePayloads";
import { getAttachment } from "./getAttachment";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const ATTACHMENTS_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/attachments`;
const PARENT_ID = getAttachmentExamplePayload.data.value[0].parentId;
const PARENT_TYPE = "Sales Invoice";

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = getAttachmentExamplePayload.data;

describe("getAttachment request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("lists attachments filtered by parentId and parentType (current behavior)", async () => {
    const scope = nock(HOST)
      .get(ATTACHMENTS_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .query({ $filter: `parentId eq ${PARENT_ID} and parentType eq '${PARENT_TYPE}'` })
      .reply(200, fixture);

    const { result } = await invoke(getAttachment, {
      connection,
      companyId: COMPANY_ID,
      parentId: PARENT_ID,
      parentType: PARENT_TYPE,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 400", async () => {
    const scope = nock(HOST)
      .get(ATTACHMENTS_PATH)
      .query(true)
      .reply(400, { error: { code: "BadRequest", message: "Invalid filter" } });

    await expect(
      invoke(getAttachment, {
        connection,
        companyId: COMPANY_ID,
        parentId: PARENT_ID,
        parentType: PARENT_TYPE,
      }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
