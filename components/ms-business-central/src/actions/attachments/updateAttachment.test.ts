import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { createAttachmentExamplePayload } from "../../examplePayloads";
import { updateAttachment } from "./updateAttachment";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const ATTACHMENT_ID = createAttachmentExamplePayload.data.id;
const CONTENT_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/attachments(${ATTACHMENT_ID})/attachmentContent`;
const FILE_CONTENT = "invoice file content";

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const params = {
  connection,
  companyId: COMPANY_ID,
  attachmentId: ATTACHMENT_ID,
  attachmentContent: { data: Buffer.from(FILE_CONTENT), contentType: "application/pdf" },
};

describe("updateAttachment", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("patches the content to the attachment's attachmentContent path with If-Match *", async () => {
    const scope = nock(HOST)
      .patch(CONTENT_PATH, FILE_CONTENT)
      .matchHeader("If-Match", "*")
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(204);

    const { result } = await invoke(updateAttachment, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: { message: "Success" } });
  });

  test("rejects when Business Central answers with an error", async () => {
    nock(HOST)
      .patch(CONTENT_PATH)
      .reply(404, { error: { code: "BadRequest_NotFound" } });

    await expect(invoke(updateAttachment, params)).rejects.toThrow();
  });
});
