import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { createAttachmentExamplePayload } from "../../examplePayloads";
import { createAttachment } from "./createAttachment";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const ATTACHMENTS_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/attachments`;
const PARENT_TYPE = "Sales Invoice";

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = createAttachmentExamplePayload.data;

describe("createAttachment request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("posts fileName, parentId and parentType and returns the created attachment", async () => {
    const scope = nock(HOST)
      .post(ATTACHMENTS_PATH, {
        fileName: fixture.fileName,
        parentId: fixture.parentId,
        parentType: PARENT_TYPE,
      })
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(201, fixture);

    const { result } = await invoke(createAttachment, {
      connection,
      companyId: COMPANY_ID,
      parentId: fixture.parentId,
      fileName: fixture.fileName,
      parentType: PARENT_TYPE,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 400", async () => {
    const scope = nock(HOST)
      .post(ATTACHMENTS_PATH)
      .reply(400, { error: { code: "BadRequest", message: "Invalid parent" } });

    await expect(
      invoke(createAttachment, {
        connection,
        companyId: COMPANY_ID,
        parentId: fixture.parentId,
        fileName: fixture.fileName,
        parentType: PARENT_TYPE,
      }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
