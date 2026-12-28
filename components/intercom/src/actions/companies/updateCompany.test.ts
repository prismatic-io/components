import { cleanerFor } from "@prismatic-io/spectral/dist/serverTypes/convertComponent";
import { cleanParams } from "@prismatic-io/spectral/dist/serverTypes/perform";
import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { updateCompanyExamplePayload } from "../../examplePayloads/companies";
import { updateCompanyInputs } from "../../inputs";
import { BASE } from "../../testHelpers";
import { updateCompany } from "./updateCompany";

const connection = createConnection(accessTokenAuth, {
  accessToken: "test-token",
});

const params = {
  connection,
  company_id: "6",
  remote_created_at: "1394531169",
  name: "Blue Sun",
  companyDetails: {
    monthly_spend: 49,
    plan: "Pro",
    size: 85,
    website: "http://www.example.com",
    industry: "Manufacturing",
  },
};

const blankCompanyDetails = {
  monthly_spend: "",
  plan: "",
  size: "",
  website: "",
  industry: "",
};

const asConfigured = (raw: Record<string, unknown>) =>
  cleanParams(
    raw,
    Object.fromEntries(
      Object.entries(updateCompanyInputs).map(([key, input]) => [
        key,
        cleanerFor(input),
      ]),
    ),
  ) as Parameters<typeof updateCompany.perform>[1];

const captureBody = () => {
  const sent: { body: Record<string, unknown> } = { body: {} };
  const scope = nock(BASE)
    .post("/companies", (body) => {
      sent.body = body;
      return true;
    })
    .reply(200, updateCompanyExamplePayload.data);
  return { scope, sent };
};

describe("updateCompany", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("posts the company with Company Details flattened into the body", async () => {
    const { scope, sent } = captureBody();

    const { result } = await invoke(updateCompany, params);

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
    expect(result).toEqual({ data: updateCompanyExamplePayload.data });
  });

  test("sends no blank optional field", async () => {
    const { scope, sent } = captureBody();

    await invoke(
      updateCompany,
      asConfigured({
        connection,
        company_id: "6",
        remote_created_at: "",
        name: "",
        companyDetails: blankCompanyDetails,
      }),
    );

    expect(scope.isDone()).toBe(true);
    expect(sent.body).toEqual({ company_id: "6" });
  });

  test("posts only the company ID when Company Details is not set", async () => {
    const { scope, sent } = captureBody();

    await invoke(
      updateCompany,
      asConfigured({
        connection,
        company_id: "6",
        remote_created_at: "",
        name: "",
        companyDetails: undefined,
      }),
    );

    expect(scope.isDone()).toBe(true);
    expect(sent.body).toEqual({ company_id: "6" });
  });

  test("sends a zero monthly spend rather than dropping it", async () => {
    const { scope, sent } = captureBody();

    await invoke(
      updateCompany,
      asConfigured({
        connection,
        company_id: "6",
        remote_created_at: "",
        name: "",
        companyDetails: { ...blankCompanyDetails, monthly_spend: "0" },
      }),
    );

    expect(scope.isDone()).toBe(true);
    expect(sent.body).toEqual({ company_id: "6", monthly_spend: 0 });
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .post("/companies")
      .reply(404, {
        type: "error.list",
        errors: [{ code: "company_not_found", message: "Company Not Found" }],
      });

    await expect(invoke(updateCompany, params)).rejects.toThrow();
  });
});
