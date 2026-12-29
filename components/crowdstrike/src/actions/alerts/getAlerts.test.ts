import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { getAlertsExamplePayload } from "../../examplePayloads/alerts";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { getAlerts } from "./getAlerts";

const ENTITIES_PATH = "/alerts/entities/alerts/v2";
const ALERT_ID =
  "0123456789abcdef0123456789abcdef:ind:0123456789abcdef:1234567890-12-1234567890";

afterEach(() => {
  nock.cleanAll();
});

describe("getAlerts", () => {
  test("resolves the requested composite IDs into full records", async () => {
    nock(FALCON_BASE)
      .post(ENTITIES_PATH, { composite_ids: [ALERT_ID] })
      .reply(200, getAlertsExamplePayload.data);

    const { result } = await invoke(getAlerts, {
      connection: testConnection,
      alertIds: [ALERT_ID],
    });

    expect(result.data).toEqual(getAlertsExamplePayload.data);
    expect(nock.isDone()).toBe(true);
  });

  test("refuses an empty Alert IDs list, before any request", async () => {
    const scope = nock(FALCON_BASE)
      .post(ENTITIES_PATH)
      .reply(200, getAlertsExamplePayload.data);

    await expect(
      invoke(getAlerts, { connection: testConnection, alertIds: [] }),
    ).rejects.toThrow(/Alert IDs requires at least one value/);
    expect(scope.isDone()).toBe(false);
  });

  test("surfaces a rejected request", async () => {
    nock(FALCON_BASE)
      .post(ENTITIES_PATH)
      .reply(400, falconError(400, "invalid composite id"));

    await expect(
      invoke(getAlerts, {
        connection: testConnection,
        alertIds: ["not-a-composite-id"],
      }),
    ).rejects.toThrow(/status code 400/);
  });
});
