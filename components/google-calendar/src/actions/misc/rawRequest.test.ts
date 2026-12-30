import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import {
  apiScope,
  connection,
  JSON_HEADERS,
  notFoundError,
} from "../../testHelpers";
import { rawRequest } from "./rawRequest";

beforeAll(() => nock.disableNetConnect());
afterAll(() => nock.enableNetConnect());
afterEach(() => nock.cleanAll());

const baseParams = {
  connection,
  url: "/colors",
  method: "GET",
  data: "",
  formData: [],
  fileData: {},
  fileDataFileNames: {},
  queryParams: [],
  headers: [],
  responseType: "json",
  timeout: 0,
  debugRequest: false,
  retryDelayMS: 0,
  retryAllErrors: false,
  maxRetries: 0,
  useExponentialBackoff: false,
};

describe("rawRequest", () => {
  test("sends the request to the Calendar base URL with the access token", async () => {
    const scope = apiScope()
      .get("/calendar/v3/colors")
      .reply(200, { kind: "calendar#colors" }, JSON_HEADERS);

    const { result } = await invoke(rawRequest, baseParams as never);

    expect(result).toEqual({ data: { kind: "calendar#colors" } });
    expect(scope.isDone()).toBe(true);
  });

  test("passes the method, body and query parameters through", async () => {
    const scope = apiScope()
      .post("/calendar/v3/calendars", { summary: "Team Calendar" })
      .query({ fields: "id" })
      .reply(200, { id: "new@group.calendar.google.com" }, JSON_HEADERS);

    const { result } = await invoke(rawRequest, {
      ...baseParams,
      url: "/calendars",
      method: "POST",
      data: JSON.stringify({ summary: "Team Calendar" }),
      queryParams: [{ key: "fields", value: "id" }],
    } as never);

    expect(result).toEqual({ data: { id: "new@group.calendar.google.com" } });
    expect(scope.isDone()).toBe(true);
  });

  test("throws the serialized API error", async () => {
    apiScope()
      .get("/calendar/v3/colors")
      .reply(404, notFoundError, JSON_HEADERS);

    await expect(invoke(rawRequest, baseParams as never)).rejects.toThrow(
      /404/
    );
  });
});
