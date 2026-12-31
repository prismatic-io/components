import { input, util } from "@prismatic-io/spectral";
import { DEFAULT_MODEL } from "../constants";
import type { ImageSize } from "../types";

export const connectionInput = input({
  label: "Connection",
  type: "connection",
  required: true,
  comments: "The Azure OpenAI Service or OpenAI API connection to use.",
});

export const modelInput = input({
  label: "Model / Deployment Name",
  type: "string",
  required: true,
  example: "gpt-4o",
  default: DEFAULT_MODEL,
  placeholder: "Enter model or deployment name",
  clean: util.types.toString,
  dataSource: "selectModel",
  comments:
    "Specifies either the model deployment name (when using Azure OpenAI) or model name (when using OpenAI). See available models at https://developers.openai.com/api/docs/models.",
});

export const messagesInput = input({
  label: "Messages",
  type: "code",
  language: "json",
  required: true,
  comments:
    "An array of message objects with 'role' (system, user, or assistant) and 'content' properties.",
  default: JSON.stringify(
    [
      { role: "system", content: "You are a helpful assistant." },
      { role: "user", content: "Who won the world series in 2020?" },
      {
        role: "assistant",
        content: "The Los Angeles Dodgers won the World Series in 2020.",
      },
      { role: "user", content: "Where was it played?" },
    ],
    null,
    2,
  ),
  clean: util.types.toObject,
});

export const imageSizeInput = input({
  label: "Image Size",
  type: "string",
  required: false,
  comments:
    "The size of the generated images. Must be one of 1792x1024, 1024x1792, or 1024x1024.",
  default: "1024x1024",
  placeholder: "Select image size",
  model: [
    { label: "1792x1024", value: "1792x1024" },
    { label: "1024x1792", value: "1024x1792" },
    { label: "1024x1024", value: "1024x1024" },
  ],
  clean: (value): ImageSize => util.types.toString(value) as ImageSize,
});
