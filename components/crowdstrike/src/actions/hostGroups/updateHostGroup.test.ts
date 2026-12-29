import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { updateHostGroupExamplePayload } from "../../examplePayloads/hostGroups";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { updateHostGroup } from "./updateHostGroup";
import { getHostGroupExamplePayload } from "../../examplePayloads/hostGroups";

const hostGroupExample = getHostGroupExamplePayload.data
  .resources?.[0] as Record<string, string>;

const HOST_GROUPS_PATH = "/devices/entities/host-groups/v1";

const params = {
  connection: testConnection,
  hostGroupId: hostGroupExample.id,
  name: undefined,
  description: undefined,
  assignmentRule: undefined,
};

afterEach(() => {
  nock.cleanAll();
});

describe("updateHostGroup", () => {
  test("sends only the fields the caller supplied alongside the group ID", async () => {
    let body: Record<string, unknown> = {};

    nock(FALCON_BASE)
      .patch(HOST_GROUPS_PATH, (actual) => {
        body = actual as Record<string, string>;
        return true;
      })
      .reply(200, updateHostGroupExamplePayload.data);

    const { result } = await invoke(updateHostGroup, {
      ...params,
      description: "Finance and payroll workstations",
    });

    expect(body).toEqual({
      resources: [
        {
          id: hostGroupExample.id,
          description: "Finance and payroll workstations",
        },
      ],
    });
    expect(result.data).toEqual(updateHostGroupExamplePayload.data);
  });

  test("refuses a request with nothing to change, before any call", async () => {
    await expect(invoke(updateHostGroup, params)).rejects.toThrow(
      /No update was requested\. Supply at least one of Name, Description, or Assignment Rule\./,
    );
  });

  test("surfaces a rejected update", async () => {
    nock(FALCON_BASE)
      .patch(HOST_GROUPS_PATH)
      .reply(400, falconError(400, "assignment rule is invalid"));

    await expect(
      invoke(updateHostGroup, { ...params, assignmentRule: "nonsense::" }),
    ).rejects.toThrow(/status code 400/);
  });
});
