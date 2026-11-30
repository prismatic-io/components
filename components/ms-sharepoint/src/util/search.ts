import type { HttpClient } from "@prismatic-io/spectral/http";
import { GRAPH_FANOUT_CONCURRENCY } from "../constants";
import type { Drive, DriveItem, DriveSearchResult } from "../types";
import { mapWithConcurrency } from "./concurrency";
import { paginateResults } from "./pagination";
import { decodedOnce, odataStringLiteral } from "./paths";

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
