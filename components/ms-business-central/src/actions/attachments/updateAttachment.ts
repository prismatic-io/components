import { action, outputSchema } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../../client";
import { IF_MATCH_ANY, SUCCESS_PAYLOAD } from "../../constants";
import { updateAttachmentExamplePayload } from "../../examplePayloads";
import { updateAttachmentInputs } from "../../inputs";
import { updateAttachmentOutputSchema } from "../../outputSchemas";

export const updateAttachment = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: updateAttachmentOutputSchema }),
  display: {
    label: "Update Attachment",
    description: "Update the attachment content in Business Central.",
  },
  performSafety: "notAllowed",
  perform: async (context, { attachmentId, companyId, connection, attachmentContent }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);

    await client.patch(
      `/companies(${companyId})/attachments(${attachmentId})/attachmentContent`,
      attachmentContent.data,
      {
        headers: IF_MATCH_ANY,
      },
    );

    return SUCCESS_PAYLOAD;
  },
  examplePerform: async () => updateAttachmentExamplePayload,
  inputs: updateAttachmentInputs,
  examplePayload: updateAttachmentExamplePayload,
});
