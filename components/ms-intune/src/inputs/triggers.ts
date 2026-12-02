import { input } from "@prismatic-io/spectral";
import { changeType, connection, expirationDateTime, resource } from "./common";

export const resourceTriggerInputs = {
  connection,
  changeType,
  resource,
  expirationDateTime: input({
    ...expirationDateTime,
    comments:
      "The date and time when the webhook subscription expires in UTC format (ISO 8601). The maximum duration varies by resource type. Set a schedule on the trigger to renew the subscription before it expires. Each scheduled renewal extends the subscription to just under the 29-day maximum for users and groups, regardless of this date. [Learn more](https://learn.microsoft.com/en-us/graph/api/resources/subscription?view=graph-rest-1.0)",
  }),
};
