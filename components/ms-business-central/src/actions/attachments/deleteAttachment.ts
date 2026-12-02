import { action, outputSchema } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../../client";
import { deleteAttachmentExamplePayload } from "../../examplePayloads";
import { deleteAttachmentInputs } from "../../inputs";
import { deleteAttachmentOutputSchema } from "../../outputSchemas";

export const deleteAttachment = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: deleteAttachmentOutputSchema }),
  display: {
    label: "Delete Attachment",
    description: "Delete an attachment object in Business Central.",
  },
  performSafety: "notAllowed",
  perform: async (context, { attachmentId, companyId, connection }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    await client.delete(`/companies(${companyId})/attachments(${attachmentId})`);

    return {
      data: { success: true, id: attachmentId, message: "Attachment deleted successfully" },
    };
  },
  examplePerform: async () => deleteAttachmentExamplePayload,
  inputs: deleteAttachmentInputs,
  examplePayload: deleteAttachmentExamplePayload,
});
