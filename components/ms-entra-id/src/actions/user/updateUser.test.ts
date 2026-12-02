import { invoke } from "@prismatic-io/spectral/dist/testing";
import { SUCCESS_RESPONSE } from "../../constants";
import { getUserExamplePayload } from "../../examplePayloads";
import {
  API_PATH,
  connection,
  graphError,
  mockGraph,
  resetNock,
} from "../../testHelpers";
import { updateUser } from "./updateUser";

const USER_ID = getUserExamplePayload.data.id;

const userFields = {
  accountEnabled: undefined,
  displayName: "Adele Vance",
  userPrincipalName: "AdeleV",
  domain: "contoso.com",
  givenName: undefined,
  surname: undefined,
  jobTitle: "Retail Manager",
};

describe("updateUser", () => {
  afterEach(resetNock);

  test("happy path patches the user and returns the success response on 204", async () => {
    const scope = mockGraph()
      .patch(`${API_PATH}/users/${USER_ID}`, {
        displayName: "Adele Vance",
        userPrincipalName: "AdeleV@contoso.com",
        jobTitle: "Retail Manager",
      })
      .reply(204);
    const { result } = await invoke(updateUser, {
      connection,
      userId: USER_ID,
      userFields,
      additionalProperties: undefined,
    });
    expect(result).toEqual({ data: SUCCESS_RESPONSE });
    expect(scope.isDone()).toBe(true);
  });

  test("throws before any request when only one of Domain and User Principal Name is set", async () => {
    await expect(
      invoke(updateUser, {
        connection,
        userId: USER_ID,
        userFields: { ...userFields, domain: "" },
        additionalProperties: undefined,
      }),
    ).rejects.toThrow(
      "'Domain' and 'User Principal Name' inputs must be provided together.",
    );
  });

  test("error path surfaces the failure", async () => {
    mockGraph().patch(`${API_PATH}/users/${USER_ID}`).reply(404, graphError);
    await expect(
      invoke(updateUser, {
        connection,
        userId: USER_ID,
        userFields,
        additionalProperties: undefined,
      }),
    ).rejects.toThrow();
  });

  test("omits every optional input from the body when left blank", async () => {
    const scope = mockGraph()
      .patch(`${API_PATH}/users/${USER_ID}`, {})
      .reply(204);
    await invoke(updateUser, {
      connection,
      userId: USER_ID,
      userFields: {
        accountEnabled: undefined,
        displayName: undefined,
        userPrincipalName: undefined,
        domain: undefined,
        givenName: undefined,
        surname: undefined,
        jobTitle: undefined,
      },
      additionalProperties: undefined,
    });
    expect(scope.isDone()).toBe(true);
  });

  test("sends an ID holding a quote, a hash and a question mark without encoding it, so the path ends at the hash (current behavior)", async () => {
    const scope = mockGraph()
      .patch((path) => path === `${API_PATH}/users/O'Brien%20`)
      .reply(204);
    await invoke(updateUser, {
      connection,
      userId: "O'Brien #1?",
      userFields,
      additionalProperties: undefined,
    });
    expect(scope.isDone()).toBe(true);
  });
});
