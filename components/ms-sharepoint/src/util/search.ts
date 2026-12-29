import type { HttpClient } from "@prismatic-io/spectral/http";
import {
  GRAPH_FANOUT_CONCURRENCY,
  SEARCH_ENTITY_TYPE,
  SEARCH_MAX_PAGE_SIZE,
  SEARCH_QUERY_PATH,
} from "../constants";
import type {
  Drive,
  DriveItem,
  DriveSearchResult,
  MicrosoftSearchParams,
  SearchDriveItemsOptions,
  SearchHit,
  SearchHitsContainer,
  SearchQueryResponse,
  Site,
} from "../types";
import { mapWithConcurrency } from "./concurrency";
import { paginateResults } from "./pagination";
import { decodedOnce, odataStringLiteral } from "./paths";

const validateSearchPaging = ({
  from,
  size,
}: Pick<MicrosoftSearchParams, "from" | "size">): void => {
  if (size !== undefined && (!Number.isInteger(size) || size < 1 || size > SEARCH_MAX_PAGE_SIZE)) {
    throw new Error(`Size must be a whole number between 1 and ${SEARCH_MAX_PAGE_SIZE}.`);
  }
  if (from !== undefined && (!Number.isInteger(from) || from < 0)) {
    throw new Error("From must be a whole number of 0 or more.");
  }
};

export const searchSiteDrives = async (
  client: HttpClient,
  siteId: string,
  query: string,
): Promise<DriveSearchResult[]> => {
  const drives = (await paginateResults(
    client,
    `/sites/${siteId}/drives?$select=id,name`,
  )) as Drive[];
  const searchText = decodedOnce(query);
  const normalizedQuery = searchText.toLowerCase();

  const results = await mapWithConcurrency(drives, GRAPH_FANOUT_CONCURRENCY, async (drive) => {
    try {
      const items = (await paginateResults(
        client,
        `/drives/${drive.id}/root/search(q=${odataStringLiteral(searchText)})`,
      )) as DriveItem[];
      return {
        driveId: drive.id,
        driveName: drive.name,
        items: items.filter((item) => item.name.toLowerCase().includes(normalizedQuery)),
      };
    } catch (error) {
      throw new Error(`Search failed for drive "${drive.name}" (id: ${drive.id}): ${error}`);
    }
  });

  return results.filter((result) => result.items.length > 0);
};

const scopeQueryToSite = (queryString: string, site: Pick<Site, "id" | "webUrl">): string => {
  const siteCollectionId = site.id.split(",")[1];
  const siteClause = siteCollectionId ? ` SiteId:${siteCollectionId}` : "";
  return `${queryString}${siteClause} path:"${site.webUrl}"`;
};

const searchDriveItemsPage = async (
  client: HttpClient,
  { queryString, from, size, region }: MicrosoftSearchParams,
): Promise<SearchHitsContainer> => {
  const { data } = await client.post<SearchQueryResponse>(
    SEARCH_QUERY_PATH,
    {
      requests: [{ entityTypes: [SEARCH_ENTITY_TYPE], query: { queryString }, from, size, region }],
    },
    { headers: { "Content-Type": "application/json" } },
  );
  const container = data.value?.[0]?.hitsContainers?.[0];
  return {
    hits: container?.hits ?? [],
    total: container?.total ?? 0,
    moreResultsAvailable: container?.moreResultsAvailable ?? false,
  };
};

export const searchDriveItems = async (
  client: HttpClient,
  { queryString: query, siteId, fetchAll, pagination, region }: SearchDriveItemsOptions,
): Promise<SearchHitsContainer> => {
  validateSearchPaging(pagination ?? {});

  let queryString = query;
  if (siteId) {
    const { data: site } = await client.get<Pick<Site, "id" | "webUrl">>(`/sites/${siteId}`, {
      params: { $select: "id,webUrl" },
    });
    queryString = scopeQueryToSite(query, site);
  }

  const params: MicrosoftSearchParams = {
    queryString,
    from: pagination?.from,
    size: pagination?.size,
    region,
  };
  if (!fetchAll) {
    return searchDriveItemsPage(client, params);
  }

  const size = params.size ?? SEARCH_MAX_PAGE_SIZE;
  let from = params.from ?? 0;
  const hits: SearchHit[] = [];
  let page: SearchHitsContainer;
  do {
    page = await searchDriveItemsPage(client, { ...params, from, size });
    hits.push(...page.hits);
    from += page.hits.length;
  } while (page.moreResultsAvailable && page.hits.length > 0);

  return { ...page, hits };
};
