import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { deleteRoutineExamplePayload } from "../../examplePayloads";
import { deleteRoutineInputs } from "../../inputs";
import { deleteRoutineOutputSchema } from "../../outputSchemas";

export const deleteRoutine = action({
  display: {
    description:
      "Deletes the routine specified by routine ID from the dataset.",
    label: "Delete Routine",
  },
  examplePayload: deleteRoutineExamplePayload,
  inputs: deleteRoutineInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteRoutineOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    _context,
    { connectionInput, datasetId, projectId, routineId },
  ) => {
    const client = createClient(connectionInput);
    await client.routines.delete({
      datasetId: datasetId || undefined,
      projectId: projectId || undefined,
      routineId: routineId || undefined,
    });
    return { data: {} };
  },
  examplePerform: async () => deleteRoutineExamplePayload,
});
