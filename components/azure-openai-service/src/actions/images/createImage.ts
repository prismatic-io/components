import { action, PerformSafety } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { createImageExamplePayload } from "../../examplePayloads";
import { createImageInputs } from "../../inputs";
import { createImageOutputSchema } from "../../outputSchemas/createImage";
import type { ImageSize } from "../../types";

const createImage = action({
  display: {
    label: "Create Image",
    description: "Generates one or more images from a text prompt.",
  },
  inputs: createImageInputs,
  perform: async (_context, params) => {
    const client = createClient(params.connection);
    const { data } = await client.images.generate({
      model: params.model,
      prompt: params.prompt,
      n: params.numImages,
      size: params.imageSize ? (params.imageSize as ImageSize) : undefined,
    });
    return { data };
  },
  examplePayload: createImageExamplePayload,
  outputSchema: createImageOutputSchema,
  performSafety: PerformSafety.NOT_ALLOWED,
});

export default { createImage };
