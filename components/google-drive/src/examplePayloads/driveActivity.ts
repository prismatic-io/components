import type { ActivityResult } from "../triggers/driveActivityPollingTrigger";
import { pushNotificationWebhookExamplePayload } from "./webhooks";

export const queryDriveActivityExamplePayload = {
  data: {
    activities: [
      {
        primaryActionDetail: {
          create: {
            upload: {},
          },
        },
        actors: [
          {
            user: {
              knownUser: {
                personName: "people/114118080512406438242",
                isCurrentUser: true,
              },
            },
          },
        ],
        actions: [
          {
            detail: {
              create: {
                upload: {},
              },
            },
          },
        ],
        targets: [
          {
            driveItem: {
              name: "items/1fs5xXnjTgQP6-p9LMXYX3_i9hjXl2Ump",
              title: "untitled text 3.csv",
              file: {},
              mimeType: "text/csv",
              owner: {
                user: {
                  knownUser: {
                    personName: "people/114118080512406438242",
                    isCurrentUser: true,
                  },
                },
              },
              driveFile: {},
            },
          },
        ],
        timestamp: "2025-03-11T15:58:37.276Z",
      },
    ],
    nextPageToken:
      "CoUBADFn3tFqHUj7yCuV1klvj0yytkQy7+pfLdrj1eepGfjkD3FB5tGKr3KfLViTU1NXF2EPzJADxALt8O7M1rC98LjHnv9YG6Sl5sxU8F7UOYI1nzzpXhFNaxmAnNmlzBbdRHKt33n2KeX/wKd8uvLETNydZ/9SEYYRlB2aIqzTf41Cp2CUvxIMEgppdGVtcy9yb290GoUBADFn3tFN3fZknT3aMUZoAhEoqOy0S2eimkjEsCV1+t01uERxyQKMsgS5Zn9cSJOzDIj2BR7jkbfIQeDbBLgMhjrtaVaAMppVhBOdQKtn9+u5CKE1JNIuVXREsrEago3Bbd77pDvQJNYTIeW0P+NYbPPP7oRCWTbBZ9soopmJnkyjUX/m5A==",
  },
};

export const driveActivityPollingTriggerExamplePayload: ActivityResult = {
  payload: {
    ...pushNotificationWebhookExamplePayload.payload,
    headers: {},
    paginationState: undefined,
    rawBody: {
      data: null,
    },
    body: {
      data: [...queryDriveActivityExamplePayload.data.activities],
    },
  },
  polledNoChanges: false,
};
