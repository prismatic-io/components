import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { getJobExamplePayload } from "../../examplePayloads";
import { getJobInputs } from "../../inputs";
import { jobOutputSchema } from "../../outputSchemas";

export const getJob = action({
  display: {
    description: "Returns information about a specific job.",
    label: "Get Job",
  },
  examplePayload: getJobExamplePayload,
  inputs: getJobInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: jobOutputSchema,
  }),
  performSafety: "safe",
  perform: async (
    _context,
    { connectionInput, projectId, jobId, location },
  ) => {
    const client = createClient(connectionInput);
    const { data } = await client.jobs.get({
      projectId: projectId || undefined,
      jobId: jobId || undefined,
      location: location || undefined,
    });
    return { data } as typeof getJobExamplePayload;
  },
});
