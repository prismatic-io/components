import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { updateTagExamplePayload } from "../../examplePayloads/tags";
import { BASE } from "../../testHelpers";
import { updateTag } from "./updateTag";

const connection = createConnection(accessTokenAuth, {
  accessToken: "test-token",
});

describe("updateTag", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("posts the tag ID and new name and returns the response data", async () => {
    let body: Record<string, unknown> = {};
    const scope = nock(BASE)
      .post("/tags", (sent) => {
        body = sent;
        return true;
      })
      .reply(200, updateTagExamplePayload.data);

    const { result } = await invoke(updateTag, {
      connection,
      id: "17513",
      name: "independent",
    });

    expect(scope.isDone()).toBe(true);
    expect(body).toEqual({ id: "17513", name: "independent" });
    expect(result).toEqual({ data: updateTagExamplePayload.data });
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .post("/tags")
      .reply(401, {
        type: "error.list",
        errors: [{ code: "unauthorized", message: "Access Token Invalid" }],
      });

    await expect(
      invoke(updateTag, { connection, id: "17513", name: "independent" }),
    ).rejects.toThrow();
  });
});
