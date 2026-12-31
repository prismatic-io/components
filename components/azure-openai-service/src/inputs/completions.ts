import { input, util } from "@prismatic-io/spectral";
import { connectionInput, messagesInput, modelInput } from "./common";

const textToSummarizeInput = input({
  label: "Text to Summarize",
  type: "string",
  required: true,
  comments: "The text content to summarize into a shorter form.",
  placeholder: "Enter text to summarize",
  example:
    "Two independent experiments reported their results this morning at CERN, Europe's high-energy physics laboratory near Geneva in Switzerland. Both show convincing evidence of a new boson particle weighing around 125 gigaelectronvolts, which so far fits predictions of the Higgs previously made by theoretical physicists. As a layman I would say: 'I think we have it'. Would you agree? Rolf-Dieter Heuer, CERN's director-general, asked the packed auditorium. The physicists assembled there burst into applause.",
  clean: util.types.toString,
});

export const createCompletionsInputs = {
  connection: connectionInput,
  model: modelInput,
  messages: {
    ...messagesInput,
    default: JSON.stringify(
      [
        "How are you today?",
        "What is Azure OpenAI?",
        "Why do children love dinosaurs?",
        "Generate a proof of Euler's identity",
        "Describe in single words only the good things that come into your mind about your mother.",
      ],
      null,
      2,
    ),
  },
};

export const summarizeTextInputs = {
  connection: connectionInput,
  model: modelInput,
  textToSummarize: textToSummarizeInput,
};
