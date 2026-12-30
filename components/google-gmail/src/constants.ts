export const ATTACHMENTS_DATA_INPUT_EXAMPLE =
  '[{key: "my-attachment.pdf", value: <BINARY FILE DATA TO ATTACH>},{key: "another-attachment.xlsx", value: <BINARY EXCEL FILE DATA>}]';

export const MAX_MESSAGES_PER_REQUEST = 500;
export const MAX_HISTORY_ITEMS_PER_REQUEST = 500;

export const ID_CONSTRAINTS_TEXT =
  "Must be between 3 and 15 characters long, start with a letter, and contain only letters, numbers, dashes (-), periods (.), underscores (_), tildes (~), percents (%) or plus signs (+). Cannot start with 'goog'.";

export const DEFAULT_BATCH_SIZE = 50;
export const LOOK_BACK_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export const ADDRESS_HEADER_KEYS = [
  "from",
  "to",
  "cc",
  "bcc",
  "sender",
  "reply-to",
  "delivered-to",
  "return-path",
];

export const DEFAULT_USER_ID = "me";

export const ID_PATTERN = /^(?!goog)[A-Za-z][A-Za-z0-9\-._~%+]{2,14}$/i;

export const ID_CONSTRAINTS_ERROR =
  "must be between 3 and 15 characters long, start with a letter, and contain only the following characters: letters, numbers, dashes (-), periods (.), underscores (_), tildes (~), percents (%) or plus signs (+). Cannot start with 'goog'.";
