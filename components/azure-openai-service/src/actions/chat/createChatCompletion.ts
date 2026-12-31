import { action, PerformSafety } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { createChatCompletionExamplePayload } from "../../examplePayloads";
import { createChatCompletionInputs } from "../../inputs";
import { chatCompletionOutputSchema } from "../../outputSchemas/chatCompletion";

const createChatCompletion = action({
  display: {
    label: "Create Chat Completion",
    description: "Creates a chat completion for a sequence of messages.",
  },
  inputs: createChatCompletionInputs,
  perform: async (_context, params) => {
    const client = createClient(params.connection);
    const data = await client.chat.completions.create({
      model: params.model,
      messages: params.messages as [],
      temperature: params.temperature || undefined,
      top_p: params.topP || undefined,
      n: params.numChoices || undefined,
    });
    return { data };
  },
  examplePayload: createChatCompletionExamplePayload,
  outputSchema: chatCompletionOutputSchema,
  performSafety: PerformSafety.NOT_ALLOWED,
});

export default { createChatCompletion };
