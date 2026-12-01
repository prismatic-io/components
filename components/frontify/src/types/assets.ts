import type { AssetResponse, CommentResponse } from "./shared";

export interface ListAssetCommentsResponse {
  asset: {
    id: string;
    externalId: string | null;
    comments: {
      total: number;
      page: number;
      limit: number;
      hasNextPage: boolean;
      items: CommentResponse[];
    };
  };
}

export interface ListRelatedAssetsResponse {
  asset: {
    id: string;
    externalId: string | null;
    relatedAssets: {
      total: number;
      hasNextPage: boolean;
      page: number;
      limit: number;
      items: AssetResponse[];
    };
  };
}

export interface RelatedAssetItem {
  id: string;
  title: string;
}

export interface RelatedAssetsResponse {
  asset: {
    relatedAssets: {
      items: RelatedAssetItem[];
    };
  };
}
