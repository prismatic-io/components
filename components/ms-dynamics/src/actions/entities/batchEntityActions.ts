import { action, PerformSafety, util } from "@prismatic-io/spectral";
import { createCrmClient } from "../../client";
import { EXAMPLE_BATCH_RECORD_ID } from "../../constants";
import { batchEntityActionsExamplePayload } from "../../examplePayloads";
import { batchEntityActionsInputs } from "../../inputs";
import { batchEntityActionsOutputSchema } from "../../outputSchemas";
import { toBatchFailure, toBatchOperationResults } from "../../util";

export const batchEntityActions = action({
  display: {
    label: "Run Batch Operations",
    description:
      "Performs multiple create, update, or delete operations on Microsoft Dynamics 365 CRM entity records, as a single transaction or independently with a result per operation.",
  },
  inputs: batchEntityActionsInputs,
  examplePayload: batchEntityActionsExamplePayload,
  outputSchema: batchEntityActionsOutputSchema,
  perform: async (context, params) => {
    const client = await createCrmClient(params.connection, context.debug.enabled);
    client.startBatch();
    for (const action of params.actions) {
      if (action.action === "create") {
        client.create({
          data: action.data,
          collection: action.collection,
          returnRepresentation: util.types.toBool(action.returnRepresentation),
        });
      }
      if (action.action === "update") {
        client.update({
          key: action.key,
          collection: action.collection,
          data: action.data,
          returnRepresentation: util.types.toBool(action.returnRepresentation),
        });
      }
      if (action.action === "delete") {
        client.deleteRecord({ key: action.key, collection: action.collection });
      }
    }
    try {
      if (params.continueOnError) {
        const raw = await client.executeBatch({ inChangeSet: false, continueOnError: true });
        return { data: toBatchOperationResults(params.actions, raw) };
      }
      const result = await client.executeBatch();
      return { data: result };
    } catch (error) {
      throw toBatchFailure(error);
    }
  },
  performSafety: PerformSafety.NOT_ALLOWED,
  examplePerform: async (_context, params) => {
    if (!params.continueOnError) return batchEntityActionsExamplePayload;
    const raw = params.actions.map((item) =>
      item.action === "create" ? EXAMPLE_BATCH_RECORD_ID : true
    );
    return { data: toBatchOperationResults(params.actions, raw) };
  },
});
