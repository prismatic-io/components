import { carrierCode, connectionInput } from "../../common";

export const selectPackagesInputs = {
  carrierCode: {
    ...carrierCode,
    comments: "The carrier code to list packages for.",
    dataSource: undefined,
  },
  connectionInput,
};
