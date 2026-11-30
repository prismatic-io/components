import { action, outputSchema } from "@prismatic-io/spectral";
import { deleteMemberOutputSchema } from "../../../outputSchemas";
import { deleteMemberExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { deleteMemberInputs } from "../../../inputs";

export const deleteMember = action({
  display: {
    label: "Delete Member",
    description:
      "Delete all personally identifiable information related to a list member, and remove them from a list. This will make it impossible to re-import the list member",
  },
  examplePayload: deleteMemberExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteMemberOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    await client.post(
      `/lists/${params.listId}/members/${encodeURIComponent(params.subscriberHash)}/actions/delete-permanent`,
    );
    return {
      data: {
        success: true,
        id: params.subscriberHash,
        message: "Member permanently deleted successfully",
      },
    };
  },
  examplePerform: async () => deleteMemberExamplePayload,
  inputs: deleteMemberInputs,
});

export default deleteMember;
