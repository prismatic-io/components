import { connectionInput, query, userIdInput } from "./common";

export const selectLabelInputs = { connection: connectionInput, userId: userIdInput };

export const selectMessageInputs = {
  connection: connectionInput,
  userId: userIdInput,
  query,
};
