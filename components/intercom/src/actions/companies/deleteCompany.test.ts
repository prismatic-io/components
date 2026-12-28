import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { deleteCompanyExamplePayload } from "../../examplePayloads/companies";
import { BASE } from "../../testHelpers";
import { deleteCompany } from "./deleteCompany";

const params = {
  connection: createConnection(accessTokenAuth, { accessToken: "test-token" }),
  id: "5ba682d23d7cf92bef87bfd4",
};

describe("deleteCompany", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("deletes the company by ID and returns the response data", async () => {
    const scope = nock(BASE)
      .delete("/companies/5ba682d23d7cf92bef87bfd4")
      .reply(200, deleteCompanyExamplePayload.data);

    const { result } = await invoke(deleteCompany, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: deleteCompanyExamplePayload.data });
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .delete("/companies/5ba682d23d7cf92bef87bfd4")
      .reply(404, {
        type: "error.list",
        errors: [{ code: "not_found", message: "Resource Not Found" }],
      });

    await expect(invoke(deleteCompany, params)).rejects.toThrow();
  });

  test("encodes the ID in the path", async () => {
    const scope = nock(BASE)
      .delete((uri) => uri.startsWith("/companies/O'Brien%20%231%3F"))
      .reply(200, deleteCompanyExamplePayload.data);

    await invoke(deleteCompany, { ...params, id: "O'Brien #1?" });

    expect(scope.isDone()).toBe(true);
  });
});
