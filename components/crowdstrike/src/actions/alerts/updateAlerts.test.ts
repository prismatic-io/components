import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { updateAlertsExamplePayload } from "../../examplePayloads/alerts";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { updateAlerts } from "./updateAlerts";

const UPDATE_PATH = "/alerts/entities/alerts/v3";
const ALERT_ID =
  "0123456789abcdef0123456789abcdef:ind:0123456789abcdef:1234567890-12-1234567890";

const params = {
  connection: testConnection,
  alertIds: [ALERT_ID],
  status: undefined,
  assignToUuid: undefined,
  unassign: false,
  comment: undefined,
  showInUi: undefined,
};

afterEach(() => {
  nock.cleanAll();
});

describe("updateAlerts", () => {
  test("sends only the operations the caller supplied", async () => {
    let body: Record<string, unknown> = {};

    nock(FALCON_BASE)
      .patch(UPDATE_PATH, (actual) => {
        body = actual as Record<string, string>;
        return true;
      })
      .reply(200, updateAlertsExamplePayload.data);

    const { result } = await invoke(updateAlerts, {
      ...params,
      status: "in_progress",
      comment: "Triaged by the SOC",
      showInUi: "false",
    });

    expect(body).toEqual({
      composite_ids: [ALERT_ID],
      action_parameters: [
        { name: "update_status", value: "in_progress" },
        { name: "append_comment", value: "Triaged by the SOC" },
        { name: "show_in_ui", value: "false" },
      ],
    });
    expect(result.data).toEqual(updateAlertsExamplePayload.data);
  });

  test.each([
    ["Show", "true", [{ name: "show_in_ui", value: "true" }]],
    ["Hide", "false", [{ name: "show_in_ui", value: "false" }]],
    ["an empty choice", undefined, []],
  ] as const)(
    "sends the visibility for %s, and nothing when it is left empty",
    async (_label, showInUi, expected) => {
      let body: { action_parameters?: unknown[] } = {};

      nock(FALCON_BASE)
        .patch(UPDATE_PATH, (actual) => {
          body = actual as { action_parameters?: unknown[] };
          return true;
        })
        .reply(200, updateAlertsExamplePayload.data);

      await invoke(updateAlerts, {
        ...params,
        comment: "Triaged by the SOC",
        showInUi,
      });

      expect(
        body.action_parameters?.filter(
          (entry) => (entry as { name: string }).name === "show_in_ui",
        ),
      ).toEqual(expected);
    },
  );

  test("refuses an empty Alert IDs list, before any request", async () => {
    const scope = nock(FALCON_BASE)
      .patch(UPDATE_PATH)
      .reply(200, updateAlertsExamplePayload.data);

    await expect(
      invoke(updateAlerts, { ...params, alertIds: [], status: "closed" }),
    ).rejects.toThrow(/Alert IDs requires at least one value/);
    expect(scope.isDone()).toBe(false);
  });

  test("unassigning takes precedence over an assignee", async () => {
    let body: Record<string, unknown> = {};

    nock(FALCON_BASE)
      .patch(UPDATE_PATH, (actual) => {
        body = actual as Record<string, string>;
        return true;
      })
      .reply(200, updateAlertsExamplePayload.data);

    await invoke(updateAlerts, {
      ...params,
      unassign: true,
      assignToUuid: "01234567-89ab-cdef-0123-456789abcdef",
    });

    expect(body.action_parameters).toEqual([{ name: "unassign", value: "" }]);
  });

  test("refuses an update that asks for nothing, before any request", async () => {
    const scope = nock(FALCON_BASE)
      .patch(UPDATE_PATH)
      .reply(200, updateAlertsExamplePayload.data);

    await expect(invoke(updateAlerts, params)).rejects.toThrow(
      "No update was requested. Supply at least one of Status, Assign To User UUID, Unassign, Comment, or Show In UI.",
    );
    expect(scope.isDone()).toBe(false);
  });

  test("surfaces a rejected update", async () => {
    nock(FALCON_BASE)
      .patch(UPDATE_PATH)
      .reply(400, falconError(400, "invalid status"));

    await expect(
      invoke(updateAlerts, { ...params, status: "nonsense" }),
    ).rejects.toThrow(/status code 400/);
  });
});
