import { util } from "@prismatic-io/spectral";

export const jsonInputClean = (value: unknown) => {
  if (value === undefined || value === null) {
    return undefined;
  }
  if (value instanceof Object) {
    return value;
  }
  const text = util.types.toString(value).trim();
  if (text === "") {
    return undefined;
  }
  return JSON.parse(text);
};

export const toOptionalString = (value: unknown): string | undefined =>
  value ? util.types.toString(value) : undefined;
