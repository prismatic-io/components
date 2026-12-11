import { dataSource, type Element } from "@prismatic-io/spectral";
import { getMondayClient } from "../client";
import { selectWorkspaceExamplePayload } from "../examplePayloads";
import { selectWorkspaceInputs } from "../inputs";
import ListWorkspacesQuery from "../queries/listWorkspaces.gql";
import type { ListWorkspacesResponse, WorkspaceIdName } from "../types";

export const selectWorkspace = dataSource({
  display: {
    label: "Select Workspace",
    description: "Select a workspace from the list of workspaces.",
  },
  inputs: selectWorkspaceInputs,
  examplePayload: selectWorkspaceExamplePayload,
  perform: async (_context, { connection }) => {
    const client = getMondayClient(connection, false);

    const workspaces: WorkspaceIdName[] = [];
    let page = 1;
    while (true) {
      const data = await client.request<ListWorkspacesResponse>(
        ListWorkspacesQuery,
        { page },
      );
      const pageWorkspaces = data.workspaces ?? [];
      if (pageWorkspaces.length === 0) break;
      workspaces.push(...pageWorkspaces);
      page += 1;
    }

    const result = workspaces
      .map<Element>((workspace) => ({
        label: workspace.name,
        key: workspace.id.toString(),
      }))
      .sort((a, b) => (a.label ?? "").localeCompare(b.label ?? ""));

    return { result };
  },
  dataSourceType: "picklist",
});
