import type { calendar_v3 } from "@googleapis/calendar";
import { type Connection, util } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { MAX_PAGE_SIZE } from "../constants";

export const listAllCalendars = async (params: {
  connection: Connection;
  fetchAll: boolean;
  pageToken?;
  maxResults?;
}) => {
  const client = createClient({
    connection: params.connection,
  });

  const firstPageToken = params.fetchAll ? undefined : params.pageToken;

  const maxResults = params.fetchAll
    ? MAX_PAGE_SIZE
    : util.types.toInt(params.maxResults) || undefined;

  let calendarList = await client.calendarList.list({
    pageToken: util.types.toString(firstPageToken) || undefined,
    maxResults,
  });

  let nextPageToken: string | undefined = calendarList.data.nextPageToken;
  if (!params.fetchAll || !nextPageToken) return calendarList;

  const allItems: calendar_v3.Schema$CalendarListEntry[] = [
    ...calendarList.data.items,
  ];

  while (nextPageToken) {
    calendarList = await client.calendarList.list({
      pageToken: nextPageToken,
      maxResults,
    });

    allItems.push(...calendarList.data.items);
    nextPageToken = calendarList.data.nextPageToken;
  }

  calendarList.data.items = allItems;

  return calendarList;
};
