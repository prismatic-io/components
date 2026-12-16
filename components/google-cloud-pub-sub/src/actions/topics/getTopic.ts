import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { getTopicExamplePayload } from "../../examplePayloads";
import { getTopicInputs } from "../../inputs";
import { getTopicOutputSchema } from "../../outputSchemas";

export const getTopic = action({
  display: {
    label: "Get Topic",
    description: "Gets the configuration of a topic.",
  },
  inputs: getTopicInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getTopicOutputSchema,
  }),
  examplePayload: getTopicExamplePayload,
  performSafety: "safe",
  perform: async (_context, { connectionInput, projectId, topic, topicNameOrFullFormat }) => {
    const client = createClient(connectionInput);
    const topicName = topicNameOrFullFormat ? topic : `projects/${projectId}/topics/${topic}`;
    const { data } = await client.projects.topics.get({
      topic: topicName,
    });
    return {
      data,
    };
  },
});
