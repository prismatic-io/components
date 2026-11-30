import { action, outputSchema } from "@prismatic-io/spectral";
import { updateListOutputSchema } from "../../outputSchemas";
import { updateListExamplePayload } from "../../examplePayloads";
import { createClient } from "../../client";
import { updateListInputs } from "../../inputs";

export const updateList = action({
  display: {
    label: "Update List",
    description: "Update the information or metadata of a list",
  },
  examplePayload: updateListExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: updateListOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.patch(`/lists/${params.listId}`, {
      name: params.name,
      contact: {
        company: params.company,
        address1: params.address1,
        ...(params.address2 && { address2: params.address2 }),
        city: params.city,
        country: params.country,
        ...(params.phone && { phone: params.phone }),
        ...(params.state && { state: params.state }),
        ...(params.postalCode && { zip: params.postalCode }),
      },
      permission_reminder: params.permissionReminder,
      campaign_defaults: {
        from_name: params.fromName,
        from_email: params.fromEmail,
        subject: params.subject,
        language: params.language,
      },
      email_type_option: params.emailTypeOption,
      marketing_permissions: params.marketingPermissions,
    });
    return { data };
  },
  examplePerform: async () => updateListExamplePayload,
  inputs: updateListInputs,
});

export default updateList;
