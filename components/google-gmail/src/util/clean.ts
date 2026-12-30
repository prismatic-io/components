import { type KeyValuePair, util } from "@prismatic-io/spectral";
import { DEFAULT_USER_ID } from "../constants";
import type { Attachment } from "../types";

export const cleanAttachmentsData = (attachments: unknown): Attachment[] => {
  let attachmentsData = attachments;
  if (!attachmentsData) {
    return [];
  }

  if (typeof attachmentsData === "string") {
    try {
      attachmentsData = JSON.parse(attachmentsData);
    } catch (error) {
      throw new Error(`Attachments data is not a valid JSON string: ${error}`);
    }
  }

  if (!Array.isArray(attachmentsData)) {
    throw new Error("Attachments must be an array");
  }

  if (attachmentsData.length === 0) {
    return [];
  }

  return (attachmentsData as KeyValuePair[]).map((attachment, index) => {
    if (typeof attachment !== "object" || attachment === null) {
      throw new Error(`Attachment at index ${index} is not an object`);
    }

    const { key, value } = attachment;

    if (typeof key !== "string") {
      throw new Error(`Attachment at index ${index} does not have a valid 'key' property`);
    }

    if (value === undefined) {
      throw new Error(`Attachment at index ${index} does not have a 'value' property`);
    }

    let bufferContent: Buffer;
    try {
      bufferContent = util.types.toBufferDataPayload(value).data;
    } catch (error) {
      throw new Error(
        `Attachment at index ${index} does not have a valid 'value' property that can be parsed to Buffer: ${error}`,
      );
    }

    return {
      filename: key,
      content: bufferContent,
    };
  });
};

const parseLabelIdsString = (value: string): unknown => {
  const trimmed = value.trim();
  if (!trimmed) {
    return [];
  }
  if (!trimmed.startsWith("[")) {
    return [trimmed];
  }
  try {
    return JSON.parse(trimmed);
  } catch (error) {
    throw new Error(`Label IDs is not a valid JSON array: ${error}`);
  }
};

export const cleanLabelIdsInput = (value: unknown): string[] => {
  if (value === undefined || value === null) {
    return [];
  }
  const labelIds = typeof value === "string" ? parseLabelIdsString(value) : value;
  if (!Array.isArray(labelIds)) {
    throw new Error("Label IDs must be a list of label IDs.");
  }
  return labelIds.map((labelId: unknown) => util.types.toString(labelId));
};

export const cleanNumberInput = (value: unknown): number | undefined =>
  value ? util.types.toNumber(value) : undefined;

export const cleanStringInput = (value: unknown): string | undefined =>
  value ? util.types.toString(value) : undefined;

export const cleanOptionalString = (value: unknown): string | undefined =>
  util.types.toString(value) || undefined;

const toList = (values: unknown): unknown[] => {
  if (util.types.isString(values) && values !== "") {
    return [values];
  }
  return (values as unknown[]) || [];
};

export const cleanStringList = (values: unknown): string[] =>
  toList(values).map((value: unknown) => util.types.toString(value));

export const cleanEmailList = (values: unknown): string =>
  toList(values)
    .map((value) => util.types.toString(value))
    .join(", ");

export const cleanUserId = (value: unknown): string =>
  util.types.toString(value) || DEFAULT_USER_ID;
