import { action, outputSchema } from "@prismatic-io/spectral";
import { archiveMemberOutputSchema } from "../../../outputSchemas";
import { archiveMemberExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { archiveMemberInputs } from "../../../inputs";

export const archiveMember = action({
  display: {
    label: "Archive Member",
    description: "Archive a list member",
  },
  examplePayload: archiveMemberExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: archiveMemberOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    await client.delete(
      `/lists/${params.listId}/members/${encodeURIComponent(params.subscriberHash)}`,
    );
    return {
      data: {
        success: true,
        id: params.subscriberHash,
        message: "Member archived successfully",
      },
    };
  },
  examplePerform: async () => archiveMemberExamplePayload,
  inputs: archiveMemberInputs,
});

export default archiveMember;
