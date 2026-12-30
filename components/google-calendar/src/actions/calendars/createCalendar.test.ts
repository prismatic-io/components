import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import {
  apiScope,
  calendarResource,
  connection,
  expectedOutput,
  expectNoRequestConfig,
  JSON_HEADERS,
  notFoundError,
} from "../../testHelpers";
import { createCalendar } from "./createCalendar";

beforeAll(() => nock.disableNetConnect());
afterAll(() => nock.enableNetConnect());
afterEach(() => nock.cleanAll());

const path = "/calendar/v3/calendars";
const params = {
  googleConnection: connection,
  summary: "Team Calendar",
  description: "Shared team calendar",
  timeZone: "America/Chicago",
};

describe("createCalendar", () => {
  test("creates the calendar and returns it without the request config", async () => {
    const scope = apiScope()
      .post(path, {
        summary: "Team Calendar",
        timeZone: "America/Chicago",
        description: "Shared team calendar",
      })
      .reply(200, calendarResource, JSON_HEADERS);

    const { result } = await invoke(createCalendar, params);

    expect(result.data).toEqual(expectedOutput(calendarResource, path));
    expectNoRequestConfig(result);
    expect(scope.isDone()).toBe(true);
  });

  test("rejects when the API returns an error", async () => {
    apiScope().post(path).reply(404, notFoundError, JSON_HEADERS);

    await expect(invoke(createCalendar, params)).rejects.toThrow("Not Found");
  });
});
