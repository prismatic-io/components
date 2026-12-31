import { action, PerformSafety } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { DEFAULT_ROLE } from "../../constants";
import { summarizeTextExamplePayload } from "../../examplePayloads";
import { summarizeTextInputs } from "../../inputs";
import { summarizeTextOutputSchema } from "../../outputSchemas/summarizeText";

const summarizeText = action({
  display: {
    label: "Summarize Text",
    description: "Summarizes a given text.",
  },
  inputs: summarizeTextInputs,
  perform: async (_context, params) => {
    const client = createClient(params.connection);
    const data = await client.chat.completions.create({
      model: params.model,
      messages: [
        {
          role: DEFAULT_ROLE,
          content: `Summarize the following text.\n\nText:\n""""""\n${params.textToSummarize}\n""""""\n\nSummary:`,
        },
      ],
    });
    return { data: data.choices };
  },
  examplePayload: summarizeTextExamplePayload,
  outputSchema: summarizeTextOutputSchema,
  performSafety: PerformSafety.NOT_ALLOWED,
});

export default { summarizeText };
