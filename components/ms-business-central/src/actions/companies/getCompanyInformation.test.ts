import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { getCompanyInformationExamplePayload } from "../../examplePayloads";
import { getCompanyInformation } from "./getCompanyInformation";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const COMPANY_INFORMATION_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/companyInformation`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = getCompanyInformationExamplePayload.data;

describe("getCompanyInformation request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("gets the unkeyed companyInformation collection and returns the body untouched", async () => {
    const scope = nock(HOST)
      .get(COMPANY_INFORMATION_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, fixture);

    const { result } = await invoke(getCompanyInformation, {
      connection,
      companyId: COMPANY_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 404", async () => {
    const scope = nock(HOST)
      .get(COMPANY_INFORMATION_PATH)
      .reply(404, { error: { code: "BadRequest_NotFound", message: "Company not found" } });

    await expect(
      invoke(getCompanyInformation, { connection, companyId: COMPANY_ID }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
