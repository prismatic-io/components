import { input, util } from "@prismatic-io/spectral";
import { connectionInput, imageSizeInput, modelInput } from "./common";

const numImages = input({
  label: "Number of Images",
  type: "string",
  comments: "The number of images to generate. Must be between 1 and 10.",
  required: true,
  default: "1",
  example: "3",
  placeholder: "Enter number of images",
  clean: util.types.toNumber,
});

const promptInput = input({
  label: "Prompt",
  type: "string",
  comments:
    "A text description of the desired image(s). The maximum length is 1000 characters.",
  required: true,
  placeholder: "Enter image description",
  clean: util.types.toString,
  example: "A cute baby sea otter",
});

export const createImageInputs = {
  connection: connectionInput,
  model: { ...modelInput, default: "dall-e-3", example: "dall-e-3" },
  prompt: promptInput,
  numImages,
  imageSize: imageSizeInput,
};
