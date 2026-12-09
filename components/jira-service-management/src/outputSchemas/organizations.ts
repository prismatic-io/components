import { deleteResultSchema } from "./shared/common";
import {
  sdOrganizationDtoSchema,
  sdPagedDtoOrganizationDtoSchema,
  sdPagedDtoUserDtoSchema,
} from "./shared/serviceDeskModels";

export const listOrganizationsOutputSchema = sdPagedDtoOrganizationDtoSchema;

export const createOrganizationOutputSchema = sdOrganizationDtoSchema;

export const getOrganizationOutputSchema = sdOrganizationDtoSchema;

export const listOrganizationUsersOutputSchema = sdPagedDtoUserDtoSchema;

export const listServiceDeskOrganizationsOutputSchema =
  sdPagedDtoOrganizationDtoSchema;

export const listOrganizationPropertiesOutputSchema = {
  type: "object" as const,
  properties: {
    keys: {
      type: "array",
      items: {
        type: "object",
        properties: {
          key: { type: "string" },
          self: { type: "string" },
        },
      },
    },
  },
};

export const getOrganizationPropertyOutputSchema = {
  type: "object" as const,
  properties: {
    key: { type: "string" },
    value: {},
  },
};

export const deleteOrganizationOutputSchema = deleteResultSchema;

export const deleteOrganizationPropertyOutputSchema = deleteResultSchema;
