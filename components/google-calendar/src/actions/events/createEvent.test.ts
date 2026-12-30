import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import {
  apiScope,
  CALENDAR_ID,
  cleanParams,
  connection,
  eventResource,
  expectedOutput,
  expectNoRequestConfig,
  JSON_HEADERS,
  notFoundError,
} from "../../testHelpers";
import { createEvent } from "./createEvent";

beforeAll(() => nock.disableNetConnect());
afterAll(() => nock.enableNetConnect());
afterEach(() => nock.cleanAll());

const path = `/calendar/v3/calendars/${CALENDAR_ID}/events`;
const UUID_V4 =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const params = {
  connection,
  calendarId: CALENDAR_ID,
  summary: "Team Standup Meeting",
  description: "Discuss sprint progress and blockers",
  timeZone: "America/Chicago",
  startTime: "2026-05-28T17:00:00-07:00",
  endTime: "2026-05-28T19:00:00-07:00",
  eventLocation: "Conference Room A, Building 3",
  attendees: [{ email: "john.doe@example.com", optional: false }],
  remindMethod: "email",
  useDefaultReminder: false,
  remindMinutes: "30",
  addConferenceEvent: false,
  sendUpdates: undefined,
};
const requestBody = {
  summary: "Team Standup Meeting",
  location: "Conference Room A, Building 3",
  description: "Discuss sprint progress and blockers",
  start: { dateTime: "2026-05-28T17:00:00-07:00", timeZone: "America/Chicago" },
  end: { dateTime: "2026-05-28T19:00:00-07:00", timeZone: "America/Chicago" },
  attendees: [{ email: "john.doe@example.com", optional: false }],
  reminders: {
    overrides: [{ method: "email", minutes: 30 }],
    useDefault: false,
  },
};

describe("createEvent", () => {
  test("creates the event and returns it without the request config", async () => {
    const scope = apiScope()
      .post(path, requestBody)
      .query((query) => Object.keys(query).length === 0)
      .reply(200, eventResource, JSON_HEADERS);

    const { result } = await invoke(createEvent, params);

    expect(result.data).toEqual(expectedOutput(eventResource, path));
    expectNoRequestConfig(result);
    expect(scope.isDone()).toBe(true);
  });

  test("requests a Meet conference with a v4 UUID request ID", async () => {
    const scope = apiScope()
      .post(path, (body) =>
        UUID_V4.test(body.conferenceData.createRequest.requestId)
      )
      .query({ conferenceDataVersion: "1", sendUpdates: "all" })
      .reply(200, eventResource, JSON_HEADERS);

    const { result } = await invoke(createEvent, {
      ...params,
      addConferenceEvent: true,
      sendUpdates: "all",
    });

    expect(result.data).toEqual(
      expectedOutput(
        eventResource,
        `${path}?conferenceDataVersion=1&sendUpdates=all`
      )
    );
    expect(scope.isDone()).toBe(true);
  });

  test("rejects when the calendar does not exist", async () => {
    apiScope().post(path).reply(404, notFoundError, JSON_HEADERS);

    await expect(invoke(createEvent, params)).rejects.toThrow("Not Found");
  });

  describe("request body", () => {
    const sentBody = async (
      overrides: Record<string, unknown>
    ): Promise<Record<string, unknown>> => {
      let body: Record<string, unknown> = {};
      apiScope()
        .post(path, (received) => {
          body = received;
          return true;
        })
        .query(true)
        .reply(200, eventResource, JSON_HEADERS);

      await invoke(
        createEvent,
        cleanParams(createEvent as never, { ...params, ...overrides }) as never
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
