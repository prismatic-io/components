import { util } from "@prismatic-io/spectral";
import { LOOK_BACK_DATE_PATTERN } from "../constants";

export const cleanStringInput = (value: unknown): string | undefined =>
  value ? util.types.toString(value) : undefined;

export const cleanBooleanInput = (value: unknown): boolean | undefined =>
  value ? util.types.toBool(value) : undefined;

export const cleanNumberInput = (value: unknown): number | undefined =>
  value ? util.types.toNumber(value) : undefined;

export const lookBackDateClean = (value: unknown): string => {
  if (
    value === undefined ||
    value === null ||
    (util.types.isString(value) && value.trim() === "")
  ) {
    return "";
  }

  const raw = util.types.isString(value) ? value.trim() : util.types.toString(value);
  const match = util.types.isString(value) ? raw.match(LOOK_BACK_DATE_PATTERN) : null;
  if (!match) {
    throw new Error(`Look-back Date must be a date in YYYY-MM-DD format. Received: ${raw}`);
  }

  const [, yearStr, monthStr, dayStr] = match;
  const year = util.types.toInt(yearStr);
  const month = util.types.toInt(monthStr);
  const day = util.types.toInt(dayStr);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    throw new Error(`Look-back Date must be a date in YYYY-MM-DD format. Received: ${raw}`);
  }

  if (parsed.getTime() > Date.now()) {
    throw new Error(`Look-back Date cannot be a future date. Received: ${raw}`);
  }

  return parsed.toISOString();
};
