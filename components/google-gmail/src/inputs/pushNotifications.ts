import { input, util } from "@prismatic-io/spectral";
import { connectionInput, labelIdsInput, userIdInput } from "./common";

export const topicNameInput = input({
  label: "Topic Name",
  type: "string",
  required: true,
  placeholder: "Enter Pub/Sub topic name",
  clean: util.types.toString,
  example: "projects/my-project-123456/topics/gmail-notifications",
  comments: "The full Pub/Sub topic name in the format: projects/{project-id}/topics/{topic-id}",
});

export const createPushNotificationInputs = {
  connection: connectionInput,
  userIdInput,
  topicNameInput,
  labelIdsInput,
};

export const deletePushNotificationInputs = {
  connection: connectionInput,
  userIdInput,
};
