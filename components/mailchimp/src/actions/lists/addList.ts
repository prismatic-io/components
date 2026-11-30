import { action, outputSchema } from "@prismatic-io/spectral";
import { addListOutputSchema } from "../../outputSchemas";
import { addListExamplePayload } from "../../examplePayloads";
import { createClient } from "../../client";
import { addListInputs } from "../../inputs";

export const addList = action({
  display: {
    label: "Add List",
    description: "Create a new list in the Mailchimp account.",
  },
  examplePayload: addListExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: addListOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.post("/lists", {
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
  examplePerform: async () => addListExamplePayload,
  inputs: addListInputs,
});

export default addList;
