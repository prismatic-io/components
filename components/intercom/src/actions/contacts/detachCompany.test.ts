import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { detachCompanyExamplePayload } from "../../examplePayloads/contacts";
import { BASE } from "../../testHelpers";
import { detachCompany } from "./detachCompany";

const params = {
  connection: createConnection(accessTokenAuth, { accessToken: "test-token" }),
  id: "667d60a98a68186f43bafdb9",
  companyId: "531ee472cce572a6ec000006",
};

describe("detachCompany", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("detaches the company from the contact and returns the response data", async () => {
    const scope = nock(BASE)
      .delete(
        "/contacts/667d60a98a68186f43bafdb9/companies/531ee472cce572a6ec000006",
      )
      .reply(200, detachCompanyExamplePayload.data);

    const { result } = await invoke(detachCompany, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: detachCompanyExamplePayload.data });
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .delete(
        "/contacts/667d60a98a68186f43bafdb9/companies/531ee472cce572a6ec000006",
      )
      .reply(404, {
        type: "error.list",
        errors: [{ code: "not_found", message: "Resource Not Found" }],
      });

    await expect(invoke(detachCompany, params)).rejects.toThrow();
  });

  test("encodes the ID in the path", async () => {
    const scope = nock(BASE)
      .delete((uri) => uri.startsWith("/contacts/O'Brien%20%231%3F"))
      .reply(200, detachCompanyExamplePayload.data);

    await invoke(detachCompany, { ...params, id: "O'Brien #1?" });

    expect(scope.isDone()).toBe(true);
  });
});
