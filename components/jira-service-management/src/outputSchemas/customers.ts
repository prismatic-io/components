import {
  sdPagedDtoUserDtoSchema,
  sdUserDtoSchema,
} from "./shared/serviceDeskModels";

export const listCustomersOutputSchema = sdPagedDtoUserDtoSchema;

export const createPortalOnlyCustomerOutputSchema = sdUserDtoSchema;
