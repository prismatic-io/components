import type {
  AssetResponse,
  BrowseResponse,
  FolderItem,
  UsersResponse,
} from "./shared";

export interface ListLibraryAssetsResponse {
  library: {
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

export interface ListLibraryCollaboratorsResponse {
  library: {
    id: string;
    name: string;
    collaborators: {
      users: UsersResponse;
    };
  };
}

export interface ListLibraryCollectionsResponse {
  library: {
    id: string;
    name: string;
    collections: {
      total: number;
      page: number;
      limit: number;
      hasNextPage: boolean;
      items: {
        id: string;
        name: string;
        assets: {
          total: number;
          page: number;
          limit: number;
          hasNextPage: boolean;
          items: {
            id: string;
          }[];
        };
      }[];
    };
  };
}

export interface ListLibraryFoldersResponse {
  library: {
    id: string;
    name: string;
    browse: BrowseResponse;
  };
}

export interface CollectionItem {
  id: string;
  name: string;
}

export interface LibraryCollectionsResponse {
  library: {
    collections: {
      items: CollectionItem[];
    };
  };
}

export interface LibraryFoldersResponse {
  library: {
    browse: {
      folders: {
        items: FolderItem[];
      };
    };
  };
}
