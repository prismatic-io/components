import { input, util } from "@prismatic-io/spectral";
import { inputs as httpClientInputs } from "@prismatic-io/spectral/http";
import { myConnectionField, version } from "./common";

const { debugRequest, ...restHttpClientInputs } = httpClientInputs;

export const pageAccessToken = input({
  label: "Page Access Token",
  type: "password",
  required: false,
  comments:
    "Provide a Page access token to authenticate as a Facebook Page instead of the connection's user token. When provided, this token is used for both authentication and the appsecret_proof computation.",
  example: "EAABsbCS...",
  placeholder: "EAABsbCS...",
  clean: util.types.toString,
});

export const rawRequestInputs = {
  connection: myConnectionField,
  version,
  pageAccessToken,
  ...restHttpClientInputs,
  url: {
    ...httpClientInputs.url,
    comments:
      "Input the path only (/me/adaccounts). The base URL is already included (https://graph.facebook.com/v<INPUT_VERSION>.0). For example, to connect to https://graph.facebook.com/v<INPUT_VERSION>.0/me/adaccounts, only /me/adaccounts is entered in this field.",
    example: "/me/adaccounts",
  },
};
