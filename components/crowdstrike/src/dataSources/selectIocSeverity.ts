import { dataSource } from "@prismatic-io/spectral";
import { IOCS_QUERIES_SEVERITIES_V1 } from "../constants";
import { selectIocSeverityExamplePayload } from "../examplePayloads";
import { selectIocSeverityInputs } from "../inputs";
import { listIocMetadata } from "../utils";

export const selectIocSeverity = dataSource({
  display: {
    label: "Select Indicator Severity",
    description: "Select a severity a custom indicator can record on matches.",
  },
  inputs: selectIocSeverityInputs,
  dataSourceType: "picklist",
  perform: async (_context, { connection }) => ({
    result: await listIocMetadata(connection, IOCS_QUERIES_SEVERITIES_V1),
  }),
  examplePayload: selectIocSeverityExamplePayload,
});
