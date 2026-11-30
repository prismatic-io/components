import { type KeyValuePair, util } from "@prismatic-io/spectral";

export const toOptionalString = (value: unknown): string | undefined =>
  value ? util.types.toString(value) : undefined;

export const toOptionalNumber = (value: unknown): number | undefined =>
  value ? util.types.toNumber(value) : undefined;

export const toStringList = (values: unknown): string[] =>
  Array.isArray(values)
    ? values
        .map((value) => util.types.toString(value).trim())
        .filter((value) => value.length > 0)
    : [];

export const toKeyValueObject = (values: unknown): Record<string, unknown> =>
  util.types.keyValPairListToObject((values || []) as KeyValuePair[]);
