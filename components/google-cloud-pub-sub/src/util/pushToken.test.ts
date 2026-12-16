import { Auth, google } from "googleapis";
import { afterEach, describe, expect, test, vi } from "vitest";
import { verifyPushToken } from "./pushToken";

const TOKEN = "signed.jwt.token";
const AUDIENCE = "https://example.com/push-endpoint";
const SERVICE_ACCOUNT = "push-auth@my-project.iam.gserviceaccount.com";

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

describe("verifyPushToken", () => {
  afterEach(() => vi.restoreAllMocks());

  test("verifies the bearer token against the audience", async () => {
    const spy = spyVerify().mockImplementation(async () => ticketFor(SERVICE_ACCOUNT, true));

    await expect(
      verifyPushToken({
        headers: { authorization: `Bearer ${TOKEN}` },
        audience: AUDIENCE,
        serviceAccountEmail: undefined,
      }),
    ).resolves.toBeUndefined();

    expect(spy).toHaveBeenCalledWith({ idToken: TOKEN, audience: AUDIENCE });
  });

  test("reads a mixed-case Authorization header", async () => {
    const spy = spyVerify().mockImplementation(async () => ticketFor(SERVICE_ACCOUNT, true));

    await verifyPushToken({
      headers: { Authorization: `Bearer ${TOKEN}` },
      audience: AUDIENCE,
      serviceAccountEmail: undefined,
    });

    expect(spy).toHaveBeenCalledWith({ idToken: TOKEN, audience: AUDIENCE });
  });

  test("passes an undefined audience when the audience is blank", async () => {
    const spy = spyVerify().mockImplementation(async () => ticketFor(SERVICE_ACCOUNT, true));

    await verifyPushToken({
      headers: { authorization: `Bearer ${TOKEN}` },
      audience: undefined,
      serviceAccountEmail: SERVICE_ACCOUNT,
    });

    expect(spy).toHaveBeenCalledWith({ idToken: TOKEN, audience: undefined });
  });

  test("rejects when the Authorization header is missing", async () => {
    const spy = spyVerify();

    await expect(
      verifyPushToken({ headers: {}, audience: AUDIENCE, serviceAccountEmail: undefined }),
    ).rejects.toThrow("the request has no bearer token");
    expect(spy).not.toHaveBeenCalled();
  });

  test("rejects when the header is not a bearer token", async () => {
    await expect(
      verifyPushToken({
        headers: { authorization: `Basic ${TOKEN}` },
        audience: AUDIENCE,
        serviceAccountEmail: undefined,
      }),
    ).rejects.toThrow("the request has no bearer token");
  });

  test("rejects when Google's verification rejects", async () => {
    spyVerify().mockRejectedValue(
      new Error("Wrong recipient, payload audience != requiredAudience"),
    );

    await expect(
      verifyPushToken({
        headers: { authorization: `Bearer ${TOKEN}` },
        audience: AUDIENCE,
        serviceAccountEmail: undefined,
      }),
    ).rejects.toThrow("Wrong recipient");
  });

  test("rejects when the token was signed for a different service account", async () => {
    spyVerify().mockImplementation(async () =>
      ticketFor("other@my-project.iam.gserviceaccount.com", true),
    );

    await expect(
      verifyPushToken({
        headers: { authorization: `Bearer ${TOKEN}` },
        audience: AUDIENCE,
        serviceAccountEmail: SERVICE_ACCOUNT,
      }),
    ).rejects.toThrow("not signed for the expected service account");
  });

  test("rejects when the matching email is not verified", async () => {
    spyVerify().mockImplementation(async () => ticketFor(SERVICE_ACCOUNT, false));

    await expect(
      verifyPushToken({
        headers: { authorization: `Bearer ${TOKEN}` },
        audience: AUDIENCE,
        serviceAccountEmail: SERVICE_ACCOUNT,
      }),
    ).rejects.toThrow("not signed for the expected service account");
  });

  test("passes when the matching email is verified", async () => {
    spyVerify().mockImplementation(async () => ticketFor(SERVICE_ACCOUNT, true));

    await expect(
      verifyPushToken({
        headers: { authorization: `Bearer ${TOKEN}` },
        audience: AUDIENCE,
        serviceAccountEmail: SERVICE_ACCOUNT,
      }),
    ).resolves.toBeUndefined();
  });
});
