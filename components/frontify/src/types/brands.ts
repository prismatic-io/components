import type { CustomMetadataProperty } from "./shared";

export interface ListBrandsResponse {
  brands: {
    id: string;
    name: string;
    rgbaColor: {
      red: number;
      green: number;
      blue: number;
      alpha: number;
    };
    avatar: string | null;
    slug: string;
    customMetadataProperties: CustomMetadataProperty[];
  }[];
}

export interface ListBrandLibrariesResponse {
  brand: {
    id: string;
    name: string;
    libraries: {
      total: number;
      hasNextPage: boolean;
      page: number;
      limit: number;
      items: {
        id: string;
        name: string;
      }[];
    };
  };
}

export interface ListBrandWorkspaceProjectsResponse {
  brand: {
    id: string;
    name: string;
    workspaceProjects: {
      total: number;
      limit: number;
      page: number;
      hasNextPage: boolean;
      items: {
        id: string;
        name: string;
      }[];
    };
  };
}
