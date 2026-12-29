import { invokeDataSource } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { FALCON_BASE, testConnection } from "../testHelpers";
import { selectIocSeverity } from "./selectIocSeverity";

afterEach(() => {
  nock.cleanAll();
});

describe("selectIocSeverity", () => {
  test("reads its endpoint: turns the bare strings into label/key pairs", async () => {
    const values = ["high", "critical"];
    nock(FALCON_BASE)
      .get("/iocs/queries/severities/v1")
      .reply(200, { resources: values });

    const { result } = await invokeDataSource(selectIocSeverity, {
      connection: testConnection,
    });

    expect(result).toEqual(
      values.map((value) => ({ label: value, key: value })),
    );
    expect(nock.isDone()).toBe(true);
  });

  test("returns an empty picklist when the tenant reports no values", async () => {
    nock(FALCON_BASE)
      .get("/iocs/queries/severities/v1")
      .reply(200, { resources: [] });

    const { result } = await invokeDataSource(selectIocSeverity, {
      connection: testConnection,
    });

    expect(result).toEqual([]);
  });
});
