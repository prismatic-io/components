import { util } from "@prismatic-io/spectral";

export const toBufferData = (value: unknown): Buffer =>
  util.types.isData(value)
    ? util.types.toData(value).data
    : Buffer.from(typeof value === "string" ? value : JSON.stringify(value));
