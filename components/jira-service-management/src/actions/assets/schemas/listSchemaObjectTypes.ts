import { action, outputSchema } from "@prismatic-io/spectral";
import { createAssetsClient } from "../../../client";
import { listSchemaObjectTypesExamplePayload } from "../../../examplePayloads";
import { listSchemaObjectTypesInputs } from "../../../inputs";
import { listSchemaObjectTypesOutputSchema } from "../../../outputSchemas";

export const listSchemaObjectTypes = action({
  display: {
    label: "List Schema Object Types",
    description:
      "Returns all object types defined in the specified Assets/CMDB object schema.",
  },
  inputs: listSchemaObjectTypesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listSchemaObjectTypesOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    context,
    { connection, assetSchemaId, additionalQueryParams },
  ) => {
    const { client } = await createAssetsClient(
      connection,
      context.debug.enabled,
    );
    const { data } = await client.get(
      `/objectschema/${assetSchemaId}/objecttypes`,
      { params: { ...additionalQueryParams } },
    );
    return { data };
  },
  examplePerform: async () => listSchemaObjectTypesExamplePayload,
  examplePayload: listSchemaObjectTypesExamplePayload,
});
