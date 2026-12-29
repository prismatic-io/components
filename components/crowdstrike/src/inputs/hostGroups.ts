import { input, util } from "@prismatic-io/spectral";
import { HOST_GROUP_TYPE } from "../constants";
import { toOptionalString, toStringList } from "../utils";
import { connection, fetchAll, filter, pagination, sort } from "./common";
import { hostIds } from "./hosts";

const hostGroupId = input({
  label: "Host Group ID",
  type: "string",
  required: true,
  comments:
    "The host group to operate on. Select one from the list, or enter the group ID returned as the `id` field by List Host Groups.",
  clean: util.types.toString,
  placeholder: "Select a host group",
  example: "0123456789abcdef0123456789abcdef",
  dataSource: "selectHostGroup",
});

const hostGroupIds = input({
  label: "Host Group IDs",
  type: "string",
  required: true,
  collection: "valuelist",
  comments:
    "The host groups to operate on. Select them from the list, or enter group IDs returned as the `id` field by List Host Groups.",
  clean: toStringList,
  placeholder: "Select a host group",
  example: "0123456789abcdef0123456789abcdef",
  dataSource: "selectHostGroup",
});

const hostGroupName = input({
  label: "Name",
  type: "string",
  required: true,
  comments: "The display name shown for the group in the Falcon console.",
  clean: util.types.toString,
  placeholder: "Enter a host group name",
  example: "Finance Workstations",
});

const hostGroupDescription = input({
  label: "Description",
  type: "string",
  required: false,
  comments: "A description of what the host group contains.",
  clean: toOptionalString,
  placeholder: "Enter a description",
  example: "All workstations belonging to the finance department",
});

const hostGroupType = input({
  label: "Group Type",
  type: "string",
  required: true,
  default: HOST_GROUP_TYPE.STATIC,
  model: [
    { label: "Static", value: HOST_GROUP_TYPE.STATIC },
    { label: "Dynamic", value: HOST_GROUP_TYPE.DYNAMIC },
  ],
  comments:
    "Static groups hold an explicit list of hosts. Dynamic groups derive membership from an assignment rule. This cannot be changed after the group is created.",
  clean: util.types.toString,
  placeholder: "Select a group type",
  example: HOST_GROUP_TYPE.STATIC,
});

const assignmentRule = input({
  label: "Assignment Rule",
  type: "string",
  required: false,
  comments:
    "An FQL expression defining membership. Required for dynamic groups and ignored for static groups.",
  clean: toOptionalString,
  placeholder: "Enter an FQL assignment rule",
  example: "platform_name:'Windows'+tags:'FalconGroupingTags/Finance'",
});

const groupMemberAction = input({
  label: "Action",
  type: "string",
  required: true,
  default: "add-hosts",
  model: [
    { label: "Add Hosts", value: "add-hosts" },
    { label: "Remove Hosts", value: "remove-hosts" },
  ],
  comments: "Whether to add the hosts to the group or remove them from it.",
  clean: util.types.toString,
  placeholder: "Select an action",
  example: "add-hosts",
});

export const createHostGroupInputs = {
  connection,
  name: hostGroupName,
  groupType: hostGroupType,
  description: hostGroupDescription,
  assignmentRule,
};

export const deleteHostGroupInputs = { connection, hostGroupIds };

export const getHostGroupInputs = { connection, hostGroupIds };

export const listHostGroupMembersInputs = {
  connection,
  hostGroupId,
  fetchAll,
  filter,
  pagination,
  sort,
};

export const listHostGroupsInputs = {
  connection,
  fetchAll,
  filter: { ...filter, example: "group_type:'static'" },
  pagination,
  sort: { ...sort, example: "name.asc" },
};

export const manageHostGroupMembersInputs = {
  connection,
  hostGroupId,
  action: groupMemberAction,
  hostIds,
};

export const updateHostGroupInputs = {
  connection,
  hostGroupId,
  name: { ...hostGroupName, required: false, clean: toOptionalString },
  description: hostGroupDescription,
  assignmentRule,
};
