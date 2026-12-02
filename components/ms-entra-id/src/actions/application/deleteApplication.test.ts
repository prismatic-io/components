import { invoke } from "@prismatic-io/spectral/dist/testing";
import { createApplicationExamplePayload } from "../../examplePayloads";
import {
  API_PATH,
  connection,
  graphError,
  mockGraph,
  resetNock,
} from "../../testHelpers";
import { deleteApplication } from "./deleteApplication";

const APPLICATION_ID = createApplicationExamplePayload.data.id;

describe("deleteApplication", () => {
  afterEach(resetNock);

  test("happy path returns the delete record on 204", async () => {
    const scope = mockGraph()
      .delete(`${API_PATH}/applications/${APPLICATION_ID}`)
      .reply(204);
    const { result } = await invoke(deleteApplication, {
      connection,
      applicationObjectId: APPLICATION_ID,
    });
    expect(result).toEqual({
      data: {
        success: true,
        id: APPLICATION_ID,
        message: "Application deleted successfully",
      },
    });
    expect(scope.isDone()).toBe(true);
  });

  test("error path surfaces the failure", async () => {
    mockGraph()
      .delete(`${API_PATH}/applications/${APPLICATION_ID}`)
      .reply(404, graphError);
    await expect(
      invoke(deleteApplication, {
        connection,
        applicationObjectId: APPLICATION_ID,
      }),
    ).rejects.toThrow();
  });

  test("sends an ID holding a quote, a hash and a question mark without encoding it, so the path ends at the hash (current behavior)", async () => {
    const scope = mockGraph()
      .delete((path) => path === `${API_PATH}/applications/O'Brien%20`)
      .reply(204);
    await invoke(deleteApplication, {
      connection,
      applicationObjectId: "O'Brien #1?",
    });
    expect(scope.isDone()).toBe(true);
  });
});
