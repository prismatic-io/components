import type { Content } from "@google/genai";
import { action, outputSchema } from "@prismatic-io/spectral";
import { createGeminiClient } from "../../client";
import { sendMessageExamplePayload as examplePayload } from "../../examplePayloads/chat";
import { sendMessageInputs } from "../../inputs/chat";
import { sendMessageOutputSchema } from "../../outputSchemas";

export const sendMessage = action({
  display: {
    label: "Send Message",
    description:
      "Sends a message to the chat. Supports providing historical messages to continue a conversation.",
  },
  inputs: sendMessageInputs,
  performSafety: "notAllowed",
  perform: async (
    context,
    {
      connection,
      model,
      generationConfig: {
        temperature,
        maxOutputTokens,
        topK,
        topP,
        safetySettings,
        history,
      },
      extraParameters,
      prompt,
    },
  ) => {
    const client = createGeminiClient(connection);
    const data = client.chats.create({
      model,
      config: {
        temperature,
        maxOutputTokens,
        topK,
        topP,
        safetySettings,
        ...extraParameters,
      },
      history: history as Content[],
    });

    const response = await data.sendMessage({
      message: prompt,
    });

    return {
      data: response,
    };
  },
  examplePerform: async () => examplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: sendMessageOutputSchema,
  }),
  examplePayload,
});
