import { inputs as httpClientInputs } from "@prismatic-io/spectral/http";
import { connectionInput } from "./common";

const { debugRequest: _debugRequest, ...httpClientInputsWithoutDebug } =
  httpClientInputs;

export const pingInputs = {
  connection: connectionInput,
};

export const rawRequestInputs = {
  connection: connectionInput,
  ...httpClientInputsWithoutDebug,
  url: {
    ...httpClientInputs.url,
    comments:
      "Input the path only (/reporting/facebook-ads), The base URL is already included (https://${dc}.api.mailchimp.com/3.0). For example, to connect to https://${dc}.api.mailchimp.com/3.0/reporting/facebook-ads, only /reporting/facebook-ads is entered in this field.",
    example: "/reporting/facebook-ads",
  },
};
