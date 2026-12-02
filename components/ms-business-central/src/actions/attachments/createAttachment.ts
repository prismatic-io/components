import { action, outputSchema } from "@prismatic-io/spectral";
import { createAttachmentOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { createAttachmentExamplePayload } from "../../examplePayloads";
import { createAttachmentInputs } from "../../inputs";
import type { Attachment } from "../../types";

export const createAttachment = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: createAttachmentOutputSchema }),
  display: {
    label: "Create Attachment",
    description: "Create a new attachment.",
  },
  performSafety: "notAllowed",
  perform: async (context, { fileName, parentId, parentType, connection, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);

    const payload = {
      fileName,
      parentId,
      parentType,
    };

    const { data } = await client.post<Attachment>(`/companies(${companyId})/attachments`, payload);

    return { data };
  },
  examplePerform: async () => createAttachmentExamplePayload,
  inputs: createAttachmentInputs,
  examplePayload: createAttachmentExamplePayload,
});
