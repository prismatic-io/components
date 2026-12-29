import { dataSource } from "@prismatic-io/spectral";
import { IOCS_QUERIES_IOC_TYPES_V1 } from "../constants";
import { selectIocTypeExamplePayload } from "../examplePayloads";
import { selectIocTypeInputs } from "../inputs";
import { listIocMetadata } from "../utils";

export const selectIocType = dataSource({
  display: {
    label: "Select Indicator Type",
    description:
      "Select a custom indicator type supported by the connected tenant.",
  },
  inputs: selectIocTypeInputs,
  dataSourceType: "picklist",
  perform: async (_context, { connection }) => ({
    result: await listIocMetadata(connection, IOCS_QUERIES_IOC_TYPES_V1),
  }),
  examplePayload: selectIocTypeExamplePayload,
});
