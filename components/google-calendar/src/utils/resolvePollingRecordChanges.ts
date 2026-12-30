import { UNKNOWN_CHANGE_TYPE } from "../constants";
import type { EventChangesObject, EventRecordChange } from "../types";

export const resolvePollingRecordChanges = (
  data: EventChangesObject | undefined
): EventRecordChange[] => {
  const changesObject = data ?? {
    createdEvents: [],
    updatedEvents: [],
    deletedEvents: [],
    allChanges: [],
  };
  return [
    ...(changesObject.createdEvents ?? []).map(
      (record): EventRecordChange => ({ changeType: "created", record })
    ),
    ...(changesObject.updatedEvents ?? []).map(
      (record): EventRecordChange => ({ changeType: "updated", record })
    ),
    ...(changesObject.deletedEvents ?? []).map(
      (record): EventRecordChange => ({ changeType: "deleted", record })
    ),
    ...(changesObject.allChanges ?? [])
      .filter((record) => record.changeType === UNKNOWN_CHANGE_TYPE)
      .map(
        (record): EventRecordChange => ({
          changeType: UNKNOWN_CHANGE_TYPE,
          record,
        })
      ),
  ];
};
