import { action, PerformSafety } from "@prismatic-io/spectral";
import { createCrmClient } from "../../client";
import { queryAttributesExamplePayload } from "../../examplePayloads";
import { queryAttributesInputs } from "../../inputs";
import { queryAttributesOutputSchema } from "../../outputSchemas";

export const queryAttributes = action({
  display: {
    label: "Query Attributes",
    description: "Queries CRM attributes that satisfy the filter expression.",
  },
  inputs: queryAttributesInputs,
  examplePayload: queryAttributesExamplePayload,
  outputSchema: queryAttributesOutputSchema,
  perform: async (context, params) => {
    const client = await createCrmClient(params.connection, context.debug.enabled);

    const result = await client.retrieveAttributes({
      entityKey: params.entityId,
      castType: params.attributeType,
      select: params.fieldNames,
      filter: params.filterExpression,
      expand: params.expandPropertyNames,
    });

    return { data: result };
  },
  performSafety: PerformSafety.NOT_ALLOWED,
  examplePerform: async () => queryAttributesExamplePayload,
});
