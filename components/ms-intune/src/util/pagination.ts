import type { HttpClient } from "@prismatic-io/spectral/http";
import type { GraphResponseData } from "../types";

export const paginateResults = async (
  client: HttpClient,
  url: string,
  fetchAll: boolean,
  params: Record<string, unknown> | undefined = undefined,
): Promise<GraphResponseData> => {
  if (fetchAll) {
    const results = [];
    let nextLink = url;
    let lastResponse = null;
    let firstRequest = true;
    let isFirstPage = true;
    let count: unknown;
    let paramsToSend = params;
    do {
      if (
        firstRequest &&
        paramsToSend &&
        Object.keys(paramsToSend || {})?.length > 0
      ) {
        const { $top, $skip, $skipToken, ...rest } = paramsToSend;
        paramsToSend = rest;
        firstRequest = false;
      } else {
        paramsToSend = undefined;
      }
      const { data } = await client.get(nextLink, {
        params: paramsToSend,
      });
      const { value, ...rest } = data;
      if (isFirstPage) {
        count = rest["@odata.count"];
        isFirstPage = false;
      }
      lastResponse = rest;
      results.push(...value);
      nextLink = data["@odata.nextLink"];
    } while (nextLink);
    const merged: GraphResponseData = { value: results, ...lastResponse };
    if (count !== undefined) {
      merged["@odata.count"] = count;
    }
    return merged;
  }
  const { data } = await client.get(url, {
    params,
  });
  return data;
};
