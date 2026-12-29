import { invokeDataSource } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { FALCON_BASE, testConnection } from "../testHelpers";
import { selectIocType } from "./selectIocType";

afterEach(() => {
  nock.cleanAll();
});

describe("selectIocType", () => {
  test("reads its endpoint: turns the bare strings into label/key pairs", async () => {
    const values = ["sha256", "md5"];
    nock(FALCON_BASE)
      .get("/iocs/queries/ioc-types/v1")
      .reply(200, { resources: values });

    const { result } = await invokeDataSource(selectIocType, {
      connection: testConnection,
    });

    expect(result).toEqual(
      values.map((value) => ({ label: value, key: value })),
    );
    expect(nock.isDone()).toBe(true);
  });

  test("returns an empty picklist when the tenant reports no values", async () => {
    nock(FALCON_BASE)
      .get("/iocs/queries/ioc-types/v1")
      .reply(200, { resources: [] });

    const { result } = await invokeDataSource(selectIocType, {
      connection: testConnection,
    });

    expect(result).toEqual([]);
  });
});
