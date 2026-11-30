import type { Connection } from "@prismatic-io/spectral";
import { util } from "@prismatic-io/spectral";
import { createMsWebhookPerformFN, type SubscriptionBody } from "ms-utils";
import { createClient } from "../client";
import { RENEWAL_EXPIRATION_MINUTES, WEBHOOK_RESOURCE_CONFIG } from "../constants";
import type { WebhookResourceType } from "../types";
import { computeEndpointBasedOnConnection } from "./connection";

export const createWebhookPerformFN = (
  resourceType?: WebhookResourceType,
): ReturnType<typeof createMsWebhookPerformFN> => {
  const resourceConfig = resourceType ? WEBHOOK_RESOURCE_CONFIG[resourceType] : undefined;

  const perform = createMsWebhookPerformFN({
    createClient,
    renewalExpirationMinutes: RENEWAL_EXPIRATION_MINUTES,
    fetchResourceData: resourceConfig
      ? async (client, notification, _context, params) => {
          if (params.skipMessageFetch) {
            return undefined;
          }
          const resourceId = util.types.toString(notification?.resourceData?.id);
          if (!resourceId) {
            return undefined;
          }
          const endpoint = `${resourceConfig.endpoint}/${resourceId}`;
          const { data } = await client.get(
            computeEndpointBasedOnConnection(params.connection as Connection, endpoint),
          );
          return { key: resourceConfig.dataKey, data };
        }
      : undefined,
  });

  return async (context, payload, params) => {
    discardNotificationSecretMismatches(context, payload, params);
    return perform(context, payload, params);
  };
};

const discardNotificationSecretMismatches = (
  ...[context, payload, params]: Parameters<ReturnType<typeof createMsWebhookPerformFN>>
): void => {
  const expected = util.types.toString(params?.notificationSecret);
  const body = payload.body?.data as SubscriptionBody | undefined;
  if (expected === "" || !body || !Array.isArray(body.value)) {
    return;
  }
  const matching = body.value.filter(
    ({ clientState }) => util.types.toString(clientState) === expected,
  );
  if (matching.length === body.value.length) {
    return;
  }
  context.logger.warn(
    `Notification Secret mismatch: discarded ${body.value.length - matching.length} webhook notification(s).`,
  );
  body.value = matching;
};
