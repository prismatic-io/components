import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { deleteTopicExamplePayload } from "../../examplePayloads";
import { deleteTopicInputs } from "../../inputs";
import { deleteTopicOutputSchema } from "../../outputSchemas";

export const deleteTopic = action({
  display: {
    label: "Delete Topic",
    description: "Deletes the topic with the given name.",
  },
  examplePayload: deleteTopicExamplePayload,
  inputs: deleteTopicInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteTopicOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (_context, { connectionInput, projectId, topic, topicNameOrFullFormat }) => {
    const client = createClient(connectionInput);
    const topicName = topicNameOrFullFormat ? topic : `projects/${projectId}/topics/${topic}`;
    const { data } = await client.projects.topics.delete({
      topic: topicName,
    });
    return {
      data,
    };
  },
  examplePerform: async () => deleteTopicExamplePayload,
});
