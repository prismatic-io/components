import { invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { getCurrentUserExamplePayload } from "../../examplePayloads";
import {
  GMAIL_HOST,
  googleErrorReply,
  OAUTH_ACCESS_TOKEN,
  oauthConnection,
} from "../../testHelpers";
import { getCurrentUser } from "./getCurrentUser";

const PROFILE_PATH = "/gmail/v1/users/me/profile";

describe("getCurrentUser", () => {
  beforeAll(() => {
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.cleanAll();
  });

  it("returns the profile of the authenticated user", async () => {
    const scope = nock(GMAIL_HOST)
      .get(PROFILE_PATH)
      .matchHeader("authorization", `Bearer ${OAUTH_ACCESS_TOKEN}`)
      .reply(200, getCurrentUserExamplePayload.data);

    const { result } = await invoke(getCurrentUser, { connection: oauthConnection });

    expect(result.data).toEqual(getCurrentUserExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  it("rejects with the status code when the token is not accepted", async () => {
    nock(GMAIL_HOST).get(PROFILE_PATH).reply(401, googleErrorReply(401, "UNAUTHENTICATED"));

    await expect(invoke(getCurrentUser, { connection: oauthConnection })).rejects.toMatchObject({
      code: 401,
    });
  });
});
