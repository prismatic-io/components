import type { SearchObject } from "imapflow";

export const DEFAULT_BATCH_SIZE = 50;

export const READ_UNREAD_CRITERIA: Record<string, SearchObject> = {
  all: { all: true },
  unread: { seen: false },
  read: { seen: true },
};

export const LOOK_BACK_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export const CLOSED_UID_SET_PATTERN =
  /^[1-9]\d*(:[1-9]\d*)?(,[1-9]\d*(:[1-9]\d*)?)*$/;
