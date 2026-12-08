import { util } from "@prismatic-io/spectral";
import { ODATA_ETAG_ANNOTATION } from "../constants";
import type {
  DynamicsChangesObject,
  DynamicsRecord,
  DynamicsRecordChange,
  PlannedPoll,
  PollingChangeKinds,
} from "../types";

const toTimestamp = (value: unknown): Date | undefined => {
  if (value instanceof Date) return value;
  return util.types.isString(value) && value !== "" ? util.types.toDate(value) : undefined;
};

const toPollingCursor = (timestamp: Date): string => timestamp.toISOString().replace(".000Z", "Z");

export const planPollingChanges = (
  records: DynamicsRecord[],
  cursor: string,
  boundaryEtags: string[] = [],
  include: PollingChangeKinds
): PlannedPoll => {
  const cursorTime = util.types.toDate(cursor).getTime();
  const created: DynamicsRecord[] = [];
  const updated: DynamicsRecord[] = [];
  let latest: Date | undefined;
  let latestTime = cursorTime;
  let latestEtags = [...boundaryEtags];

  for (const record of records) {
    const modifiedAt = toTimestamp(record.modifiedon);
    const modifiedTime = modifiedAt?.getTime();
    if (modifiedTime !== undefined && modifiedTime < cursorTime) continue;

    const etagValue = record[ODATA_ETAG_ANNOTATION];
    const etag =
      util.types.isString(etagValue) && etagValue !== ""
        ? util.types.toString(etagValue)
        : undefined;

    if (modifiedTime !== undefined && modifiedTime > latestTime) {
      latest = modifiedAt;
      latestTime = modifiedTime;
      latestEtags = [];
    }
    if (modifiedTime === latestTime && etag !== undefined && !latestEtags.includes(etag)) {
      latestEtags.push(etag);
    }

    const isAtCursor = modifiedTime === cursorTime;
    if (isAtCursor && etag !== undefined && boundaryEtags.includes(etag)) continue;

    const createdTime = toTimestamp(record.createdon)?.getTime();
    const isNew =
      createdTime !== undefined &&
      (createdTime > cursorTime || (isAtCursor && createdTime === cursorTime));
    if (isNew) {
      if (include.created) created.push(record);
    } else if (include.updated) {
      updated.push(record);
    }
  }

  return {
    created,
    updated,
    nextState: {
      lastPolledAt: latest === undefined ? cursor : toPollingCursor(latest),
      boundaryEtags: latestEtags,
    },
  };
};

export const resolvePollingRecordChanges = (
  data: DynamicsChangesObject | undefined
): DynamicsRecordChange[] => {
  const changesObject = data ?? {};
  return [
    ...(changesObject.created ?? []).map(
      (record): DynamicsRecordChange => ({ changeType: "created", record })
    ),
    ...(changesObject.updated ?? []).map(
      (record): DynamicsRecordChange => ({ changeType: "updated", record })
    ),
  ];
};
