import { action, outputSchema } from "@prismatic-io/spectral";
import { getAttachmentOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { getAttachmentExamplePayload } from "../../examplePayloads";
import { getAttachmentInputs } from "../../inputs";
import type { Attachment, MultipleItemsResponse } from "../../types";

export const getAttachment = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: getAttachmentOutputSchema }),
  display: {
    label: "Get Attachment",
    description: "Gets an attachment object.",
  },
  performSafety: "notAllowed",
  perform: async (context, { parentType, connection, companyId, parentId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);

    const params = {
      $filter: `parentId eq ${parentId} and parentType eq '${parentType}'`,
    };

    const { data } = await client.get<MultipleItemsResponse<Attachment[]>>(
      `/companies(${companyId})/attachments`,
      {
        params,
      },
    );

    return { data };
  },
  examplePerform: async () => getAttachmentExamplePayload,
  inputs: getAttachmentInputs,
  examplePayload: getAttachmentExamplePayload,
});
