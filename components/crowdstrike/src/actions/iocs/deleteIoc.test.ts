import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { deleteIocExamplePayload } from "../../examplePayloads/iocs";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { deleteIoc } from "./deleteIoc";

const INDICATORS_PATH = "/iocs/entities/indicators/v1";

afterEach(() => {
  nock.cleanAll();
});

describe("deleteIoc", () => {
  test("sends the indicator IDs as repeated parameters", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .delete(INDICATORS_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, deleteIocExamplePayload.data);

    const { result } = await invoke(deleteIoc, {
      connection: testConnection,
      iocIds: ["ioc-1", "ioc-2"],
      comment: "Retired by the SOC",
    });

    expect(query).toEqual({
      ids: ["ioc-1", "ioc-2"],
      comment: "Retired by the SOC",
    });
    expect(result.data).toEqual(deleteIocExamplePayload.data);
  });

  test("omits the comment when none is given", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .delete(INDICATORS_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, deleteIocExamplePayload.data);

    await invoke(deleteIoc, {
      connection: testConnection,
      iocIds: ["ioc-1"],
      comment: undefined,
    });

    expect(query).toEqual({ ids: "ioc-1" });
  });

  test("refuses an empty Indicator IDs list, before any request", async () => {
    const scope = nock(FALCON_BASE)
      .delete(INDICATORS_PATH)
      .query(true)
      .reply(200, deleteIocExamplePayload.data);

    await expect(
      invoke(deleteIoc, {
        connection: testConnection,
        iocIds: [],
        comment: undefined,
      }),
    ).rejects.toThrow(/Indicator IDs requires at least one value/);
    expect(scope.isDone()).toBe(false);
  });

  test("surfaces a rejected deletion", async () => {
    nock(FALCON_BASE)
      .delete(INDICATORS_PATH)
      .query(true)
      .reply(404, falconError(404, "indicator not found"));

    await expect(
      invoke(deleteIoc, {
        connection: testConnection,
        iocIds: ["missing"],
        comment: undefined,
      }),
    ).rejects.toThrow(/status code 404/);
  });
});
