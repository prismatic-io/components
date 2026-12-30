import crypto from "node:crypto";
import { util } from "@prismatic-io/spectral";
import { gmail_v1 } from "@googleapis/gmail";

import type { PubSubResourceNames } from "../types";

import Gmail = gmail_v1.Gmail;

export function getBase64FromUrl(url: string): string {
  const lastPathSegmentMatch = url.match(/\/([^/]+)$/);
  return lastPathSegmentMatch ? lastPathSegmentMatch[1] : "";
}

export const buildPubSubResourceNames = (
  projectId: string,
  topicId: string,
  subscriptionId: string,
  encodedId: string,
): PubSubResourceNames => ({
  topicName: `projects/${projectId}/topics/${generatePrefixedHash(topicId, encodedId)}`,
  subscriptionName: `projects/${projectId}/subscriptions/${generatePrefixedHash(subscriptionId, encodedId)}`,
});

export const createWatchFn = async (
  client: Gmail,
  userId: string,
  topicName: string,
  labelIds: string[] = [],
): Promise<gmail_v1.Schema$WatchResponse> => {
  const requestBody: gmail_v1.Schema$WatchRequest = {
    topicName,
  };

  if (labelIds.length > 0) {
    requestBody.labelIds = labelIds;
  }

  const { data } = await client.users.watch({
    userId,
    requestBody,
  });

  if (!data.historyId || !data.expiration) {
    throw new Error("Gmail watch response missing historyId or expiration");
  }

  return data;
};

export const parseWatchExpiration = (expiration: string): Date => {
  return new Date(util.types.toNumber(expiration));
};

export const generatePrefixedHash = (
  prefix: string,
  primaryValue: string,
  secondaryValue?: string,
): string => {
  const base = secondaryValue ? `${primaryValue}${secondaryValue}` : primaryValue;
  const hash = crypto.createHash("md5").update(base).digest("hex").substring(0, 20);
  return `${prefix}_${hash}`;
};
