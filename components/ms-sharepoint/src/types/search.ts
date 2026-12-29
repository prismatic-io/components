export interface SearchHit {
  hitId: string;
  rank?: number;
  summary?: string;
  resource?: Record<string, unknown>;
}

export interface SearchHitsContainer {
  hits: SearchHit[];
  total: number;
  moreResultsAvailable: boolean;
}

export interface SearchQueryResponse {
  value: { searchTerms?: string[]; hitsContainers?: Partial<SearchHitsContainer>[] }[];
}

export interface MicrosoftSearchParams {
  queryString: string;
  from?: number;
  size?: number;
  region?: string;
}

export interface SearchDriveItemsOptions {
  queryString: string;
  siteId?: string;
  fetchAll?: boolean;
  pagination?: Pick<MicrosoftSearchParams, "from" | "size">;
  region?: string;
}
