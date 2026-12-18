import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { cancelJobExamplePayload } from "../../examplePayloads";
import { cancelJobInputs } from "../../inputs";
import { cancelJobOutputSchema } from "../../outputSchemas";

export const cancelJob = action({
  display: {
    description: "Requests that a job be cancelled.",
    label: "Cancel Job",
  },
  examplePayload: cancelJobExamplePayload,
  inputs: cancelJobInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: cancelJobOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    _context,
    { connectionInput, projectId, jobId, location },
  ) => {
    const client = createClient(connectionInput);
    const { data } = await client.jobs.cancel({
      projectId: projectId || undefined,
      jobId: jobId || undefined,
      location: location || undefined,
    });
    return { data } as typeof cancelJobExamplePayload;
  },
  examplePerform: async () => cancelJobExamplePayload,
});
