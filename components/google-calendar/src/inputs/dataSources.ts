import { calendarId, connectionInput } from "./common";

export const selectCalendarInputs = { connection: connectionInput };

export const selectEventInputs = {
  connection: connectionInput,
  calendarId: {
    ...calendarId,
    comments: "Calendar ID to get events from.",
    dataSource: undefined,
  },
};
