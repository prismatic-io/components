import { invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { createDocumentExamplePayload } from "../../examplePayloads";
import {
  AUTH_HEADERS,
  connection,
  DOCS_HOST,
  NOT_FOUND_ERROR,
} from "../../testHelpers";
import { createDocument } from "./createDocument";

describe("createDocument", () => {
  afterEach(() => nock.cleanAll());

  test("posts the title and returns the document under data", async () => {
    const scope = nock(DOCS_HOST, { reqheaders: AUTH_HEADERS })
      .post("/v1/documents", { title: "Quarterly Report Q1 2026" })
      .reply(200, createDocumentExamplePayload.data);

    const { result } = await invoke(createDocument, {
      googleConnection: connection,
      title: "Quarterly Report Q1 2026",
    });

    expect(result).toEqual(createDocumentExamplePayload);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an API error with the vendor message", async () => {
    nock(DOCS_HOST).post("/v1/documents").reply(404, NOT_FOUND_ERROR);

    await expect(
      invoke(createDocument, {
        googleConnection: connection,
        title: "Quarterly Report Q1 2026",
      }),
    ).rejects.toThrow(NOT_FOUND_ERROR.error.message);
  });

  test("reports a failed create without the title it sent", async () => {
    nock(DOCS_HOST).post("/v1/documents").reply(404, NOT_FOUND_ERROR);

    await expect(
      invoke(createDocument, {
        googleConnection: connection,
        title: "CUSTOMER-TITLE",
      }),
    ).rejects.not.toThrow("CUSTOMER-TITLE");
  });
});
