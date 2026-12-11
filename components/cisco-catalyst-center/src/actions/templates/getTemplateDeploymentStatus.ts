import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { getTemplateDeploymentStatusExamplePayload } from "../../examplePayloads/templates";
import { getTemplateDeploymentStatusInputs } from "../../inputs";
import { getTemplateDeploymentStatusOutputSchema } from "../../outputSchemas";
import type { TemplateDeploymentResponse } from "../../types";

export const getTemplateDeploymentStatus = action({
  display: {
    label: "Get Template Deployment Status",
    description:
      "Retrieve the progress and per-device outcome of a template deployment.",
  },
  inputs: getTemplateDeploymentStatusInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getTemplateDeploymentStatusOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, { connection, deploymentId }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.get<TemplateDeploymentResponse>(
      `${INTENT_API_BASE}/template-programmer/template/deploy/status/${encodeURIComponent(deploymentId)}`,
    );

    return { data };
  },
  examplePayload: getTemplateDeploymentStatusExamplePayload,
});
