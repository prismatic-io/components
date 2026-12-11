import { type KeyValuePair, util } from "@prismatic-io/spectral";
import FormData from "form-data";
import type { IntentApiResponse } from "../types";

const binaryBytesOf = (value: unknown): Buffer | undefined => {
  if (Buffer.isBuffer(value)) {
    return value;
  }
  if (ArrayBuffer.isView(value)) {
    return Buffer.from(value.buffer, value.byteOffset, value.byteLength);
  }
  if (value instanceof ArrayBuffer) {
    return Buffer.from(value);
  }
  if (util.types.isBufferDataPayload(value)) {
    return util.types.toBufferDataPayload(value).data;
  }
  return undefined;
};

export const buildRawRequestBody = (
  data: unknown,
  formData: KeyValuePair<unknown>[] | undefined,
  fileData: KeyValuePair<unknown>[] | undefined,
  fileDataFileNames: Record<string, unknown> | undefined,
): unknown => {
  const fields = formData ?? [];
  const files = fileData ?? [];
  if (!fields.length && !files.length) {
    return data;
  }
  if (data) {
    throw new Error("Cannot specify both Data and File/Form Data.");
  }

  const form = new FormData();
  for (const { key, value } of fields) {
    const bytes = binaryBytesOf(value);
    if (bytes) {
      const contentType = util.types.isBufferDataPayload(value)
        ? value.contentType
        : undefined;
      form.append(key, bytes, contentType ? { contentType } : undefined);
    } else {
      form.append(key, util.types.toString(value));
    }
  }
  for (const { key, value } of files) {
    const { data: bytes, contentType } = util.types.toBufferDataPayload(value);
    form.append(key, bytes, {
      filename: util.types.toString(fileDataFileNames?.[key]) || key,
      contentType,
    });
  }
  return form;
};

export const listEnvelope = <T>(items: T[]): IntentApiResponse<T[]> => ({
  response: items,
  version: "1.0",
});
