import { input, util } from "@prismatic-io/spectral";
import { TagMemberType } from "../constants";
import { asStringArray, cleanString } from "../utils";
import { connection, fetchAll, order, pagination, sortBy } from "./common";

const tagId = input({
  label: "Tag ID",
  type: "string",
  required: true,
  comments: "The UUID of the tag.",
  placeholder: "Enter tag ID",
  example: "f6a7b8c9-d0e1-4234-8f5a-6b7c8d9e0f1a",
  clean: util.types.toString,
  dataSource: "selectTag",
});

const tagName = input({
  label: "Name",
  type: "string",
  required: true,
  comments:
    "The name to give the tag, shown wherever the tag appears in the Catalyst Center inventory.",
  placeholder: "Enter tag name",
  example: "Campus Access Switches",
  clean: util.types.toString,
});

const tagNameFilter = input({
  label: "Name",
  type: "string",
  required: false,
  comments: "Return only tags with this name.",
  placeholder: "Enter tag name",
  example: "Campus Access Switches",
  clean: cleanString,
});

const description = input({
  label: "Description",
  type: "string",
  required: false,
  comments: "A description of what the tag identifies.",
  placeholder: "Enter description",
  example: "Access layer switches in the San Jose campus",
  clean: cleanString,
});

const memberType = input({
  label: "Member Type",
  type: "string",
  required: true,
  comments:
    "The kind of entity the tag members are. Catalyst Center requires this on both reading and writing tag membership.",
  placeholder: "Enter member type",
  example: TagMemberType.NetworkDevice,
  clean: util.types.toString,
  dataSource: "selectTagMemberType",
});

const memberIds = input({
  label: "Member IDs",
  type: "string",
  collection: "valuelist",
  required: true,
  comments:
    "The UUIDs of the entities to add to the tag. Every ID must be of the selected member type.",
  placeholder: "Enter member ID",
  example: "1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d",
  clean: asStringArray,
});

export const listTagsInputs = {
  connection,
  fetchAll,
  pagination,
  name: tagNameFilter,
  sortBy,
  order,
};

export const createTagInputs = {
  connection,
  name: tagName,
  description,
};

export const getTagMembersInputs = {
  connection,
  tagId,
  memberType,
  fetchAll,
  pagination,
};

export const addMembersToTagInputs = {
  connection,
  tagId,
  memberType,
  memberIds,
};
