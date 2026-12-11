import { workspaceId } from "./boards";
import { boardId, connectionInput } from "./common";

export const selectBoardInputs = {
  connection: connectionInput,
};

export const selectWebhookInputs = {
  connection: connectionInput,
  boardId: {
    ...boardId,
    dataSource: undefined,
  },
};

export const selectColumnInputs = {
  connection: connectionInput,
  boardId: {
    ...boardId,
    dataSource: undefined,
  },
};

export const selectWorkspaceInputs = {
  connection: connectionInput,
};

export const selectFolderInputs = {
  connection: connectionInput,
  workspaceId: {
    ...workspaceId,
    comments:
      "The unique identifier of a workspace to list folders from. Leave blank to list folders from all workspaces.",
    dataSource: undefined,
  },
};
