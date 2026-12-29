import type { HttpClient } from "@prismatic-io/spectral/http";
import {
  SEARCH_ENTITY_TYPE,
  SEARCH_MAX_PAGE_SIZE,
  SEARCH_QUERY_PATH,
} from "../constants";
import type {
  SearchDriveItemsOptions,
  SearchHitsContainer,
  SearchPageOptions,
  SearchQueryResponse,
} from "../types";
import { handleErrors } from "./errors";

const validateSearchPaging = ({
  from,
  size,
}: Pick<SearchPageOptions, "from" | "size">): void => {
  if (
    size !== undefined &&
    (!Number.isInteger(size) || size < 1 || size > SEARCH_MAX_PAGE_SIZE)
  ) {
    throw new Error(
      `Size must be a whole number between 1 and ${SEARCH_MAX_PAGE_SIZE}.`,
    );
  }
  if (from !== undefined && (!Number.isInteger(from) || from < 0)) {
    throw new Error("From must be a whole number of 0 or more.");
  }
};

const searchPage = async (
  client: HttpClient,
  { queryString, from, size }: SearchPageOptions,
): Promise<SearchHitsContainer> => {
  const data = await handleErrors(
    client.post<SearchQueryResponse>(
      SEARCH_QUERY_PATH,
      {
        requests: [
          {
            entityTypes: [SEARCH_ENTITY_TYPE],
            query: { queryString },
            from,
            size,
          },
        ],
      },
      { headers: { "Content-Type": "application/json" } },
    ),
  );
  const container = data?.value?.[0]?.hitsContainers?.[0];
  return {
    hits: container?.hits ?? [],
    total: container?.total ?? 0,
    moreResultsAvailable: container?.moreResultsAvailable ?? false,
  };
};

export const searchDriveItems = async (
  client: HttpClient,
  options: SearchDriveItemsOptions,
): Promise<SearchHitsContainer> => {
  const { queryString, fetchAll, pagination } = options;
  validateSearchPaging(pagination ?? {});
  if (!fetchAll) {
    return searchPage(client, {
      queryString,
      from: pagination?.from,
      size: pagination?.size,
    });
  }

  const size = pagination?.size ?? SEARCH_MAX_PAGE_SIZE;
  let from = pagination?.from ?? 0;
  let page = await searchPage(client, { queryString, from, size });
  const hits = [...page.hits];

  while (page.moreResultsAvailable && page.hits.length > 0) {
    from += page.hits.length;
    page = await searchPage(client, { queryString, from, size });
    hits.push(...page.hits);
  }
  return { ...page, hits };
};
