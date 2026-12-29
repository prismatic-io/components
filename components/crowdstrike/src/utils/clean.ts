import { util } from "@prismatic-io/spectral";
import {
  GROUPING_TAG_PREFIX,
  LOOK_BACK_DATE_PATTERN,
  MAX_ALERTS_QUERY_LIMIT,
} from "../constants";

export const toOptionalString = (value: unknown): string | undefined => {
  if (value === undefined || value === null) {
    return undefined;
  }
  const cleaned = util.types.toString(value).trim();
  return cleaned === "" ? undefined : cleaned;
};

export const toTrimmedString = (value: unknown): string =>
  util.types.toString(value).trim();

const toOptionalNumber = (value: unknown): number | undefined => {
  if (value === undefined || value === null || value === "") {
    return undefined;
  }
  return util.types.toNumber(value);
};

export const toStringList = (value: unknown): string[] => {
  if (value === undefined || value === null || value === "") {
    return [];
  }
  const raw = Array.isArray(value)
    ? value
    : util.types.toString(value).split(",");
  return raw
    .map((entry) => util.types.toString(entry).trim())
    .filter((entry) => entry !== "");
};

export const cleanGroupingTags = (value: unknown): string[] | undefined => {
  const tags = toStringList(value).map((entry) => util.types.toString(entry));
  if (tags.length === 0) {
    return undefined;
  }
  return tags.map((tag) =>
    tag.startsWith(GROUPING_TAG_PREFIX) ? tag : `${GROUPING_TAG_PREFIX}${tag}`,
  );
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
  const year = util.types.toInt(yearStr);
  const month = util.types.toInt(monthStr);
  const day = util.types.toInt(dayStr);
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

const wholeNumberClean = (
  value: unknown,
  label: string,
  min: number,
): number | undefined => {
  const cleaned = toOptionalNumber(value);
  if (cleaned === undefined) {
    return undefined;
  }
  if (!Number.isInteger(cleaned)) {
    throw new Error(`${label} must be a whole number. Received: ${cleaned}`);
  }
  if (cleaned < min) {
    throw new Error(`${label} must be at least ${min}. Received: ${cleaned}`);
  }
  return cleaned;
};

export const pageLimitClean = (value: unknown): number | undefined =>
  wholeNumberClean(value, "Limit", 1);

export const pageOffsetClean = (value: unknown): number | undefined =>
  wholeNumberClean(value, "Offset", 0);

export const sequenceIdClean = (value: unknown): number | undefined =>
  wholeNumberClean(value, "Sequence ID", 0);

export const recordsPerPollClean = (value: unknown): number | undefined => {
  const cleaned = wholeNumberClean(value, "Records Per Poll", 1);
  if (cleaned !== undefined && cleaned > MAX_ALERTS_QUERY_LIMIT) {
    throw new Error(
      `Records Per Poll must be at most ${MAX_ALERTS_QUERY_LIMIT}. Received: ${cleaned}`,
    );
  }
  return cleaned;
};

export const compact = <TValue>(
  record: Record<string, TValue | undefined>,
): Record<string, TValue> =>
  Object.fromEntries(
    Object.entries(record).filter(([, value]) => value !== undefined),
  ) as Record<string, TValue>;

export const requireNonEmptyList = <T>(
  value: T[] | undefined,
  label: string,
): T[] => {
  if (!value || value.length === 0) {
    throw new Error(
      `${label} requires at least one value, but none was provided.`,
    );
  }
  return value;
};

export const requireAnyUpdate = (
  requested: boolean,
  labels: [string, ...string[]],
): void => {
  if (requested) {
    return;
  }
  const last = labels[labels.length - 1];
  const alternatives =
    labels.length > 2
      ? `${labels.slice(0, -1).join(", ")}, or ${last}`
      : labels.join(" or ");
  throw new Error(
    `No update was requested. Supply at least one of ${alternatives}.`,
  );
};
