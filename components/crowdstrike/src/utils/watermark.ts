import { util } from "@prismatic-io/spectral";
import type {
  FalconAdvanceOptions,
  FalconDrainOptions,
  FalconPolledRecord,
  FalconWatermarkAdvance,
} from "../types";

export const isLaterTimestamp = (value: string, latest: string): boolean => {
  const valueMs = Date.parse(value);
  const latestMs = Date.parse(latest);
  if (Number.isNaN(valueMs) || Number.isNaN(latestMs)) {
    return value > latest;
  }
  return valueMs > latestMs;
};

const isSameInstant = (left: string, right: string): boolean =>
  !isLaterTimestamp(left, right) && !isLaterTimestamp(right, left);

export const timestampOf = (
  record: FalconPolledRecord,
  field: string,
): string => util.types.toString(record[field] ?? "");

export const buildWatermarkFilter = (
  options: Pick<
    FalconDrainOptions,
    "timestampField" | "watermark" | "horizon" | "userFilter"
  >,
  comparison: ">=" | ">" | "=",
): string => {
  const { timestampField: field, watermark, horizon } = options;
  const parts =
    comparison === "="
      ? [`${field}:'${watermark}'`]
      : [`${field}:${comparison}'${watermark}'`, `${field}:<='${horizon}'`];
  if (options.userFilter) {
    parts.push(`(${options.userFilter})`);
  }
  return parts.join("+");
};

export const advanceWatermark = (
  fresh: FalconPolledRecord[],
  options: FalconAdvanceOptions,
): FalconWatermarkAdvance => {
  const watermark = fresh
    .map((record) => timestampOf(record, options.timestampField))
    .filter((value) => value !== "")
    .reduce(
      (latest, value) => (isLaterTimestamp(value, latest) ? value : latest),
      options.watermark,
    );

  const atBoundary = fresh
    .filter((record) =>
      isSameInstant(timestampOf(record, options.timestampField), watermark),
    )
    .map((record) => util.types.toString(record[options.idField]));

  const boundaryIds =
    watermark === options.watermark
      ? Array.from(new Set([...options.boundaryIds, ...atBoundary]))
      : atBoundary;

  return { watermark, boundaryIds };
};
