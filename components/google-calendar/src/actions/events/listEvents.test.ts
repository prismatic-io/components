import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import {
  apiScope,
  CALENDAR_ID,
  connection,
  eventResource,
  expectedOutput,
  expectNoRequestConfig,
  JSON_HEADERS,
  notFoundError,
} from "../../testHelpers";
import { listEvents } from "./listEvents";

beforeAll(() => nock.disableNetConnect());
afterAll(() => nock.enableNetConnect());
afterEach(() => nock.cleanAll());

const path = `/calendar/v3/calendars/${CALENDAR_ID}/events`;
const optionalParams = {
  maxResults: undefined,
  pageToken: undefined,
  syncToken: undefined,
  maxAttendees: undefined,
  orderBy: undefined,
  q: undefined,
  showDeleted: undefined,
  showHiddenInvitations: undefined,
  singleEvents: undefined,
  timeMin: undefined,
  timeMax: undefined,
  updatedMin: undefined,
  timeZone: undefined,
};
const params = {
  googleConnection: connection,
  calendarId: CALENDAR_ID,
  fetchAll: false,
  ...optionalParams,
};

describe("listEvents", () => {
  test("returns one page without the request config", async () => {
    const body = {
      kind: "calendar#events",
      items: [eventResource],
      nextSyncToken: "exampleSyncToken",
    };
    const scope = apiScope()
      .get(path)
      .query({
        maxResults: "5",
        q: "team meeting",
        orderBy: "startTime",
        singleEvents: "true",
        showDeleted: "false",
      })
      .reply(200, body, JSON_HEADERS);

    const { result } = await invoke(listEvents, {
      ...params,
      maxResults: 5,
      q: "team meeting",
      orderBy: "startTime",
      singleEvents: true,
      showDeleted: false,
    });

    expect(result.data).toEqual(
      expectedOutput(
        body,
        `${path}?maxResults=5&q=team%20meeting&orderBy=startTime&singleEvents=true&showDeleted=false`
      )
    );
    expectNoRequestConfig(result);
    expect(scope.isDone()).toBe(true);
  });

  test("sends no query when the optional inputs are omitted", async () => {
    const scope = apiScope()
      .get(path)
      .query((query) => Object.keys(query).length === 0)
      .reply(200, { items: [] }, JSON_HEADERS);

    await invoke(listEvents, params);

    expect(scope.isDone()).toBe(true);
  });

  test("follows every page when Fetch All is on", async () => {
    const secondEvent = { ...eventResource, id: "secondEventId" };
    const scope = apiScope()
      .get(path)
      .query({ maxResults: "250" })
      .reply(
        200,
        { items: [eventResource], nextPageToken: "page2" },
        JSON_HEADERS
      )
      .get(path)
      .query({ maxResults: "250", pageToken: "page2" })
      .reply(
        200,
        { items: [secondEvent], nextSyncToken: "exampleSyncToken" },
        JSON_HEADERS
      );

    const { result } = await invoke(listEvents, { ...params, fetchAll: true });

    expect(result.data).toEqual(
      expectedOutput(
        {
          items: [eventResource, secondEvent],
          nextSyncToken: "exampleSyncToken",
        },
        `${path}?maxResults=250&pageToken=page2`
      )
    );
    expectNoRequestConfig(result);
    expect(scope.isDone()).toBe(true);
  });

  test("rejects when the calendar does not exist", async () => {
    apiScope().get(path).query(true).reply(404, notFoundError, JSON_HEADERS);

    await expect(invoke(listEvents, params)).rejects.toThrow("Not Found");
  });
});
