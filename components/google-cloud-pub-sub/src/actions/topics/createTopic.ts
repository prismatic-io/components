import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { createTopicExamplePayload } from "../../examplePayloads";
import { createTopicInputs } from "../../inputs";
import { createTopicOutputSchema } from "../../outputSchemas";

export const createTopic = action({
  display: {
    description: "Creates the given topic with the given name.",
    label: "Create Topic",
  },
  inputs: createTopicInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createTopicOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async ({ logger }, { connectionInput, projectId, topic, additionalFields }) => {
    const client = createClient(connectionInput);
    try {
      const { data } = await client.projects.topics.create({
        name: `projects/${projectId}/topics/${topic}`,
        requestBody: {
          labels: additionalFields.labels || undefined,
          messageStoragePolicy: additionalFields.messageStoragePolicy || undefined,
          kmsKeyName: additionalFields.kmsKeyName || undefined,
          schemaSettings: additionalFields.schemaSettings || undefined,
          satisfiesPzs: additionalFields.satisfiesPzs || undefined,
          messageRetentionDuration: additionalFields.messageRetentionDuration || undefined,
        },
      });
      return { data: { ...data, alreadyExisted: false } };
    } catch (error: unknown) {
      if (typeof error === "object" && error !== null && "code" in error && error.code === 409) {
        logger.warn("Skipping creation of topic because it already exists.");
        return {
          data: {
            name: `projects/${projectId}/topics/${topic}`,
            alreadyExisted: true,
          },
        };
      }
      throw error;
    }
  },
  examplePerform: async () => createTopicExamplePayload,
  examplePayload: createTopicExamplePayload,
});
