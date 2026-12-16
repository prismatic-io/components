import { util } from "@prismatic-io/spectral";
import { google } from "googleapis";
import { BEARER_PREFIX } from "../constants";
import type { VerifyPushTokenOptions } from "../types";

export const verifyPushToken = async ({
  headers,
  audience,
  serviceAccountEmail,
}: VerifyPushTokenOptions): Promise<void> => {
  const authorization = util.types.toString(util.types.lowerCaseHeaders(headers).authorization);
  if (!authorization.startsWith(BEARER_PREFIX)) {
    throw new Error("Push token verification failed: the request has no bearer token.");
  }

  const ticket = await new google.auth.OAuth2().verifyIdToken({
    idToken: authorization.slice(BEARER_PREFIX.length),
    audience,
  });

  if (!serviceAccountEmail) {
    return;
  }
  const claims = ticket.getPayload();
  if (claims?.email !== serviceAccountEmail || !claims.email_verified) {
    throw new Error(
      "Push token verification failed: the token was not signed for the expected service account.",
    );
  }
};
