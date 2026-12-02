import { inputs as httpClientInputs } from "@prismatic-io/spectral/http";
import { connectionInput } from "./common";

const { debugRequest, ...httpRequestInputs } = httpClientInputs;

export const rawRequestInputs = {
  connection: connectionInput,
  ...httpRequestInputs,
  url: {
    ...httpRequestInputs.url,
    comments:
      "The path to request, relative to the API base URL, which already includes the version. For example, /companies(5d115c9c-44e3-ea11-bb43-000d3a2feca1)/customers.",
  },
};
