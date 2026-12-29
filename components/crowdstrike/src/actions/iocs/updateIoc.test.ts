import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { updateIocExamplePayload } from "../../examplePayloads/iocs";
import { updateIocInputs } from "../../inputs";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { updateIoc } from "./updateIoc";

const INDICATORS_PATH = "/iocs/entities/indicators/v1";

const params = {
  connection: testConnection,
  iocIds: ["ioc-1", "ioc-2"],
  action: undefined,
  severity: undefined,
  description: undefined,
  expiration: undefined,
  requestOptions: {
    comment: undefined,
    retrodetects: false,
    ignoreWarnings: false,
  },
};

afterEach(() => {
  nock.cleanAll();
});

describe("updateIoc", () => {
  test("applies one set of changes to every supplied indicator", async () => {
    let body: Record<string, unknown> = {};

    nock(FALCON_BASE)
      .patch(INDICATORS_PATH, (actual) => {
        body = actual as Record<string, string>;
        return true;
      })
      .query(true)
      .reply(200, updateIocExamplePayload.data);

    const { result } = await invoke(updateIoc, {
      ...params,
      severity: "critical",
      requestOptions: {
        comment: "Escalated by the SOC",
        retrodetects: false,
        ignoreWarnings: false,
      },
    });

    expect(body).toEqual({
      comment: "Escalated by the SOC",
      indicators: [
        { id: "ioc-1", severity: "critical" },
        { id: "ioc-2", severity: "critical" },
      ],
    });
    expect(result.data).toEqual(updateIocExamplePayload.data);
  });

  test("sends no action when none is chosen, leaving each indicator's action as it is", async () => {
    let body: { indicators: Record<string, unknown>[] } = { indicators: [] };

    nock(FALCON_BASE)
      .patch(INDICATORS_PATH, (actual) => {
        body = actual as { indicators: Record<string, unknown>[] };
        return true;
      })
      .query(true)
      .reply(200, updateIocExamplePayload.data);

    const { action } = updateIocInputs;
    const untouched = action.clean?.(action.default ?? "");

    await invoke(updateIoc, { ...params, action: untouched, severity: "high" });

    expect(body.indicators).toEqual([
      { id: "ioc-1", severity: "high" },
      { id: "ioc-2", severity: "high" },
    ]);
  });

  test("sends only the requested field and the request options when the rest are omitted", async () => {
    let body: Record<string, unknown> = {};
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .patch(INDICATORS_PATH, (actual) => {
        body = actual as Record<string, string>;
        return true;
      })
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, updateIocExamplePayload.data);

    await invoke(updateIoc, { ...params, description: "Known bad" });

    expect(body).toEqual({
      indicators: [
        { id: "ioc-1", description: "Known bad" },
        { id: "ioc-2", description: "Known bad" },
      ],
    });
    expect(query).toEqual({ retrodetects: "false", ignore_warnings: "false" });
  });

  test("refuses an update that changes nothing, before any request", async () => {
    const scope = nock(FALCON_BASE)
      .patch(INDICATORS_PATH)
      .query(true)
      .reply(200, updateIocExamplePayload.data);

    await expect(invoke(updateIoc, params)).rejects.toThrow(
      "No update was requested. Supply at least one of Action, Severity, Description, or Expiration.",
    );
    expect(scope.isDone()).toBe(false);
  });

  test("refuses an empty Indicator IDs list, before any request", async () => {
    const scope = nock(FALCON_BASE)
      .patch(INDICATORS_PATH)
      .query(true)
      .reply(200, updateIocExamplePayload.data);

    await expect(
      invoke(updateIoc, {
        connection: testConnection,
        iocIds: [],
        action: undefined,
        severity: undefined,
        description: undefined,
        expiration: undefined,
        requestOptions: params.requestOptions,
      }),
    ).rejects.toThrow(/Indicator IDs requires at least one value/);
    expect(scope.isDone()).toBe(false);
  });

  test("surfaces a rejected update", async () => {
    nock(FALCON_BASE)
      .patch(INDICATORS_PATH)
      .query(true)
      .reply(400, falconError(400, "severity is not valid for this action"));

    await expect(
      invoke(updateIoc, { ...params, severity: "nonsense" }),
    ).rejects.toThrow(/status code 400/);
  });
});
