import {
  createConnection,
  invokeDataSource,
} from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../connections";
import {
  listTagsExamplePayload,
  selectTagExamplePayload,
} from "../examplePayloads/tags";
import { BASE } from "../testHelpers";
import { selectTag } from "./selectTag";

const connection = createConnection(accessTokenAuth, {
  accessToken: "test-token",
});

describe("selectTag", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("maps every tag to its name and ID", async () => {
    const scope = nock(BASE)
      .get("/tags")
      .reply(200, listTagsExamplePayload.data);

    const { result } = await invokeDataSource(selectTag, { connection });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual(selectTagExamplePayload.result);
  });

  test("returns an empty list when there are no tags", async () => {
    nock(BASE)
      .get("/tags")
      .reply(200, { ...listTagsExamplePayload.data, data: [] });

    const { result } = await invokeDataSource(selectTag, { connection });

    expect(result).toEqual([]);
  });

  test("returns an empty list when the response has no data array", async () => {
    nock(BASE).get("/tags").reply(200, { type: "list" });

    const { result } = await invokeDataSource(selectTag, { connection });

    expect(result).toEqual([]);
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .get("/tags")
      .reply(401, {
        type: "error.list",
        errors: [{ code: "unauthorized", message: "Access Token Invalid" }],
      });

    await expect(invokeDataSource(selectTag, { connection })).rejects.toThrow();
  });
});
