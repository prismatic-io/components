import { input, util } from "@prismatic-io/spectral";
import { connectionInput, fetchAll, maxResults, pageToken, userIdInput } from "./common";

const historyId = input({
  label: "History ID",
  type: "string",
  required: true,
  placeholder: "Enter history ID",
  example: "9876543210",
  comments: "The history ID to start retrieving history records from.",
  clean: util.types.toString,
});

export const getEventHistoryInputs = {
  connection: connectionInput,
  userId: userIdInput,
  historyId,
  pageToken: {
    ...pageToken,
    comments:
      "Page token from the previous response when looping through paginated history results.",
  },
  fetchAll,
  maxResults,
};
