import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { ciscoCatalystCenterBasicAuth } from "../../connections/ciscoCatalystCenterBasicAuth";
import {
  AUTH_TOKEN_HEADER,
  AUTH_TOKEN_PATH,
  INTENT_API_BASE,
} from "../../constants";
import { rawRequestExamplePayload } from "../../examplePayloads/misc";
import {
  catalystFixture,
  TEST_PASSWORD,
  TEST_TOKEN,
  TEST_USERNAME,
  withToken,
} from "../../testHelpers";
import { rawRequest } from "./rawRequest";

describe("rawRequest", () => {
  afterEach(() => nock.cleanAll());

  test("forwards the method, path, query, and headers and returns the response untouched", async () => {
    const { connection, scope } = catalystFixture();
    withToken(scope.get(`${INTENT_API_BASE}/network-device`))
      .query({ hostname: "border-router-01" })
      .matchHeader("x-request-source", "prismatic-test")
      .reply(200, rawRequestExamplePayload.data);

    const { result } = await invoke(rawRequest, {
      connection,
      method: "GET",
      url: `${INTENT_API_BASE}/network-device`,
      data: undefined,
      formData: [],
      fileData: [],
      fileDataFileNames: undefined,
      queryParams: [{ key: "hostname", value: "border-router-01" }],
      headers: [{ key: "x-request-source", value: "prismatic-test" }],
      responseType: "json",
      timeout: 0,
      retryDelayMS: 0,
      retryAllErrors: false,
      maxRetries: 0,
      useExponentialBackoff: false,
    });

    expect(result.data).toEqual(rawRequestExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  const baseInputs = {
    method: "POST" as const,
    url: `${INTENT_API_BASE}/file/upload`,
    data: undefined,
    formData: [] as { key: string; value: string }[],
    fileData: [],
    fileDataFileNames: undefined,
    queryParams: [],
    headers: [] as { key: string; value: string }[],
    responseType: "json" as const,
    timeout: 0,
    retryDelayMS: 0,
    retryAllErrors: false,
    maxRetries: 0,
    useExponentialBackoff: false,
  };

  test("sends form data as multipart with its boundary, not as JSON", async () => {
    const received: { contentType?: string; token?: string; body: Buffer[] } = {
      body: [],
    };
    const server = createServer((req, res) => {
      const chunks: Buffer[] = [];
      req.on("data", (chunk: Buffer) => chunks.push(chunk));
      req.on("end", () => {
        res.setHeader("Content-Type", "application/json");
        if (req.url === AUTH_TOKEN_PATH) {
          res.end(JSON.stringify({ Token: TEST_TOKEN }));
          return;
        }
        received.contentType = req.headers["content-type"];
        received.token = req.headers[AUTH_TOKEN_HEADER.toLowerCase()] as string;
        received.body = chunks;
        res.end(JSON.stringify({ ok: true }));
      });
    });
    await new Promise<void>((resolve) =>
      server.listen(0, "127.0.0.1", resolve),
    );
    const { port } = server.address() as AddressInfo;

    try {
      const connection = createConnection(ciscoCatalystCenterBasicAuth, {
        baseUrl: `http://127.0.0.1:${port}`,
        username: TEST_USERNAME,
        password: TEST_PASSWORD,
      });
      const bytes = Buffer.from([0xff, 0xfe, 0x41]);

      await invoke(rawRequest, {
        ...baseInputs,
        connection,
        formData: [
          { key: "description", value: "Campus config" },
          { key: "image", value: bytes as unknown as string },
        ],
      });

      expect(received.contentType).toMatch(/^multipart\/form-data; boundary=/);
      expect(received.token).toBe(TEST_TOKEN);
      const body = Buffer.concat(received.body);
      expect(body.toString("latin1")).toContain(
        'Content-Disposition: form-data; name="description"\r\n\r\nCampus config',
      );
      expect(body.toString("latin1")).toContain(
        'Content-Disposition: form-data; name="image"\r\nContent-Type: application/octet-stream\r\n\r\n',
      );
      expect(body.includes(bytes)).toBe(true);
    } finally {
      await new Promise((resolve) => server.close(resolve));
    }
  });

  test("keeps the caller's Content-Type and still sends the session token", async () => {
    const { connection, scope } = catalystFixture();
    withToken(scope.post(`${INTENT_API_BASE}/file/upload`))
      .matchHeader("content-type", "text/plain")
      .reply(200, { ok: true });

    await invoke(rawRequest, {
      ...baseInputs,
      connection,
      data: "plain body",
      headers: [{ key: "Content-Type", value: "text/plain" }],
    });

    expect(scope.isDone()).toBe(true);
  });

  test("sends a string body as form-urlencoded unless the caller sets a Content-Type", async () => {
    const { connection, scope } = catalystFixture();
    let contentType: string | undefined;
    let body = "";
    withToken(scope.post(`${INTENT_API_BASE}/file/upload`)).reply(
      200,
      function (_uri, requestBody) {
        contentType = this.req.headers["content-type"] as string | undefined;
        body = String(requestBody);
        return { ok: true };
      },
    );

    await invoke(rawRequest, {
      ...baseInputs,
      connection,
      data: '{"name":"core-01"}',
    });

    expect(contentType).toBe("application/x-www-form-urlencoded");
    expect(body).toBe('{"name":"core-01"}');
    expect(scope.isDone()).toBe(true);
  });
});
