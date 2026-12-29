import { util } from "@prismatic-io/spectral";
import type {
  FalconChangesObject,
  FalconPolledRecord,
  FalconSplitChangesOptions,
} from "../types";

export const truncateToSeconds = (timestamp: string): number => {
  const parsed = Date.parse(timestamp);
  return Number.isNaN(parsed) ? Number.NaN : Math.floor(parsed / 1000) * 1000;
};

export const countEmitted = (data: FalconChangesObject): number =>
  (data.createdRecords?.length ?? 0) + (data.updatedRecords?.length ?? 0);

export const splitFalconChanges = (
  records: FalconPolledRecord[],
  options: FalconSplitChangesOptions,
): FalconChangesObject => {
  const watermarkSeconds = truncateToSeconds(options.watermark);
  const created: FalconPolledRecord[] = [];
  const updated: FalconPolledRecord[] = [];

  for (const record of records) {
    const createdValue = record[options.createdField];
    const createdSeconds =
      typeof createdValue === "string"
        ? truncateToSeconds(createdValue)
        : Number.NaN;
    const isCreated =
      !options.boundaryIds.has(util.types.toString(record[options.idField])) &&
      !Number.isNaN(createdSeconds) &&
      !Number.isNaN(watermarkSeconds) &&
      createdSeconds >= watermarkSeconds;

    if (isCreated) {
      created.push(record);
    } else {
      updated.push(record);
    }
  }

  const changes: FalconChangesObject = {};
  if (options.showNewRecords) {
    changes.createdRecords = created;
  }
  if (options.showUpdatedRecords) {
    changes.updatedRecords = updated;
  }
  return changes;
};
