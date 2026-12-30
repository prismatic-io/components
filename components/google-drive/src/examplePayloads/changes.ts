import type { PollResult } from "../triggers/pollChangesTrigger";
import { pushNotificationWebhookExamplePayload } from "./webhooks";

const LIST_CHANGES_EXAMPLE_PAYLOAD = {
  kind: "drive#changeList",
  newStartPageToken: "247040",
  changes: [
    {
      kind: "drive#change",
      removed: false,
      file: {
        kind: "drive#file",
        mimeType: "image/png",
        id: "14FSE_ESVGWta4XlzWGHVm0VultNS-1uO",
        name: "example.png",
      },
      fileId: "14FSE_ESVGWta4XlzWGHVm0VultNS-1uO",
      time: "2022-09-20T21:36:23.687Z",
      changeType: "file" as const,
    },
  ],
};

export const pollChangesTriggerExamplePayload: PollResult = {
  crossFlowState: {
    "google-drive-list-changes-page-token:exampleStableFlowId:exampleStepId": "testCursor",
  },
  payload: {
    ...pushNotificationWebhookExamplePayload.payload,
    headers: {},
    paginationState: undefined,
    rawBody: {
      data: null,
    },
    body: {
      data: LIST_CHANGES_EXAMPLE_PAYLOAD,
    },
  },
  polledNoChanges: false,
};

export const listChangesExamplePayload = {
  data: LIST_CHANGES_EXAMPLE_PAYLOAD,
  crossFlowState: {
    "google-drive-list-changes-page-token:exampleStableFlowId:exampleStepId":
      "example-new-page-token",
  },
};
