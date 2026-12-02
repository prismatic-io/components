import { invoke } from "@prismatic-io/spectral/dist/testing";
import { getUserExamplePayload } from "../../examplePayloads";
import {
  API_PATH,
  connection,
  graphError,
  mockGraph,
  resetNock,
} from "../../testHelpers";
import { getUser } from "./getUser";

const USER_ID = getUserExamplePayload.data.id;

describe("getUser", () => {
  afterEach(resetNock);

  test("happy path returns the user", async () => {
    const scope = mockGraph()
      .get(`${API_PATH}/users/${USER_ID}`)
      .query({ $select: "displayName,mail" })
      .reply(200, getUserExamplePayload.data);
    const { result } = await invoke(getUser, {
      connection,
      userId: USER_ID,
      $select: "displayName,mail",
    });
    expect(result).toEqual(getUserExamplePayload);
    expect(scope.isDone()).toBe(true);
  });

  test("error path surfaces the failure", async () => {
    mockGraph().get(`${API_PATH}/users/${USER_ID}`).reply(404, graphError);
    await expect(
      invoke(getUser, { connection, userId: USER_ID, $select: undefined }),
    ).rejects.toThrow();
  });

  test("omits $select from the query when left blank", async () => {
    const scope = mockGraph()
      .get((path) => path === `${API_PATH}/users/${USER_ID}`)
      .reply(200, getUserExamplePayload.data);
    await invoke(getUser, { connection, userId: USER_ID, $select: undefined });
    expect(scope.isDone()).toBe(true);
  });

  test("sends an ID holding a quote, a hash and a question mark without encoding it, so the path ends at the hash (current behavior)", async () => {
    const scope = mockGraph()
      .get((path) => path === `${API_PATH}/users/O'Brien%20`)
      .reply(200, getUserExamplePayload.data);
    await invoke(getUser, {
      connection,
      userId: "O'Brien #1?",
      $select: undefined,
    });
    expect(scope.isDone()).toBe(true);
  });
});
