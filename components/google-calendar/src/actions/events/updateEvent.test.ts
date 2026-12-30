import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import {
  apiScope,
  CALENDAR_ID,
  cleanParams,
  connection,
  EVENT_ID,
  eventResource,
  expectedOutput,
  expectNoRequestConfig,
  JSON_HEADERS,
  notFoundError,
} from "../../testHelpers";
import { updateEvent } from "./updateEvent";

beforeAll(() => nock.disableNetConnect());
afterAll(() => nock.enableNetConnect());
afterEach(() => nock.cleanAll());

const path = `/calendar/v3/calendars/${CALENDAR_ID}/events/${EVENT_ID}`;
const params = {
  connection,
  calendarId: CALENDAR_ID,
  eventId: EVENT_ID,
  summary: "Team Standup Meeting",
  description: "Discuss sprint progress and blockers",
  timeZone: "America/Chicago",
  startTime: "2026-05-28T17:00:00-07:00",
  endTime: "2026-05-28T19:00:00-07:00",
  eventLocation: "Conference Room A, Building 3",
  attendees: [{ email: "john.doe@example.com", optional: false }],
  useDefaultReminder: false,
  remindMethod: "popup",
  remindMinutes: "15",
  sendUpdates: "all",
};
const start = {
  dateTime: "2026-05-28T17:00:00-07:00",
  timeZone: "America/Chicago",
};
const end = {
  dateTime: "2026-05-28T19:00:00-07:00",
  timeZone: "America/Chicago",
};

describe("updateEvent", () => {
  test("updates the event and returns it without the request config", async () => {
    const scope = apiScope()
      .put(path, {
        summary: "Team Standup Meeting",
        location: "Conference Room A, Building 3",
        description: "Discuss sprint progress and blockers",
        start,
        end,
        attendees: [{ email: "john.doe@example.com", optional: false }],
        reminders: {
          overrides: [{ method: "popup", minutes: 15 }],
          useDefault: false,
        },
      })
      .query({ sendUpdates: "all" })
      .reply(200, eventResource, JSON_HEADERS);

    const { result } = await invoke(updateEvent, params);

    expect(result.data).toEqual(
      expectedOutput(eventResource, `${path}?sendUpdates=all`)
    );
    expectNoRequestConfig(result);
    expect(scope.isDone()).toBe(true);
  });

  test("leaves the optional fields out of the request when they are omitted", async () => {
    const scope = apiScope()
      .put(path, { start, end, reminders: { useDefault: true } })
      .query((query) => Object.keys(query).length === 0)
      .reply(200, eventResource, JSON_HEADERS);

    await invoke(updateEvent, {
      ...params,
      summary: undefined,
      description: undefined,
      eventLocation: undefined,
      attendees: undefined,
      useDefaultReminder: true,
      remindMethod: undefined,
      remindMinutes: undefined,
      sendUpdates: undefined,
    });

    expect(scope.isDone()).toBe(true);
  });

  test("rejects when the event does not exist", async () => {
    apiScope().put(path).query(true).reply(404, notFoundError, JSON_HEADERS);

    await expect(invoke(updateEvent, params)).rejects.toThrow("Not Found");
  });

  describe("request body", () => {
    const sentBody = async (
      overrides: Record<string, unknown>
    ): Promise<Record<string, unknown>> => {
      let body: Record<string, unknown> = {};
      apiScope()
        .put(path, (received) => {
          body = received;
          return true;
        })
        .query(true)
        .reply(200, eventResource, JSON_HEADERS);

      await invoke(
        updateEvent,
        cleanParams(updateEvent as never, { ...params, ...overrides }) as never
      );
      return body;
    };

    const pinnedStart = {
      dateTime: "2026-05-28T17:00:00-07:00",
      timeZone: "America/Chicago",
    };
    const pinnedEnd = {
      dateTime: "2026-05-28T19:00:00-07:00",
      timeZone: "America/Chicago",
    };
    const filled = {
      summary: "Team Standup Meeting",
      location: "Conference Room A, Building 3",
      description: "Discuss sprint progress and blockers",
      start: pinnedStart,
      end: pinnedEnd,
      attendees: [{ email: "john.doe@example.com", optional: false }],
    };

    test("sends only start, end and the default reminder when every optional input is blank", async () => {
      const body = await sentBody({
        summary: "",
        description: "",
        eventLocation: "",
        attendees: "",
        remindMethod: "",
        remindMinutes: "",
        useDefaultReminder: true,
        sendUpdates: "",
      });

      expect(body).toEqual({
        start: pinnedStart,
        end: pinnedEnd,
        reminders: { useDefault: true },
      });
    });

    test("converts string booleans, numeric minutes and JSON attendees", async () => {
      const body = await sentBody({
        useDefaultReminder: "false",
        remindMethod: "popup",
        remindMinutes: 10,
        attendees: '[{"email":"a@example.com"}]',
      });

      expect(body).toEqual({
        ...filled,
        attendees: [{ email: "a@example.com" }],
        reminders: {
          overrides: [{ method: "popup", minutes: 10 }],
          useDefault: false,
        },
      });
    });

    test("sends no reminder override when the minutes are blank", async () => {
      const body = await sentBody({
        useDefaultReminder: false,
        remindMethod: "email",
        remindMinutes: "",
      });

      expect(body).toEqual({ ...filled, reminders: { useDefault: false } });
    });

    test("sends no reminder override when the default reminder is on", async () => {
      const body = await sentBody({
        useDefaultReminder: "true",
        remindMethod: "email",
        remindMinutes: "5",
      });

      expect(body).toEqual({ ...filled, reminders: { useDefault: true } });
    });
  });
});
