import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { connection, fetchAll, limit, page } from "./common";

export const getAccountIdInputs = { connection };

export const listUserGroupsInputs = {
  connection,
  fetchAll: input({
    label: "Fetch All",
    type: "boolean",
    required: false,
    comments:
      "When true, automatically fetches all pages of results using pagination. Page and Page Size are ignored. This toggle does not affect the User pagination within each User Group.",
    clean: util.types.toBool,
  }),
  pagination: structuredObjectInput({
    label: "Pagination",
    required: false,
    comments: "Page navigation controls.",
    inputs: {
      page,
      limit,
      userPage: input({
        label: "Page (users)",
        comments:
          "The page of users to retrieve within each User Group (starts at 1).",
        type: "string",
        default: "1",
        example: "1",
        placeholder: "Enter page number",
        clean: util.types.toInt,
      }),
      userPageLimit: input({
        label: "Limit (user pages)",
        comments: "How many records to show per page of users.",
        type: "string",
        default: "25",
        example: "25",
        placeholder: "Enter page size",
        clean: util.types.toInt,
      }),
    },
  }),
};

export const listUsersInputs = {
  connection,
  fetchAll,
  pagination: structuredObjectInput({
    label: "Pagination",
    required: false,
    comments: "Page navigation controls.",
    inputs: { page, limit },
  }),
};
