import { input, util } from "@prismatic-io/spectral";
import { connectionInput, messagesInput, modelInput } from "./common";

const numChoicesInput = input({
  label: "Number of Choices",
  type: "string",
  comments:
    "How many chat completion choices to generate for each input message.",
  default: "1",
  example: "3",
  placeholder: "Enter number of choices",
  required: false,
  clean: util.types.toNumber,
});

const temperatureInput = input({
  label: "Temperature",
  type: "string",
  comments:
    "What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, while lower values like 0.2 will make it more focused and deterministic.",
  required: false,
  default: "1",
  example: "0.7",
  placeholder: "Enter temperature",
  clean: util.types.toNumber,
});

const topPInput = input({
  label: "Top P",
  type: "string",
  comments:
    "An alternative to sampling with temperature, called nucleus sampling, where the model considers the results of the tokens with top_p probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered.",
  required: false,
  default: "1",
  example: "0.9",
  placeholder: "Enter top_p value",
  clean: util.types.toNumber,
});

export const createChatCompletionInputs = {
  connection: connectionInput,
  model: modelInput,
  messages: messagesInput,
  temperature: temperatureInput,
  topP: topPInput,
  numChoices: numChoicesInput,
};
