import { action, PerformSafety } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { DEFAULT_ROLE } from "../../constants";
import { createCompletionsExamplePayload } from "../../examplePayloads";
import { createCompletionsInputs } from "../../inputs";
import { chatCompletionOutputSchema } from "../../outputSchemas/chatCompletion";

const createCompletions = action({
  display: {
    label: "Create Multiple Chat Completions",
    description: "Generates multiple completions for a set of prompts.",
  },
  inputs: createCompletionsInputs,
  perform: async (_context, params) => {
    const client = createClient(params.connection);
    const prompts = params.messages as string[];
    const data = await client.chat.completions.create({
      model: params.model,
      messages: prompts.map((prompt) => ({
        role: DEFAULT_ROLE,
        content: prompt,
      })),
    });
    return { data };
  },
  examplePayload: createCompletionsExamplePayload,
  outputSchema: chatCompletionOutputSchema,
  performSafety: PerformSafety.NOT_ALLOWED,
});

export default { createCompletions };
