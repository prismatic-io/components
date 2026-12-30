import { invokeDataSource } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import {
  apiScope,
  CALENDAR_ID,
  calendarListEntry,
  connection,
  JSON_HEADERS,
  notFoundError,
} from "../testHelpers";
import { selectCalendar } from "./selectCalendar";
import { selectEvent } from "./selectEvent";

beforeAll(() => nock.disableNetConnect());
afterAll(() => nock.enableNetConnect());
afterEach(() => nock.cleanAll());

const calendarListPath = "/calendar/v3/users/me/calendarList";
const eventsPath = `/calendar/v3/calendars/${CALENDAR_ID}/events`;

describe("selectCalendar", () => {
  test("returns every calendar as a key and label, sorted by label", async () => {
    apiScope()
      .get(calendarListPath)
      .query({ maxResults: "250" })
      .reply(
        200,
        {
          items: [
            { ...calendarListEntry, id: "z@example.com", summary: "Zebra" },
          ],
          nextPageToken: "p2",
        },
        JSON_HEADERS
      );
    apiScope()
      .get(calendarListPath)
      .query({ maxResults: "250", pageToken: "p2" })
      .reply(
        200,
        {
          items: [
            { ...calendarListEntry, id: "a@example.com", summary: "Alpha" },
          ],
        },
        JSON_HEADERS
      );

    const { result } = await invokeDataSource(selectCalendar, { connection });

    expect(result).toEqual([
      { key: "a@example.com", label: "Alpha" },
      { key: "z@example.com", label: "Zebra" },
    ]);
  });

  test("returns an empty list when the account has no calendars", async () => {
    apiScope()
      .get(calendarListPath)
      .query(true)
      .reply(200, { items: [] }, JSON_HEADERS);

    const { result } = await invokeDataSource(selectCalendar, { connection });

    expect(result).toEqual([]);
  });

  test("surfaces an API error", async () => {
    apiScope()
      .get(calendarListPath)
      .query(true)
      .reply(404, notFoundError, JSON_HEADERS);

    await expect(
      invokeDataSource(selectCalendar, { connection })
    ).rejects.toThrow("Not Found");
  });
});

describe("selectEvent", () => {
  test("labels an all-day event with its summary and dates", async () => {
    apiScope()
      .get(eventsPath)
      .query({ maxResults: "250" })
      .reply(
        200,
        {
          items: [
            {
              id: "event-b",
              summary: "Offsite",
              start: { date: "2026-02-01" },
              end: { date: "2026-02-03" },
            },
            {
              id: "event-a",
              summary: "Holiday",
              start: { date: "2026-01-01" },
              end: { date: "2026-01-02" },
            },
          ],
        },
        JSON_HEADERS
      );

    const { result } = await invokeDataSource(selectEvent, {
      connection,
      calendarId: CALENDAR_ID,
    });

    expect(result).toEqual([
      { key: "event-a", label: "Holiday (2026-01-01 to 2026-01-02)" },
      { key: "event-b", label: "Offsite (2026-02-01 to 2026-02-03)" },
    ]);
  });

  test("labels a timed event with its start and end times", async () => {
    apiScope()
      .get(eventsPath)
      .query(true)
      .reply(
        200,
        {
          items: [
            {
              id: "event-c",
              summary: "Standup",
              start: { dateTime: "2026-01-07T10:00:00-06:00" },
              end: { dateTime: "2026-01-07T10:15:00-06:00" },
            },
          ],
        },
        JSON_HEADERS
      );

    const { result } = await invokeDataSource(selectEvent, {
      connection,
      calendarId: CALENDAR_ID,
    });

    expect(result).toEqual([
      {
        key: "event-c",
        label:
          "Standup (2026-01-07T10:00:00-06:00 to 2026-01-07T10:15:00-06:00)",
      },
    ]);
  });

  test("surfaces an API error", async () => {
    apiScope()
      .get(eventsPath)
      .query(true)
      .reply(404, notFoundError, JSON_HEADERS);

    await expect(
      invokeDataSource(selectEvent, { connection, calendarId: CALENDAR_ID })
    ).rejects.toThrow("Not Found");
  });
});
