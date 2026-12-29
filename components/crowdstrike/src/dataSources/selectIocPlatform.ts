import { dataSource } from "@prismatic-io/spectral";
import { IOCS_QUERIES_PLATFORMS_V1 } from "../constants";
import { selectIocPlatformExamplePayload } from "../examplePayloads";
import { selectIocPlatformInputs } from "../inputs";
import { listIocMetadata } from "../utils";

export const selectIocPlatform = dataSource({
  display: {
    label: "Select Indicator Platform",
    description: "Select an operating system a custom indicator can apply to.",
  },
  inputs: selectIocPlatformInputs,
  dataSourceType: "picklist",
  perform: async (_context, { connection }) => ({
    result: await listIocMetadata(connection, IOCS_QUERIES_PLATFORMS_V1),
  }),
  examplePayload: selectIocPlatformExamplePayload,
});
