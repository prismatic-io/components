import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listDrivesInputs } from "../../inputs";
import { listDrivesOutputSchema } from "../../outputSchemas";
import { fetchDrives } from "../../util/pagination";
import { listDrivesExamplePayload } from "../../examplePayloads";

export const listDrives = action({
  display: {
    label: "List Drives",
    description: "List all drives",
  },
  inputs: listDrivesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listDrivesOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (_context, params) => {
    const client = createClient(params.connection);
    const { drives } = await fetchDrives({
      drive: client,
      initialParams: {},
      fetchAll: true,
    });
    return { data: drives };
  },
  examplePerform: async (): Promise<{ data: unknown }> => listDrivesExamplePayload,
  examplePayload: listDrivesExamplePayload,
});
