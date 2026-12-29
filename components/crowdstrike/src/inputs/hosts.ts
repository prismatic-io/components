import { input, util } from "@prismatic-io/spectral";
import { cleanGroupingTags, toStringList } from "../utils";
import {
  connection,
  fetchAll,
  filter,
  offsetTokenPagination,
  sort,
} from "./common";

export const hostIds = input({
  label: "Host IDs",
  type: "string",
  required: true,
  collection: "valuelist",
  comments:
    "The hosts to operate on. Select them from the list, or enter Falcon agent IDs returned as the `device_id` field by List Hosts.",
  clean: toStringList,
  placeholder: "Select a host",
  example: "0123456789abcdef0123456789abcdef",
  dataSource: "selectHost",
});

export const hostId = input({
  label: "Host ID",
  type: "string",
  required: true,
  comments:
    "The host to operate on. Select one from the list, or enter the Falcon agent ID returned as the `device_id` field by List Hosts.",
  clean: util.types.toString,
  placeholder: "Select a host",
  example: "0123456789abcdef0123456789abcdef",
  dataSource: "selectHost",
});

const hostFields = input({
  label: "Fields",
  type: "string",
  required: false,
  collection: "valuelist",
  comments:
    "Limits the returned device record to these properties. Omit to return the full record.",
  clean: toStringList,
  placeholder: "Enter a property name",
  example: "hostname",
});

const tagAction = input({
  label: "Action",
  type: "string",
  required: true,
  default: "add",
  model: [
    { label: "Add", value: "add" },
    { label: "Remove", value: "remove" },
  ],
  comments: "Whether to add the tags to the hosts or remove them.",
  clean: util.types.toString,
  placeholder: "Select an action",
  example: "add",
});

const tags = input({
  label: "Tags",
  type: "string",
  required: true,
  collection: "valuelist",
  comments:
    "The grouping tags to apply or remove. The FalconGroupingTags/ prefix is added automatically when omitted.",
  clean: cleanGroupingTags,
  placeholder: "Enter a tag name",
  example: "Finance",
});

export const getHostDetailsInputs = { connection, hostIds };

export const getHostOnlineStateInputs = { connection, hostIds };

export const listHostsInputs = {
  connection,
  fetchAll,
  filter,
  pagination: offsetTokenPagination,
  sort,
  fields: hostFields,
};

export const containHostInputs = { connection, hostIds };

export const liftHostContainmentInputs = { connection, hostIds };

export const hideHostInputs = { connection, hostIds };

export const unhideHostInputs = { connection, hostIds };

export const updateHostTagsInputs = {
  connection,
  hostIds,
  action: tagAction,
  tags,
};
