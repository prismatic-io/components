import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { MAX_LIMIT } from "../../../constants";
import { listCurrenciesGqlExamplePayload } from "../../../examplePayloads";
import { listCurrenciesInputs } from "../../../inputsGql";
import { listCurrenciesGql } from "./listCurrenciesGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const cleanLimit = listCurrenciesInputs.pagination.inputs.limit.clean as (value: unknown) => number;

const { currencies, pageInfo } = listCurrenciesGqlExamplePayload.data;

const currenciesReply = {
  data: { shop: { currencySettings: { nodes: currencies, pageInfo } } },
};

const captureVariables = () => {
  const sent: { variables?: Record<string, unknown> } = {};
  const scope = nock(BASE)
    .post(PATH, (body: { variables?: Record<string, unknown> }) => {
      sent.variables = body.variables;
      return true;
    })
    .reply(200, currenciesReply);
  return { sent, scope };
};

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("List Currencies", () => {
  test("sends Limit and the page cursor, and returns the currencies with their page info", async () => {
    const { sent, scope } = captureVariables();

    const { result } = await invoke(listCurrenciesGql, {
      shopifyConnection,
      getAlldata: false,
      pagination: { limit: 5, endCursor: "prev-cursor" },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ first: 5, cursor: "prev-cursor" });
    expect(result.data).toEqual(listCurrenciesGqlExamplePayload.data);
  });

  test("asks for the largest page when Fetch All is on", async () => {
    const { sent, scope } = captureVariables();

    await invoke(listCurrenciesGql, {
      shopifyConnection,
      getAlldata: true,
      pagination: { limit: 5, endCursor: "prev-cursor" },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ first: MAX_LIMIT });
  });

  test("sends the default page size of 50 when Limit is blank and Fetch All is off", async () => {
    const { sent, scope } = captureVariables();

    await invoke(listCurrenciesGql, {
      shopifyConnection,
      getAlldata: false,
      pagination: { limit: cleanLimit(""), endCursor: undefined },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ first: 50 });
  });

  test("fails when the response has no currency settings", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, { data: { shop: {} } });

    await expect(
      invoke(listCurrenciesGql, {
        shopifyConnection,
        getAlldata: false,
        pagination: { limit: 5, endCursor: undefined },
      }),
    ).rejects.toThrow("Attribute currencySettings not found in data.");
    expect(scope.isDone()).toBe(true);
  });
});
