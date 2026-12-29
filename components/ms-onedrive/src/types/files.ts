export interface DriveItem {
  id: string;
  name?: string;
  folder?: Record<string, unknown>;
}

interface SearchHit {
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
  value?: { hitsContainers?: Partial<SearchHitsContainer>[] }[];
}

interface SearchPaginationGroup {
  size?: number;
  from?: number;
}

export interface SearchDriveItemsOptions {
  queryString: string;
  fetchAll?: boolean;
  pagination?: SearchPaginationGroup;
}

export interface SearchPageOptions {
  queryString: string;
  from?: number;
  size?: number;
}
