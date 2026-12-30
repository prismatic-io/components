import { createConnection } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { googleConnection } from "./connections";

export const API_HOST = "https://www.googleapis.com";
export const ACCESS_TOKEN = "test-access-token";
export const CALENDAR_ID = "primary";
export const EVENT_ID = "20260101_q8ue475rr4p7opsd4c0lr7g5pg";
export const FREE_TEXT_ID = "O'Brien #1?";
export const ENCODED_FREE_TEXT_ID = "O%27Brien%20%231%3F";
export const JSON_HEADERS = {
  "content-type": "application/json; charset=UTF-8",
};

export const connection = createConnection(
  googleConnection,
  { clientId: "test-client-id", clientSecret: "test-client-secret" },
  { access_token: ACCESS_TOKEN }
);

export const calendarResource = {
  kind: "calendar#calendar",
  etag: '"exampleEtag"',
  id: "example@group.calendar.google.com",
  summary: "Team Calendar",
  description: "Shared team calendar",
  timeZone: "America/Chicago",
};

export const calendarListEntry = {
  kind: "calendar#calendarListEntry",
  etag: '"exampleEtag"',
  id: "example@group.calendar.google.com",
  summary: "Team Calendar",
  timeZone: "America/Chicago",
  accessRole: "owner",
};

export const eventResource = {
  kind: "calendar#event",
  etag: '"exampleEtag"',
  id: EVENT_ID,
  status: "confirmed",
  summary: "Team Standup Meeting",
  description: "Discuss sprint progress and blockers",
  start: { dateTime: "2026-05-28T17:00:00-07:00", timeZone: "America/Chicago" },
  end: { dateTime: "2026-05-28T19:00:00-07:00", timeZone: "America/Chicago" },
};

export const notFoundError = {
  error: {
    code: 404,
    message: "Not Found",
    errors: [{ domain: "global", reason: "notFound", message: "Not Found" }],
  },
};

export const apiScope = () =>
  nock(API_HOST, {
    reqheaders: { authorization: `Bearer ${ACCESS_TOKEN}` },
  });

export const expectedOutput = (data: unknown, path: string) => ({
  data,
  headers: JSON_HEADERS,
  status: 200,
  statusText: expect.any(String),
  request: { responseURL: `${API_HOST}${path}` },
});

export const expectedEmptyOutput = (path: string) => ({
  data: "",
  headers: {},
  status: 204,
  statusText: expect.any(String),
  request: { responseURL: `${API_HOST}${path}` },
});

export const expectNoRequestConfig = (result: unknown) => {
  expect(result).not.toHaveProperty("data.config");
  expect(JSON.stringify(result)).not.toContain(ACCESS_TOKEN);
};

type CleanableAction = {
  inputs: Record<string, { clean?: (value: unknown) => unknown }>;
};

export const cleanParams = <TParams extends Record<string, unknown>>(
  { inputs }: CleanableAction,
  params: TParams
): TParams =>
  Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      const clean = inputs[key]?.clean;
      return [key, clean ? clean(value) : value];
    })
  ) as TParams;
