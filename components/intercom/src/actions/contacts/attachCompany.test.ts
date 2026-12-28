import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { attachCompanyExamplePayload } from "../../examplePayloads/contacts";
import { BASE } from "../../testHelpers";
import { attachCompany } from "./attachCompany";

const params = {
  connection: createConnection(accessTokenAuth, { accessToken: "test-token" }),
  id: "667d60a98a68186f43bafdb9",
  companyId: "531ee472cce572a6ec000006",
};

describe("attachCompany", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("attaches the company to the contact and returns the response data", async () => {
    let body: Record<string, unknown> = {};
    const scope = nock(BASE)
      .post("/contacts/667d60a98a68186f43bafdb9/companies", (sent) => {
        body = sent;
        return true;
      })
      .reply(200, attachCompanyExamplePayload.data);

    const { result } = await invoke(attachCompany, params);

    expect(scope.isDone()).toBe(true);
    expect(body).toEqual({ id: params.companyId });
    expect(result).toEqual({ data: attachCompanyExamplePayload.data });
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .post("/contacts/667d60a98a68186f43bafdb9/companies")
      .reply(404, {
        type: "error.list",
        errors: [{ code: "not_found", message: "Resource Not Found" }],
      });

    await expect(invoke(attachCompany, params)).rejects.toThrow();
  });

  test("encodes the ID in the path", async () => {
    const scope = nock(BASE)
      .post((uri) => uri.startsWith("/contacts/O'Brien%20%231%3F"))
      .reply(200, attachCompanyExamplePayload.data);

    await invoke(attachCompany, { ...params, id: "O'Brien #1?" });

    expect(scope.isDone()).toBe(true);
  });
});
