import { invokeTrigger } from "@prismatic-io/spectral/dist/testing";
import { Auth, google } from "googleapis";
import { afterEach, describe, expect, test, vi } from "vitest";
import { myTriggerExamplePayload } from "../examplePayloads";
import { myTrigger } from "./myTrigger";

const TOKEN = "signed.jwt.token";
const AUDIENCE = "https://example.com/push-endpoint";
const SERVICE_ACCOUNT = "push-auth@my-project.iam.gserviceaccount.com";

const { payload } = myTriggerExamplePayload;
const signedPayload = {
  ...payload,
  headers: { ...payload.headers, Authorization: `Bearer ${TOKEN}` },
};
const blankInputs = { pushAudience: undefined, pushServiceAccountEmail: undefined };
const response = { statusCode: 200, contentType: "application/json" };

const ticketFor = (email: string, emailVerified: boolean) =>
  new Auth.LoginTicket("env", {
    iss: "https://accounts.google.com",
    sub: "1234567890",
    aud: AUDIENCE,
    iat: 0,
    exp: 0,
    email,
    email_verified: emailVerified,
  });

const spyVerify = () => vi.spyOn(google.auth.OAuth2.prototype, "verifyIdToken");

describe("myTrigger", () => {
  afterEach(() => vi.restoreAllMocks());

  test("passes the payload through without verification when both inputs are blank", async () => {
    const spy = spyVerify();

    const { result } = await invokeTrigger(myTrigger, {}, payload, blankInputs);

    expect(result).toEqual({ payload, response });
    expect(spy).not.toHaveBeenCalled();
  });

  test("verifies the token against the audience and passes the payload through", async () => {
    const spy = spyVerify().mockImplementation(async () => ticketFor(SERVICE_ACCOUNT, true));

    const { result } = await invokeTrigger(myTrigger, {}, signedPayload, {
      ...blankInputs,
      pushAudience: AUDIENCE,
    });

    expect(spy).toHaveBeenCalledWith({ idToken: TOKEN, audience: AUDIENCE });
    expect(result).toEqual({ payload: signedPayload, response });
  });

  test("rejects a push request with no Authorization header", async () => {
    await expect(
      invokeTrigger(myTrigger, {}, payload, { ...blankInputs, pushAudience: AUDIENCE }),
    ).rejects.toThrow("the request has no bearer token");
  });

  test("rejects when Google's verification rejects", async () => {
    spyVerify().mockRejectedValue(new Error("Invalid token signature"));

    await expect(
      invokeTrigger(myTrigger, {}, signedPayload, { ...blankInputs, pushAudience: AUDIENCE }),
    ).rejects.toThrow("Invalid token signature");
  });

  test("rejects a token signed for a different service account", async () => {
    spyVerify().mockImplementation(async () =>
      ticketFor("other@my-project.iam.gserviceaccount.com", true),
    );

    await expect(
      invokeTrigger(myTrigger, {}, signedPayload, {
        ...blankInputs,
        pushServiceAccountEmail: SERVICE_ACCOUNT,
      }),
    ).rejects.toThrow("not signed for the expected service account");
  });

  test("rejects a matching service account whose email is not verified", async () => {
    spyVerify().mockImplementation(async () => ticketFor(SERVICE_ACCOUNT, false));

    await expect(
      invokeTrigger(myTrigger, {}, signedPayload, {
        ...blankInputs,
        pushServiceAccountEmail: SERVICE_ACCOUNT,
      }),
    ).rejects.toThrow("not signed for the expected service account");
  });

  test("passes a matching, verified service account", async () => {
    spyVerify().mockImplementation(async () => ticketFor(SERVICE_ACCOUNT, true));

    const { result } = await invokeTrigger(myTrigger, {}, signedPayload, {
      pushAudience: AUDIENCE,
      pushServiceAccountEmail: SERVICE_ACCOUNT,
    });

    expect(result).toEqual({ payload: signedPayload, response });
  });

  test("skips verification on a simulated test execution", async () => {
    const spy = spyVerify();

    const { result } = await invokeTrigger(myTrigger, { isSimulatedTestExecution: true }, payload, {
      pushAudience: AUDIENCE,
      pushServiceAccountEmail: SERVICE_ACCOUNT,
    });

    expect(spy).not.toHaveBeenCalled();
    expect(result).toEqual({ payload, response });
  });
});
