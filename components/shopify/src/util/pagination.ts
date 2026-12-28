import { util } from "@prismatic-io/spectral";
import type { DocumentNode } from "graphql";
import type { GraphQLClient, Variables } from "graphql-request";
import { DEFAULT_GRAPHQL_PAGE_LIMIT } from "../constants";
import type { ObjectNodes, PageInfo } from "../types";

const getPaginatedObject = <T>(attributePath: string[], data: unknown): ObjectNodes<T> => {
  const object = attributePath.reduce<unknown>((acc, attribute) => {
    const node = acc as Record<string, unknown>;
    if (!node[attribute]) {
      throw new Error(`Attribute ${attribute} not found in data.`);
    }
    return node[attribute];
  }, data) as ObjectNodes<T>;
  return object;
};

export const fetchData = async <T>(
  client: GraphQLClient,
  attributePath: string[],
  listKey: string,
  getAlldata: boolean,
  query: DocumentNode,
  variables: Variables,
): Promise<Record<string, T[]> & { pageInfo: PageInfo }> => {
  const pageVariables = {
    ...variables,
    first: util.types.toNumber(variables.first, DEFAULT_GRAPHQL_PAGE_LIMIT),
  };
  const data = await client.request(query, pageVariables);
  const object = getPaginatedObject<T>(attributePath, data);

  const allData = {
    [listKey]: object.nodes,
    pageInfo: object.pageInfo,
  } as Record<string, T[]> & { pageInfo: PageInfo };

  if (!getAlldata) {
    return allData;
  }

  let hasNextPage = object.pageInfo.hasNextPage;
  let cursor = object.pageInfo.endCursor;
  while (hasNextPage) {
    const newData = await client.request(query, {
      ...pageVariables,
      cursor,
    });

    const newObject = getPaginatedObject<T>(attributePath, newData);

    allData[listKey] = allData[listKey].concat(newObject.nodes);
    allData.pageInfo = newObject.pageInfo;

    hasNextPage = newObject.pageInfo.hasNextPage;
    cursor = newObject.pageInfo.endCursor;
  }

  return allData;
};
