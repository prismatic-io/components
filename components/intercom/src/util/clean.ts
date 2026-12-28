import { util } from "@prismatic-io/spectral";
import { LOOK_BACK_DATE_PATTERN } from "../constants";

const isBlank = (value: unknown): boolean =>
  util.types.toString(value).trim() === "";

const requireJsonObject = (parsed: unknown): object => {
  if (util.types.isString(parsed)) {
    throw new Error(
      "Expected valid JSON. Check the value for a missing quote, comma, or brace.",
    );
  }

  return parsed as object;
};

export const cleanNumber = (value: unknown): number | undefined =>
  isBlank(value) ? undefined : util.types.toNumber(value);

export const cleanBoolean = (value: unknown): boolean | undefined =>
  isBlank(value) ? undefined : util.types.toBool(value);

export const cleanObject = (value: unknown): object | undefined =>
  isBlank(value) ? undefined : requireJsonObject(util.types.toObject(value));

export const cleanString = (value: unknown): string | undefined =>
  isBlank(value) ? undefined : util.types.toString(value);

export const lookBackDateClean = (value: unknown): string => {
  const raw = util.types.toString(value).trim();
  if (raw === "") {
    return "";
  }

  const match = raw.match(LOOK_BACK_DATE_PATTERN);
  if (!match) {
    throw new Error(
      `Look-back Date must be a date in YYYY-MM-DD format. Received: ${raw}`,
    );
  }

  const [, yearStr, monthStr, dayStr] = match;
  const year = util.types.toNumber(yearStr);
  const month = util.types.toNumber(monthStr);
  const day = util.types.toNumber(dayStr);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    throw new Error(
      `Look-back Date must be a date in YYYY-MM-DD format. Received: ${raw}`,
    );
  }

  if (parsed.getTime() > Date.now()) {
    throw new Error(`Look-back Date cannot be a future date. Received: ${raw}`);
  }

  return parsed.toISOString();
};
