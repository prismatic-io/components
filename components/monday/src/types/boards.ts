export interface Board {
  id: string;
  name: string;
  state: string;
  board_folder_id: string | null;
  creator: {
    id: string;
  };
}

export type BoardIdName = Pick<Board, "id" | "name">;

interface BoardColumn {
  id: string;
  title: string;
  type: string;
}

export interface ListBoardColumnsResponse {
  boards: { columns: BoardColumn[] | null }[] | null;
}

export interface WorkspaceIdName {
  id: string;
  name: string;
}

export interface ListWorkspacesResponse {
  workspaces: WorkspaceIdName[] | null;
}

export interface FolderWithWorkspace {
  id: string;
  name: string;
  workspace: WorkspaceIdName | null;
}

export interface ListFoldersResponse {
  folders: FolderWithWorkspace[] | null;
}
