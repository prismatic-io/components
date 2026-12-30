import type { EventChangesObject, ProcessedEvent } from "../types";
import { resolvePollingRecordChanges } from "./resolvePollingRecordChanges";

const record = (
  id: string,
  changeType: ProcessedEvent["changeType"]
): ProcessedEvent => ({ id, changeType, summary: id });

describe("resolvePollingRecordChanges", () => {
  test("flattens created, updated and deleted records in that order", () => {
    const created = record("a", "created");
    const updated = record("b", "updated");
    const deleted = record("c", "deleted");
    const changes: EventChangesObject = {
      createdEvents: [created],
      updatedEvents: [updated],
      deletedEvents: [deleted],
      allChanges: [created, updated, deleted],
    };

    expect(resolvePollingRecordChanges(changes)).toEqual([
      { changeType: "created", record: created },
      { changeType: "updated", record: updated },
      { changeType: "deleted", record: deleted },
    ]);
  });

  test("dispatches a record the trigger could not classify", () => {
    const created = record("a", "created");
    const unknown = record("d", "unknown");
    const changes: EventChangesObject = {
      createdEvents: [created],
      updatedEvents: [],
      deletedEvents: [],
      allChanges: [created, unknown],
    };

    expect(resolvePollingRecordChanges(changes)).toEqual([
      { changeType: "created", record: created },
      { changeType: "unknown", record: unknown },
    ]);
  });

  test("does not dispatch a classified record twice", () => {
    const updated = record("b", "updated");
    const changes: EventChangesObject = {
      createdEvents: [],
      updatedEvents: [updated],
      deletedEvents: [],
      allChanges: [updated],
    };

    expect(resolvePollingRecordChanges(changes)).toHaveLength(1);
  });

  test("yields nothing when the round carried no changes object", () => {
    expect(resolvePollingRecordChanges(undefined)).toEqual([]);
  });
});
