import { invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import {
  GMAIL_HOST,
  googleErrorReply,
  OAUTH_ACCESS_TOKEN,
  oauthConnection,
} from "../../testHelpers";
import { deletePushNotification } from "./deletePushNotification";

const STOP_PATH = "/gmail/v1/users/me/stop";

describe("deletePushNotification", () => {
  beforeAll(() => {
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.cleanAll();
  });

  it("stops the mailbox watch", async () => {
    const scope = nock(GMAIL_HOST)
      .post(STOP_PATH)
      .matchHeader("authorization", `Bearer ${OAUTH_ACCESS_TOKEN}`)
      .reply(204);

    const { result } = await invoke(deletePushNotification, {
      connection: oauthConnection,
      userIdInput: "me",
    });

    expect(result.data).toBe("");
    expect(scope.isDone()).toBe(true);
  });

  it("encodes a free-text user ID in the path", async () => {
    const scope = nock(GMAIL_HOST).post("/gmail/v1/users/O%27Brien%20%231%3F/stop").reply(204);

    await invoke(deletePushNotification, {
      connection: oauthConnection,
      userIdInput: "O'Brien #1?",
    });

    expect(scope.isDone()).toBe(true);
  });

  it("rejects with the status code when Gmail refuses the request", async () => {
    nock(GMAIL_HOST).post(STOP_PATH).reply(403, googleErrorReply(403, "PERMISSION_DENIED"));

    await expect(
      invoke(deletePushNotification, { connection: oauthConnection, userIdInput: "me" }),
    ).rejects.toMatchObject({ code: 403 });
  });
});
