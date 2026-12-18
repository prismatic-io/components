import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { getRoutineExamplePayload } from "../../examplePayloads";
import { getRoutineInputs } from "../../inputs";
import { routineOutputSchema } from "../../outputSchemas";

export const getRoutine = action({
  display: {
    description: "Gets the specified routine resource by routine ID.",
    label: "Get Routine",
  },
  examplePayload: getRoutineExamplePayload,
  inputs: getRoutineInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: routineOutputSchema,
  }),
  performSafety: "safe",
  perform: async (
    _context,
    { connectionInput, datasetId, projectId, readMask, routineId },
  ) => {
    const client = createClient(connectionInput);
    const { data } = await client.routines.get({
      datasetId: datasetId || undefined,
      projectId: projectId || undefined,
      routineId: routineId || undefined,
      readMask: readMask || undefined,
    });
    return { data } as typeof getRoutineExamplePayload;
  },
});
