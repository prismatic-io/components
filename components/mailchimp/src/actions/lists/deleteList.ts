import { action, outputSchema } from "@prismatic-io/spectral";
import { deleteListOutputSchema } from "../../outputSchemas";
import { deleteListExamplePayload } from "../../examplePayloads";
import { createClient } from "../../client";
import { deleteListInputs } from "../../inputs";

export const deleteList = action({
  display: {
    label: "Delete List",
    description: "Delete a list from the Mailchimp account.",
  },
  examplePayload: deleteListExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteListOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    await client.delete(`/lists/${params.listId}`);
    return {
      data: {
        success: true,
        id: params.listId,
        message: "List deleted successfully",
      },
    };
  },
  examplePerform: async () => deleteListExamplePayload,
  inputs: deleteListInputs,
});

export default deleteList;
