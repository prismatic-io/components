import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import {
  apiScope,
  calendarListEntry,
  connection,
  expectedOutput,
  expectNoRequestConfig,
  JSON_HEADERS,
  notFoundError,
} from "../../testHelpers";
import { listCalendar } from "./listCalendar";

beforeAll(() => nock.disableNetConnect());
afterAll(() => nock.enableNetConnect());
afterEach(() => nock.cleanAll());

const path = "/calendar/v3/users/me/calendarList";
const secondEntry = {
  ...calendarListEntry,
  id: "second@group.calendar.google.com",
};

describe("listCalendar", () => {
  test("returns one page without the request config", async () => {
    const body = { kind: "calendar#calendarList", items: [calendarListEntry] };
    const scope = apiScope()
      .get(path)
      .query({ pageToken: "examplePageToken", maxResults: "10" })
      .reply(200, body, JSON_HEADERS);

    const { result } = await invoke(listCalendar, {
      connection,
      fetchAll: false,
      pageToken: "examplePageToken",
      maxResults: 10,
    });

    expect(result.data).toEqual(
      expectedOutput(body, `${path}?pageToken=examplePageToken&maxResults=10`)
    );
    expectNoRequestConfig(result);
    expect(scope.isDone()).toBe(true);
  });

  test("sends no query when the optional inputs are omitted", async () => {
    const scope = apiScope()
      .get(path)
      .query((query) => Object.keys(query).length === 0)
      .reply(200, { items: [] }, JSON_HEADERS);

    await invoke(listCalendar, {
      connection,
      fetchAll: false,
      pageToken: undefined,
      maxResults: undefined,
    });

    expect(scope.isDone()).toBe(true);
  });

  test("follows every page when Fetch All is on", async () => {
    const scope = apiScope()
      .get(path)
      .query({ maxResults: "250" })
      .reply(
        200,
        { items: [calendarListEntry], nextPageToken: "page2" },
        JSON_HEADERS
      )
      .get(path)
      .query({ pageToken: "page2", maxResults: "250" })
      .reply(200, { items: [secondEntry] }, JSON_HEADERS);

    const { result } = await invoke(listCalendar, {
      connection,
      fetchAll: true,
      pageToken: undefined,
      maxResults: undefined,
    });

    expect(result.data).toEqual(
      expectedOutput(
        { items: [calendarListEntry, secondEntry] },
        `${path}?pageToken=page2&maxResults=250`
      )
    );
    expectNoRequestConfig(result);
    expect(scope.isDone()).toBe(true);
  });

  test("rejects when the API returns an error", async () => {
    apiScope().get(path).query(true).reply(404, notFoundError, JSON_HEADERS);

    await expect(
      invoke(listCalendar, {
        connection,
        fetchAll: false,
        pageToken: undefined,
        maxResults: undefined,
      })
    ).rejects.toThrow("Not Found");
  });
});
