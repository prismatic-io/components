import { util } from "@prismatic-io/spectral";
import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { API_VERSION_HEADER } from "../../constants";
import { getTicketExamplePayload } from "../../examplePayloads/tickets";
import { BASE } from "../../testHelpers";
import { rawRequest } from "./rawRequest";

const params = (apiVersion: string, region = "") => ({
  connection: createConnection(accessTokenAuth, {
    accessToken: "test-token",
    apiVersion,
    region,
  }),
  url: "/tickets/773",
  method: "GET",
  data: undefined,
  formData: [],
  fileData: [],
  fileDataFileNames: {},
  queryParams: [],
  headers: [],
  responseType: "json" as const,
  timeout: 0,
  debugRequest: false,
  retryDelayMS: 0,
  retryAllErrors: false,
  maxRetries: 0,
  useExponentialBackoff: false,
});

describe("rawRequest", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("forwards the request with auth and version headers and returns the response body", async () => {
    const scope = nock(BASE, {
      reqheaders: {
        Authorization: "Bearer test-token",
        [API_VERSION_HEADER]: "2.15",
      },
    })
      .get("/tickets/773")
      .reply(200, getTicketExamplePayload.data);

    const { result } = await invoke(rawRequest, params("2.15"));

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: getTicketExamplePayload.data });
  });

  test("sends no Intercom-Version header when the API version is blank", async () => {
    const scope = nock(BASE, {
      reqheaders: { Authorization: "Bearer test-token" },
      badheaders: [API_VERSION_HEADER],
    })
      .get("/tickets/773")
      .reply(200, getTicketExamplePayload.data);

    await invoke(rawRequest, params(""));

    expect(scope.isDone()).toBe(true);
  });

  test("an Intercom-Version entry in Headers wins over the connection's API Version", async () => {
    const scope = nock(BASE, {
      reqheaders: { [API_VERSION_HEADER]: "2.14" },
    })
      .get("/tickets/773")
      .reply(200, getTicketExamplePayload.data);

    await invoke(rawRequest, {
      ...params("2.15"),
      headers: [{ key: "intercom-VERSION", value: "2.14" }],
    });

    expect(scope.isDone()).toBe(true);
  });

  test("a blank Intercom-Version entry in Headers keeps the connection's API Version", async () => {
    const scope = nock(BASE, {
      reqheaders: { [API_VERSION_HEADER]: "2.15" },
    })
      .get("/tickets/773")
      .reply(200, getTicketExamplePayload.data);

    await invoke(rawRequest, {
      ...params("2.15"),
      headers: [{ key: API_VERSION_HEADER, value: "  " }],
    });

    expect(scope.isDone()).toBe(true);
  });

  test("a blank Intercom-Version entry sends no version header when the connection has none", async () => {
    const scope = nock(BASE, { badheaders: [API_VERSION_HEADER] })
      .get("/tickets/773")
      .reply(200, getTicketExamplePayload.data);

    await invoke(rawRequest, {
      ...params(""),
      headers: [{ key: API_VERSION_HEADER, value: "" }],
    });

    expect(scope.isDone()).toBe(true);
  });

  test("sends the request when Headers, Form Data and File Data are not supplied", async () => {
    const scope = nock(BASE, {
      reqheaders: {
        Authorization: "Bearer test-token",
        [API_VERSION_HEADER]: "2.15",
      },
    })
      .get("/tickets/773")
      .reply(200, getTicketExamplePayload.data);
    const {
      headers: _headers,
      formData: _formData,
      fileData: _fileData,
      ...withoutLists
    } = params("2.15");

    const { result } = await invoke(
      rawRequest,
      withoutLists as ReturnType<typeof params>,
    );

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: getTicketExamplePayload.data });
  });

  test("sends a multipart request when Form Data is set", async () => {
    const sent: { contentType: string } = { contentType: "" };
    const scope = nock(BASE, {
      reqheaders: {
        "content-type": (value) => {
          sent.contentType = util.types.toString(value);
          return true;
        },
      },
    })
      .post("/tickets/773")
      .reply(200, getTicketExamplePayload.data);

    await invoke(rawRequest, {
      ...params(""),
      method: "POST",
      formData: [{ key: "note", value: "hello" }],
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.contentType.startsWith("multipart/form-data")).toBe(true);
    expect(sent.contentType).not.toContain("application/json");
  });

  test("sends a JSON content type when there is no form data", async () => {
    const scope = nock(BASE, {
      reqheaders: { "content-type": "application/json" },
    })
      .post("/tickets/773", { note: "hello" })
      .reply(200, getTicketExamplePayload.data);

    await invoke(rawRequest, {
      ...params(""),
      method: "POST",
      data: { note: "hello" },
    });

    expect(scope.isDone()).toBe(true);
  });

  test("sends the request to the EU host when the connection's region is eu", async () => {
    const scope = nock("https://api.eu.intercom.io")
      .get("/tickets/773")
      .reply(200, getTicketExamplePayload.data);

    const { result } = await invoke(rawRequest, params("", "eu"));

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: getTicketExamplePayload.data });
  });
});
