import type { AssetResponse, BrowseResponse, FolderItem } from "./shared";

export interface ListWorkspaceProjectAssetsResponse {
  workspaceProject: {
    id: string;
    name: string;
    assets: {
      limit: number;
      page: number;
      total: number;
      hasNextPage: boolean;
      items: AssetResponse[];
    };
  };
}

export interface ListWorkspaceProjectFoldersResponse {
  workspaceProject: {
    id: string;
    name: string;
    browse: BrowseResponse;
  };
}

export interface WorkspaceProjectFoldersResponse {
  workspaceProject: {
    browse: {
      folders: {
        items: FolderItem[];
      };
    };
  };
}
