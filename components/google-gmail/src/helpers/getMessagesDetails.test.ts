import { loggerMock } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { createClient } from "../client";
import { sendMessageExamplePayload } from "../examplePayloads";
import {
  GMAIL_HOST,
  googleErrorReply,
  INBOUND_MESSAGE_EML,
  MAILPARSER_3_5_0_INBOUND_MESSAGE,
  oauthConnection,
  toBase64Url,
} from "../testHelpers";
import { getMessagesDetails } from "./getMessagesDetails";

const MESSAGES = [{ id: "18c2f4b3e8a9d7f6" }, { id: "18c2f4b3e8a9d7f7" }];

const mockMessage = (id: string) =>
  nock(GMAIL_HOST).get(`/gmail/v1/users/me/messages/${id}`).query({ format: "raw" });

describe("getMessagesDetails", () => {
  beforeAll(() => {
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.cleanAll();
  });

  it("parses each message and returns null for a message Gmail no longer has", async () => {
    mockMessage(MESSAGES[0].id).reply(200, {
      ...sendMessageExamplePayload.data,
      raw: toBase64Url(INBOUND_MESSAGE_EML),
    });
    mockMessage(MESSAGES[1].id).reply(404, googleErrorReply(404, "NOT_FOUND"));
    const logger = loggerMock();

    const client = await createClient(oauthConnection);
    const details = await getMessagesDetails(client, MESSAGES, "me", true, logger);

    expect(details).toEqual([MAILPARSER_3_5_0_INBOUND_MESSAGE, null]);
    expect(logger.warn).toHaveBeenCalledWith(
      `Not able to retrieve details for message ${MESSAGES[1].id} which was deleted. Skipping.`,
    );
  });

  it("rejects with the status code on any other Gmail error", async () => {
    mockMessage(MESSAGES[0].id).reply(403, googleErrorReply(403, "PERMISSION_DENIED"));

    const client = await createClient(oauthConnection);

    await expect(
      getMessagesDetails(client, [MESSAGES[0]], "me", false, loggerMock()),
    ).rejects.toMatchObject({ code: 403 });
  });
});
