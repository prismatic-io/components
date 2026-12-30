import { util } from "@prismatic-io/spectral";
import { handleErrors } from "@prismatic-io/spectral/http";
import type { RequestConfig, SerializedRequestError } from "../types";

const withoutRequestBody = ({
  body: _body,
  data: _data,
  ...config
}: RequestConfig): RequestConfig => config;

export const serializeRequestError = (error: unknown): string => {
  const parsed = util.types.toObject(
    util.types.toJSON(handleErrors(error)),
  ) as SerializedRequestError;
  if (parsed.config) {
    parsed.config = withoutRequestBody(parsed.config);
  }
  if (parsed.response?.config) {
    parsed.response.config = withoutRequestBody(parsed.response.config);
  }
  return util.types.toJSON(parsed);
};
