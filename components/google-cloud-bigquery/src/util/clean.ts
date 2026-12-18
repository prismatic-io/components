import { util } from "@prismatic-io/spectral";
import { LOOK_BACK_DATE_PATTERN } from "../constants";

export const cleanString = (value: unknown): string | undefined => {
  const str = util.types.toString(value);
  return str ? str : undefined;
};

export const jsonInputClean = (value: unknown) => {
  if (typeof value === "string") {
    if (value.trim() !== "") {
      return JSON.parse(value);
    }
    return undefined;
  }
  if (value !== null && value !== undefined) {
    return value;
  }
  return undefined;
};

export const valueListInputClean = (value: unknown) => {
  if (Array.isArray(value) && value.length >= 1 && value[0] !== "000xxx") {
    return value as string[];
  }
  return undefined;
};

export const cleanDatasetId = (value: unknown): string | undefined => {
  const str = util.types.toString(value);
  if (!str) return undefined;
  const parts = str.split(":");
  return parts.length > 1 ? parts[parts.length - 1] : str;
};

export const cleanTableId = (value: unknown): string | undefined => {
  const str = util.types.toString(value);
  if (!str) return undefined;
  const parts = str.split(".");
  return parts.length > 1 ? parts[parts.length - 1] : str;
};

export const lookBackDateClean = (value: unknown): string => {
  if (
    value === undefined ||
    value === null ||
    (typeof value === "string" && value.trim() === "")
  ) {
    return "";
  }

  const raw =
    typeof value === "string" ? value.trim() : util.types.toString(value);
  const match =
    typeof value === "string" ? raw.match(LOOK_BACK_DATE_PATTERN) : null;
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
