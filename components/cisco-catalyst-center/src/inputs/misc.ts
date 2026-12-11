import { inputs as httpClientInputs } from "@prismatic-io/spectral/dist/clients/http";
import { connection } from "./common";

const { debugRequest, ...rawRequestHttpInputs } = httpClientInputs;

export const rawRequestInputs = {
  connection,
  ...rawRequestHttpInputs,
  url: {
    ...rawRequestHttpInputs.url,
    comments:
      "Input the path only, starting with a slash (e.g. /dna/intent/api/v1/network-device). The appliance address and the session token are supplied by the connection.",
    example: "/dna/intent/api/v1/network-device",
  },
  data: {
    ...rawRequestHttpInputs.data,
    comments:
      "The HTTP body payload to send to the URL. A JSON body needs a Content-Type: application/json header; without one, a text body sent with POST, PUT or PATCH goes out as application/x-www-form-urlencoded.",
  },
};
