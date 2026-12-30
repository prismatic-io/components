import { invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { getDocumentExamplePayload } from "../../examplePayloads";
import {
  AUTH_HEADERS,
  connection,
  connectionWithoutToken,
  DOCS_HOST,
  NOT_FOUND_ERROR,
} from "../../testHelpers";
import { cleanString } from "../../inputs/common";
import { getDocument } from "./getDocument";

describe("getDocument", () => {
  afterEach(() => nock.cleanAll());

  test("returns the document under data", async () => {
    const scope = nock(DOCS_HOST, { reqheaders: AUTH_HEADERS })
      .get("/v1/documents/doc-1")
      .query({ suggestionsViewMode: "SUGGESTIONS_INLINE" })
      .reply(200, getDocumentExamplePayload.data);

    const { result } = await invoke(getDocument, {
      googleConnection: connection,
      documentId: "doc-1",
      suggestionsViewMode: "SUGGESTIONS_INLINE",
    });

    expect(result).toEqual(getDocumentExamplePayload);
    expect(scope.isDone()).toBe(true);
  });

  test("sends no suggestions view mode when the input is left blank", async () => {
    const scope = nock(DOCS_HOST, { reqheaders: AUTH_HEADERS })
      .get("/v1/documents/doc-1")
      .query({})
      .reply(200, getDocumentExamplePayload.data);

    const { result } = await invoke(getDocument, {
      googleConnection: connection,
      documentId: "doc-1",
      suggestionsViewMode: cleanString(""),
    });

    expect(result).toEqual(getDocumentExamplePayload);
    expect(scope.isDone()).toBe(true);
  });

  test("encodes the document ID in the URL path", async () => {
    const scope = nock(DOCS_HOST)
      .get("/v1/documents/O%27Brien%20%231%3F")
      .query({ suggestionsViewMode: "DEFAULT_FOR_CURRENT_ACCESS" })
      .reply(200, getDocumentExamplePayload.data);

    await invoke(getDocument, {
      googleConnection: connection,
      documentId: "O'Brien #1?",
      suggestionsViewMode: "DEFAULT_FOR_CURRENT_ACCESS",
    });

    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an API error with the vendor message", async () => {
    nock(DOCS_HOST)
      .get("/v1/documents/doc-1")
      .query(true)
      .reply(404, NOT_FOUND_ERROR);

    await expect(
      invoke(getDocument, {
        googleConnection: connection,
        documentId: "doc-1",
        suggestionsViewMode: "DEFAULT_FOR_CURRENT_ACCESS",
      }),
    ).rejects.toThrow(NOT_FOUND_ERROR.error.message);
  });

  test("rejects a connection with no access token before sending anything", async () => {
    const scope = nock(DOCS_HOST)
      .get("/v1/documents/doc-1")
      .query(true)
      .reply(200, getDocumentExamplePayload.data);

    await expect(
      invoke(getDocument, {
        googleConnection: connectionWithoutToken,
        documentId: "doc-1",
        suggestionsViewMode: "DEFAULT_FOR_CURRENT_ACCESS",
      }),
    ).rejects.toThrow(
      "Received valid Connection type but did not find valid access token.",
    );
    expect(scope.isDone()).toBe(false);
  });
});
