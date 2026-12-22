import { carrierCode, connectionInput } from "../../common";

export const selectServicesInputs = {
  carrierCode: {
    ...carrierCode,
    comments: "The carrier code to list services for.",
    dataSource: undefined,
  },
  connectionInput,
};
