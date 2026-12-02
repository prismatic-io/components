import { invoke } from "@prismatic-io/spectral/dist/testing";
import { getApplicationExamplePayload } from "../../examplePayloads";
import {
  API_PATH,
  connection,
  graphError,
  mockGraph,
  resetNock,
} from "../../testHelpers";
import { getApplication } from "./getApplication";

const APPLICATION_ID = getApplicationExamplePayload.data.id;

describe("getApplication", () => {
  afterEach(resetNock);

  test("happy path returns the application", async () => {
    mockGraph()
      .get(`${API_PATH}/applications/${APPLICATION_ID}`)
      .reply(200, getApplicationExamplePayload.data);
    const { result } = await invoke(getApplication, {
      connection,
      applicationObjectId: APPLICATION_ID,
    });
    expect(result).toEqual(getApplicationExamplePayload);
  });

  test("error path surfaces the failure", async () => {
    mockGraph()
      .get(`${API_PATH}/applications/${APPLICATION_ID}`)
      .reply(404, graphError);
    await expect(
      invoke(getApplication, {
        connection,
        applicationObjectId: APPLICATION_ID,
      }),
    ).rejects.toThrow();
  });

  test("sends an ID holding a quote, a hash and a question mark without encoding it, so the path ends at the hash (current behavior)", async () => {
    const scope = mockGraph()
      .get((path) => path === `${API_PATH}/applications/O'Brien%20`)
      .reply(200, getApplicationExamplePayload.data);
    await invoke(getApplication, {
      connection,
      applicationObjectId: "O'Brien #1?",
    });
    expect(scope.isDone()).toBe(true);
  });
});
