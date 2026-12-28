import { cleanerFor } from "@prismatic-io/spectral/dist/serverTypes/convertComponent";
import { cleanParams } from "@prismatic-io/spectral/dist/serverTypes/perform";
import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { createCompanyExamplePayload } from "../../examplePayloads/companies";
import { createCompanyInputs } from "../../inputs";
import { BASE } from "../../testHelpers";
import { createCompany } from "./createCompany";

const connection = createConnection(accessTokenAuth, {
  accessToken: "test-token",
});

const companyDetails = {
  monthly_spend: 49,
  plan: "Pro",
  size: 85,
  website: "http://www.example.com",
  industry: "Manufacturing",
};

const params = {
  connection,
  company_id: "6",
  remote_created_at: "1394531169",
  name: "Blue Sun",
  companyDetails,
};

const asConfigured = (raw: Record<string, unknown>) =>
  cleanParams(
    raw,
    Object.fromEntries(
      Object.entries(createCompanyInputs).map(([key, input]) => [
        key,
        cleanerFor(input),
      ]),
    ),
  ) as Parameters<typeof createCompany.perform>[1];

const captureBody = () => {
  const sent: { body: Record<string, unknown> } = { body: {} };
  const scope = nock(BASE)
    .post("/companies", (body) => {
      sent.body = body;
      return true;
    })
    .reply(200, createCompanyExamplePayload.data);
  return { scope, sent };
};

describe("createCompany", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("posts the company with Company Details flattened into the body", async () => {
    const { scope, sent } = captureBody();

    const { result } = await invoke(createCompany, params);

    expect(scope.isDone()).toBe(true);
    expect(sent.body).toEqual({
      company_id: "6",
      remote_created_at: "1394531169",
      name: "Blue Sun",
      monthly_spend: 49,
      plan: "Pro",
      size: 85,
      website: "http://www.example.com",
      industry: "Manufacturing",
    });
    expect(sent.body).not.toHaveProperty("companyDetails");
    expect(result).toEqual({ data: createCompanyExamplePayload.data });
  });

  test("posts only the required fields when Company Details is not set", async () => {
    const { scope, sent } = captureBody();

    await invoke(
      createCompany,
      asConfigured({ ...params, companyDetails: undefined }),
    );

    expect(scope.isDone()).toBe(true);
    expect(sent.body).toEqual({
      company_id: "6",
      remote_created_at: "1394531169",
      name: "Blue Sun",
    });
  });

  test("sends no blank Company Details field", async () => {
    const { scope, sent } = captureBody();

    await invoke(
      createCompany,
      asConfigured({
        connection,
        company_id: "6",
        remote_created_at: "1394531169",
        name: "Blue Sun",
        companyDetails: {
          monthly_spend: "",
          plan: "",
          size: "",
          website: "",
          industry: "",
        },
      }),
    );

    expect(scope.isDone()).toBe(true);
    expect(sent.body).toEqual({
      company_id: "6",
      remote_created_at: "1394531169",
      name: "Blue Sun",
    });
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .post("/companies")
      .reply(400, {
        type: "error.list",
        errors: [{ code: "parameter_invalid", message: "Invalid company" }],
      });

    await expect(invoke(createCompany, params)).rejects.toThrow();
  });
});
