import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { createHostGroupExamplePayload } from "../../examplePayloads/hostGroups";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { createHostGroup } from "./createHostGroup";
import { getHostGroupExamplePayload } from "../../examplePayloads/hostGroups";

const hostGroupExample = getHostGroupExamplePayload.data
  .resources?.[0] as Record<string, string>;

const HOST_GROUPS_PATH = "/devices/entities/host-groups/v1";

const params = {
  connection: testConnection,
  name: "Finance Workstations",
  groupType: "static",
  description: "All workstations belonging to the finance department",
  assignmentRule: undefined,
};

afterEach(() => {
  nock.cleanAll();
});

describe("createHostGroup", () => {
  test("creates a static group, omitting the assignment rule", async () => {
    let body: Record<string, unknown> = {};

    nock(FALCON_BASE)
      .post(HOST_GROUPS_PATH, (actual) => {
        body = actual as Record<string, string>;
        return true;
      })
      .reply(200, createHostGroupExamplePayload.data);

    const { result } = await invoke(createHostGroup, params);

    expect(body).toEqual({
      resources: [
        {
          name: "Finance Workstations",
          group_type: "static",
          description: "All workstations belonging to the finance department",
        },
      ],
    });
    expect(result.data).toEqual(createHostGroupExamplePayload.data);
  });

  test("sends the assignment rule for a dynamic group", async () => {
    let body: { resources: Record<string, unknown>[] } = { resources: [] };

    nock(FALCON_BASE)
      .post(HOST_GROUPS_PATH, (actual) => {
        body = actual as { resources: Record<string, unknown>[] };
        return true;
      })
      .reply(200, createHostGroupExamplePayload.data);

    await invoke(createHostGroup, {
      ...params,
      groupType: "dynamic",
      assignmentRule: hostGroupExample.assignment_rule,
    });

    expect(body.resources[0].assignment_rule).toBe(
      hostGroupExample.assignment_rule,
    );
  });

  test("sends only the required fields when every optional input is omitted", async () => {
    let body: Record<string, unknown> = {};

    nock(FALCON_BASE)
      .post(HOST_GROUPS_PATH, (actual) => {
        body = actual as Record<string, string>;
        return true;
      })
      .reply(200, createHostGroupExamplePayload.data);

    await invoke(createHostGroup, {
      ...params,
      description: undefined,
      assignmentRule: undefined,
    });

    expect(body).toEqual({
      resources: [{ name: "Finance Workstations", group_type: "static" }],
    });
  });

  test("refuses a dynamic group with no assignment rule, before any request", async () => {
    const scope = nock(FALCON_BASE)
      .post(HOST_GROUPS_PATH)
      .reply(200, createHostGroupExamplePayload.data);

    await expect(
      invoke(createHostGroup, { ...params, groupType: "dynamic" }),
    ).rejects.toThrow(/An assignment rule is required/);
    expect(scope.isDone()).toBe(false);
  });

  test("surfaces a rejected creation", async () => {
    nock(FALCON_BASE)
      .post(HOST_GROUPS_PATH)
      .reply(400, falconError(400, "group name already in use"));

    await expect(invoke(createHostGroup, params)).rejects.toThrow(
      /status code 400/,
    );
  });
});
