import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { deployTemplateExamplePayload } from "../../examplePayloads/templates";
import { deployTemplateInputs } from "../../inputs";
import { deployTemplateOutputSchema } from "../../outputSchemas";
import type { TemplateDeploymentResponse } from "../../types";

export const deployTemplate = action({
  display: {
    label: "Deploy Template",
    description:
      "Push a configuration template to one or more devices. Catalyst Center runs this asynchronously and returns a deployment ID; poll Get Template Deployment Status with that ID to learn whether the push succeeded.",
  },
  inputs: deployTemplateInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deployTemplateOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => deployTemplateExamplePayload,
  perform: async (
    context,
    { connection, templateId, targetInfo, deploymentOptions },
  ) => {
    const client = await createClient(connection, context.debug.enabled);
    const { isComposite, mainTemplateId, forcePushTemplate } =
      deploymentOptions ?? {};

    const { data } = await client.post<TemplateDeploymentResponse>(
      `${INTENT_API_BASE}/template-programmer/template/deploy`,
      {
        templateId,
        targetInfo,
        isComposite,
        mainTemplateId,
        forcePushTemplate,
      },
    );

    return { data };
  },
  examplePayload: deployTemplateExamplePayload,
});
