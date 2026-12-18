import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { deleteJobExamplePayload } from "../../examplePayloads";
import { deleteJobInputs } from "../../inputs";
import { deleteJobOutputSchema } from "../../outputSchemas";

export const deleteJob = action({
  display: {
    description: "Requests the deletion of the metadata of a job.",
    label: "Delete Job",
  },
  examplePayload: deleteJobExamplePayload,
  inputs: deleteJobInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteJobOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    _context,
    { connectionInput, projectId, jobId, location },
  ) => {
    const client = createClient(connectionInput);
    await client.jobs.delete({
      projectId: projectId || undefined,
      jobId: jobId || undefined,
      location: location || undefined,
    });
    return { data: {} };
  },
  examplePerform: async () => deleteJobExamplePayload,
});
