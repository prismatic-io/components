import { cursorPagination } from "./common";
import {
  createHostGroupInputs,
  deleteHostGroupInputs,
  listHostGroupMembersInputs,
  listHostGroupsInputs,
  updateHostGroupInputs,
} from "./hostGroups";
import { listHostsInputs } from "./hosts";
import { createIocInputs, listIocsInputs, updateIocInputs } from "./iocs";
import { listAlertsInputs, updateAlertsInputs } from "./alerts";
import { executeCommandInputs, initSessionInputs } from "./realTimeResponse";
import {
  searchIntelActorsInputs,
  searchIntelIndicatorsInputs,
  searchIntelReportsInputs,
} from "./threatIntel";
import { listVulnerabilitiesInputs } from "./vulnerabilities";

describe("Update Custom Indicators Action", () => {
  const { action } = updateIocInputs;

  test("has no default, so an update without an action leaves it unchanged", () => {
    expect(action.required).toBe(false);
    expect(action.default).toBeUndefined();
  });

  test("cleans a blank action to undefined", () => {
    expect(action.clean?.("")).toBeUndefined();
    expect(action.clean?.("prevent")).toBe("prevent");
  });

  test("Create still defaults to Detect", () => {
    expect(createIocInputs.action.default).toBe("detect");
    expect(createIocInputs.action.required).toBe(true);
  });
});

describe("Show In UI", () => {
  const { showInUi } = updateAlertsInputs;

  test("is a Show/Hide dropdown whose values are the strings the API takes", () => {
    expect(showInUi.type).toBe("string");
    expect(showInUi.required).toBe(false);
    expect(showInUi.model).toEqual([
      { label: "Show", value: "true" },
      { label: "Hide", value: "false" },
    ]);
  });

  test("cleans an unset value to undefined and keeps a chosen one", () => {
    expect(showInUi.clean?.(undefined)).toBeUndefined();
    expect(showInUi.clean?.("")).toBeUndefined();
    expect(showInUi.clean?.("true")).toBe("true");
    expect(showInUi.clean?.("false")).toBe("false");
  });
});

describe("Group Type", () => {
  test("offers only the types the vendor defines", () => {
    const values = createHostGroupInputs.groupType.model?.map(
      (option) => option.value,
    );

    expect(values).toEqual(["static", "dynamic"]);
  });
});

describe("required string inputs", () => {
  test("clean to a string rather than undefined when blank", () => {
    expect(createHostGroupInputs.name.clean?.(undefined)).toBe("");
    expect(createHostGroupInputs.groupType.clean?.("")).toBe("");
    expect(createIocInputs.type.clean?.(undefined)).toBe("");
    expect(createIocInputs.value.clean?.(undefined)).toBe("");
    expect(executeCommandInputs.sessionId.clean?.(undefined)).toBe("");
    expect(listVulnerabilitiesInputs.filter.clean?.(undefined)).toBe("");
  });

  test("keep omission on the overrides that make them optional", () => {
    expect(updateHostGroupInputs.name.required).toBe(false);
    expect(updateHostGroupInputs.name.clean?.("")).toBeUndefined();
  });
});

describe("defaulted boolean inputs", () => {
  test("clean to false rather than undefined when blank", () => {
    expect(searchIntelIndicatorsInputs.includeDeleted.clean?.("")).toBe(false);
    expect(searchIntelIndicatorsInputs.includeRelations.clean?.("")).toBe(
      false,
    );
    expect(initSessionInputs.queueOffline.clean?.("")).toBe(false);
  });
});

describe("input order", () => {
  test("Create Custom Indicator places required Platforms right after Value", () => {
    const keys = Object.keys(createIocInputs);

    expect(keys.indexOf("platforms")).toBe(keys.indexOf("value") + 1);
  });

  test.each([
    ["listAlerts", listAlertsInputs, ["connection", "fetchAll"]],
    [
      "listHostGroupMembers",
      listHostGroupMembersInputs,
      ["connection", "hostGroupId", "fetchAll"],
    ],
    ["listHostGroups", listHostGroupsInputs, ["connection", "fetchAll"]],
    ["listHosts", listHostsInputs, ["connection", "fetchAll"]],
    ["listIocs", listIocsInputs, ["connection", "fetchAll"]],
    ["searchIntelActors", searchIntelActorsInputs, ["connection", "fetchAll"]],
    [
      "searchIntelIndicators",
      searchIntelIndicatorsInputs,
      ["connection", "fetchAll"],
    ],
    [
      "searchIntelReports",
      searchIntelReportsInputs,
      ["connection", "fetchAll"],
    ],
  ] as const)(
    "%s leads with Fetch All after its required inputs",
    (_name, inputs, lead) => {
      expect(Object.keys(inputs).slice(0, lead.length)).toEqual([...lead]);
    },
  );

  test("a list action with a required filter keeps it above Fetch All", () => {
    expect(Object.keys(listVulnerabilitiesInputs).slice(0, 3)).toEqual([
      "connection",
      "filter",
      "fetchAll",
    ]);
  });
});

describe("cursor pagination", () => {
  test("After does not point at an Offset input the group lacks", () => {
    expect(Object.keys(cursorPagination.inputs)).toEqual(["limit", "after"]);
    expect(cursorPagination.inputs.after.comments).not.toMatch(/Offset/);
  });

  test("List IOCs pages by cursor only, since the endpoint takes Offset or After, never both", () => {
    expect(listIocsInputs.pagination).toBe(cursorPagination);
  });
});

describe("List Alerts Sort", () => {
  test("shows the field|direction syntax the alerts query documents", () => {
    expect(listAlertsInputs.sort.example).toBe("updated_timestamp|desc");
    expect(listAlertsInputs.sort.comments).toMatch(/separated by a pipe/);
    expect(listAlertsInputs.sort.required).toBe(false);
  });
});

describe("Update Alerts Status", () => {
  test("offers only the values the Alerts v3 update_status parameter accepts", () => {
    expect(
      updateAlertsInputs.status.model?.map((option) => option.value),
    ).toEqual(["new", "in_progress", "closed", "reopened"]);
  });
});

describe("Execute Command Base Command", () => {
  test("trims stray whitespace so it matches the command string's first word", () => {
    expect(executeCommandInputs.baseCommand.clean?.(" ls ")).toBe("ls");
    expect(executeCommandInputs.baseCommand.clean?.(undefined)).toBe("");
  });
});

describe("Delete Host Group", () => {
  test("keeps its identifiers as a required list", () => {
    expect(deleteHostGroupInputs.hostGroupIds.required).toBe(true);
  });
});
