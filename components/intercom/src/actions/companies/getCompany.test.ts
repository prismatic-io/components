import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { getCompanyExamplePayload } from "../../examplePayloads/companies";
import { BASE } from "../../testHelpers";
import { getCompany } from "./getCompany";

const params = {
  connection: createConnection(accessTokenAuth, { accessToken: "test-token" }),
  id: "531ee472cce572a6ec000006",
};

describe("getCompany", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("gets the company by ID and returns the response data", async () => {
    const scope = nock(BASE)
      .get("/companies/531ee472cce572a6ec000006")
      .reply(200, getCompanyExamplePayload.data);

    const { result } = await invoke(getCompany, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: getCompanyExamplePayload.data });
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .get("/companies/531ee472cce572a6ec000006")
      .reply(404, {
        type: "error.list",
        errors: [{ code: "not_found", message: "Resource Not Found" }],
      });

    await expect(invoke(getCompany, params)).rejects.toThrow();
  });

  test("encodes the ID in the path", async () => {
    const scope = nock(BASE)
      .get((uri) => uri.startsWith("/companies/O'Brien%20%231%3F"))
      .reply(200, getCompanyExamplePayload.data);

    await invoke(getCompany, { ...params, id: "O'Brien #1?" });

    expect(scope.isDone()).toBe(true);
  });
});
