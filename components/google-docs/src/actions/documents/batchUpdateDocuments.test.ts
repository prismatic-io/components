import { invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { batchUpdateDocumentsExamplePayload } from "../../examplePayloads";
import {
  AUTH_HEADERS,
  connection,
  DOCS_HOST,
  NOT_FOUND_ERROR,
} from "../../testHelpers";
import { cleanString, toOptionalObject } from "../../inputs/common";
import { batchUpdateDocuments } from "./batchUpdateDocuments";

const REQUESTS = [{ insertText: { location: { index: 1 }, text: "Example" } }];

describe("batchUpdateDocuments", () => {
  afterEach(() => nock.cleanAll());

  test("posts the parsed requests and write control and returns the response under data", async () => {
    const scope = nock(DOCS_HOST, { reqheaders: AUTH_HEADERS })
      .post("/v1/documents/doc-1:batchUpdate", {
        requests: REQUESTS,
        writeControl: {
          requiredRevisionId: "revision-1",
          targetRevisionId: "revision-2",
        },
      })
      .reply(200, batchUpdateDocumentsExamplePayload.data);

    const { result } = await invoke(batchUpdateDocuments, {
      googleConnection: connection,
      documentId: "doc-1",
      requests: toOptionalObject(JSON.stringify(REQUESTS)),
      requiredRevisionId: "revision-1",
      targetRevisionId: "revision-2",
    });

    expect(result).toEqual(batchUpdateDocumentsExamplePayload);
    expect(scope.isDone()).toBe(true);
  });

  test("sends no requests key and no write control when the optional inputs are omitted", async () => {
    const scope = nock(DOCS_HOST)
      .post("/v1/documents/doc-1:batchUpdate", {})
      .reply(200, batchUpdateDocumentsExamplePayload.data);

    await invoke(batchUpdateDocuments, {
      googleConnection: connection,
      documentId: "doc-1",
      requests: toOptionalObject(""),
      requiredRevisionId: undefined,
      targetRevisionId: undefined,
    });

    expect(scope.isDone()).toBe(true);
  });

  test("sends only the revision ID that is filled in", async () => {
    const scope = nock(DOCS_HOST)
      .post("/v1/documents/doc-1:batchUpdate", {
        requests: REQUESTS,
        writeControl: { targetRevisionId: "revision-2" },
      })
      .reply(200, batchUpdateDocumentsExamplePayload.data);

    await invoke(batchUpdateDocuments, {
      googleConnection: connection,
      documentId: "doc-1",
      requests: toOptionalObject(JSON.stringify(REQUESTS)),
      requiredRevisionId: cleanString(""),
      targetRevisionId: "revision-2",
    });

    expect(scope.isDone()).toBe(true);
  });

  test("accepts requests passed as an array from an earlier step", async () => {
    const scope = nock(DOCS_HOST)
      .post("/v1/documents/doc-1:batchUpdate", { requests: REQUESTS })
      .reply(200, batchUpdateDocumentsExamplePayload.data);

    await invoke(batchUpdateDocuments, {
      googleConnection: connection,
      documentId: "doc-1",
      requests: toOptionalObject(REQUESTS),
      requiredRevisionId: undefined,
      targetRevisionId: undefined,
    });

    expect(scope.isDone()).toBe(true);
  });

  test("reports a failed update without the content it tried to write", async () => {
    nock(DOCS_HOST)
      .post("/v1/documents/doc-1:batchUpdate")
      .reply(400, {
        error: { code: 400, message: "Invalid requests[0].insertText" },
      });

    const failure = invoke(batchUpdateDocuments, {
      googleConnection: connection,
      documentId: "doc-1",
      requests: [
        { insertText: { location: { index: 1 }, text: "CUSTOMER-CONTENT" } },
      ],
      requiredRevisionId: undefined,
      targetRevisionId: undefined,
    });

    await expect(failure).rejects.toThrow("Invalid requests[0].insertText");
    await expect(failure).rejects.toThrow("/v1/documents/doc-1:batchUpdate");
    await expect(failure).rejects.not.toThrow("CUSTOMER-CONTENT");
  });

  test("rejects requests that are valid JSON but not an array", async () => {
    const scope = nock(DOCS_HOST)
      .post("/v1/documents/doc-1:batchUpdate")
      .reply(200, batchUpdateDocumentsExamplePayload.data);

    await expect(
      invoke(batchUpdateDocuments, {
        googleConnection: connection,
        documentId: "doc-1",
        requests: toOptionalObject('{"insertText":{}}'),
        requiredRevisionId: undefined,
        targetRevisionId: undefined,
      }),
    ).rejects.toThrow("Requests input must be a valid JSON array.");
    expect(scope.isDone()).toBe(false);
  });

  test("encodes the document ID in the URL path", async () => {
    const scope = nock(DOCS_HOST)
      .post("/v1/documents/O%27Brien%20%231%3F:batchUpdate")
      .reply(200, batchUpdateDocumentsExamplePayload.data);

    await invoke(batchUpdateDocuments, {
      googleConnection: connection,
      documentId: "O'Brien #1?",
      requests: toOptionalObject(JSON.stringify(REQUESTS)),
      requiredRevisionId: undefined,
      targetRevisionId: undefined,
    });

    expect(scope.isDone()).toBe(true);
  });

  test("rejects requests that are not valid JSON before sending anything", async () => {
    const scope = nock(DOCS_HOST)
      .post("/v1/documents/doc-1:batchUpdate")
      .reply(200, batchUpdateDocumentsExamplePayload.data);

    await expect(
      invoke(batchUpdateDocuments, {
        googleConnection: connection,
        documentId: "doc-1",
        requests: toOptionalObject("{not json"),
        requiredRevisionId: undefined,
        targetRevisionId: undefined,
      }),
    ).rejects.toThrow("Requests input must be a valid JSON array.");
    expect(scope.isDone()).toBe(false);
  });

  test("surfaces an API error with the vendor message", async () => {
    nock(DOCS_HOST)
      .post("/v1/documents/doc-1:batchUpdate")
      .reply(404, NOT_FOUND_ERROR);

    await expect(
      invoke(batchUpdateDocuments, {
        googleConnection: connection,
        documentId: "doc-1",
        requests: toOptionalObject(JSON.stringify(REQUESTS)),
        requiredRevisionId: undefined,
        targetRevisionId: undefined,
      }),
    ).rejects.toThrow(NOT_FOUND_ERROR.error.message);
  });
});
