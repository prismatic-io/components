import { inputs as httpClientInputs } from "@prismatic-io/spectral/http";
import { connectionInput } from "./common";

const { debugRequest: _, ...httpInputsWithoutDebug } = httpClientInputs;

export const rawRequestInputs = {
  connection: connectionInput,
  ...httpInputsWithoutDebug,
  url: {
    ...httpClientInputs.url,
    comments:
      "Input the path only (/v1/images/generations). The base URL is already included (https://api.openai.com). For example, to connect to https://api.openai.com/v1/images/generations, only /v1/images/generations is entered in this field.",
    example: "/v1/images/generations",
    default: "/v1/models",
  },
};
