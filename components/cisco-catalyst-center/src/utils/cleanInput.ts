import { util } from "@prismatic-io/spectral";
import { LOOK_BACK_DATE_PATTERN } from "../constants";

export const cleanString = (value: unknown): string | undefined =>
  value === undefined || value === null || value === ""
    ? undefined
    : util.types.toString(value);

export const cleanNumber = (value: unknown): number | undefined =>
  value || value === 0 ? util.types.toNumber(value) : undefined;

export const lookBackDateClean = (value: unknown): number | undefined => {
  const text = util.types.toString(value).trim();
  if (!text) return undefined;

  if (!LOOK_BACK_DATE_PATTERN.test(text)) {
    throw new Error("Look-back Date must be a date in YYYY-MM-DD format.");
  }

  const [year, month, day] = text.split("-").map(Number);
  const start = new Date(Date.UTC(year, month - 1, day));
  if (
    start.getUTCFullYear() !== year ||
    start.getUTCMonth() !== month - 1 ||
    start.getUTCDate() !== day
  ) {
    throw new Error("Look-back Date must be a date in YYYY-MM-DD format.");
  }

  if (start.getTime() > Date.now()) {
    throw new Error("Look-back Date cannot be a future date.");
  }

  return start.getTime();
};

export const asStringArray = (value: unknown): string[] =>
  Array.isArray(value) ? value.map((entry) => util.types.toString(entry)) : [];

export const cleanTrueOrUndefined = (value: unknown): true | undefined =>
  util.types.toBool(value) ? true : undefined;

export const asOptionalStringArray = (value: unknown): string[] | undefined => {
  const entries = asStringArray(value);
  return entries.length ? entries : undefined;
};

export const requireNonEmptyList = <T>(
  value: T[] | undefined,
  label: string,
): T[] => {
  if (!value || value.length === 0) {
    throw new Error(`${label} must contain at least one value.`);
  }
  return value;
};
