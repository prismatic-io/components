import type { DynamicsChangesObject, DynamicsRecordChange } from "../types";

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

export const toTimestamp = (value: unknown): { date: Date; iso: string } | null => {
  const date =
    value instanceof Date ? value : typeof value === "string" && value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) {
    return null;
  }
  return { date, iso: date.toISOString() };
};
