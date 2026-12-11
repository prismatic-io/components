import { dataSource, type Element } from "@prismatic-io/spectral";
import { getMondayClient } from "../client";
import { selectFolderExamplePayload } from "../examplePayloads";
import { selectFolderInputs } from "../inputs";
import ListFoldersQuery from "../queries/listFolders.gql";
import type { FolderWithWorkspace, ListFoldersResponse } from "../types";

export const selectFolder = dataSource({
  display: {
    label: "Select Folder",
    description:
      "Select a folder, optionally limited to the folders of one workspace.",
  },
  inputs: selectFolderInputs,
  examplePayload: selectFolderExamplePayload,
  perform: async (_context, { connection, workspaceId }) => {
    const client = getMondayClient(connection, false);

    const workspaceIds =
      workspaceId === undefined ? undefined : [workspaceId.toString()];

    const folders: FolderWithWorkspace[] = [];
    let page = 1;
    while (true) {
      const data = await client.request<ListFoldersResponse>(ListFoldersQuery, {
        page,
        ...(workspaceIds ? { workspaceIds } : {}),
      });
      const pageFolders = data.folders ?? [];
      if (pageFolders.length === 0) break;
      folders.push(...pageFolders);
      page += 1;
    }

    const result = folders
      .map<Element>((folder) => ({
        label: folder.workspace?.name
          ? `${folder.name} (${folder.workspace.name})`
          : folder.name,
        key: folder.id.toString(),
      }))
      .sort((a, b) => (a.label ?? "").localeCompare(b.label ?? ""));

    return { result };
  },
  dataSourceType: "picklist",
});
