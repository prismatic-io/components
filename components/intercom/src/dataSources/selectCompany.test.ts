import {
  createConnection,
  invokeDataSource,
} from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../connections";
import {
  listCompaniesExamplePayload,
  selectCompanyExamplePayload,
} from "../examplePayloads/companies";
import { BASE } from "../testHelpers";
import { selectCompany } from "./selectCompany";

const connection = createConnection(accessTokenAuth, {
  accessToken: "test-token",
});

const listPage = listCompaniesExamplePayload.data;

describe("selectCompany", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("maps every company across pages to its name and ID", async () => {
    const secondCompany = {
      ...listPage.data[0],
      id: "6657add06abd0167d9419cc4",
      name: "Blue Sun",
    };
    const scope = nock(BASE)
      .get("/companies")
      .query({ order: "asc", per_page: "50" })
      .reply(200, {
        ...listPage,
        pages: { ...listPage.pages, next: { starting_after: "cursor-1" } },
      })
      .get("/companies")
      .query({ order: "asc", per_page: "50", starting_after: "cursor-1" })
      .reply(200, { ...listPage, data: [secondCompany] });

    const { result } = await invokeDataSource(selectCompany, { connection });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([
      ...selectCompanyExamplePayload.result,
      { label: "Blue Sun", key: "6657add06abd0167d9419cc4" },
    ]);
  });

  test("returns an empty list when there are no companies", async () => {
    nock(BASE)
      .get("/companies")
      .query({ order: "asc", per_page: "50" })
      .reply(200, { ...listPage, data: [] });

    const { result } = await invokeDataSource(selectCompany, { connection });

    expect(result).toEqual([]);
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .get("/companies")
      .query(true)
      .reply(401, {
        type: "error.list",
        errors: [{ code: "unauthorized", message: "Access Token Invalid" }],
      });

    await expect(
      invokeDataSource(selectCompany, { connection }),
    ).rejects.toThrow();
  });
});
