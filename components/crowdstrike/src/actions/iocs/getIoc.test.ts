import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { getIocExamplePayload } from "../../examplePayloads/iocs";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { getIoc } from "./getIoc";

const iocExample = getIocExamplePayload.data.resources?.[0] as Record<
  string,
  string
>;

const INDICATORS_PATH = "/iocs/entities/indicators/v1";

afterEach(() => {
  nock.cleanAll();
});

describe("getIoc", () => {
  test("returns the full records for the requested indicators", async () => {
    nock(FALCON_BASE)
      .get(INDICATORS_PATH)
      .query({ ids: iocExample.id })
      .reply(200, getIocExamplePayload.data);

    const { result } = await invoke(getIoc, {
      connection: testConnection,
      iocIds: [iocExample.id],
    });

    expect(result.data).toEqual(getIocExamplePayload.data);
  });

  test("refuses an empty Indicator IDs list, before any request", async () => {
    const scope = nock(FALCON_BASE)
      .get(INDICATORS_PATH)
      .query(true)
      .reply(200, getIocExamplePayload.data);

    await expect(
      invoke(getIoc, { connection: testConnection, iocIds: [] }),
    ).rejects.toThrow(/Indicator IDs requires at least one value/);
    expect(scope.isDone()).toBe(false);
  });

  test("surfaces a rejected lookup", async () => {
    nock(FALCON_BASE)
      .get(INDICATORS_PATH)
      .query(true)
      .reply(404, falconError(404, "indicator not found"));

    await expect(
      invoke(getIoc, { connection: testConnection, iocIds: ["missing"] }),
    ).rejects.toThrow(/status code 404/);
  });
});
