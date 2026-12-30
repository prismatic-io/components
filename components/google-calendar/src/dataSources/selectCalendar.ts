import { dataSource, type Element } from "@prismatic-io/spectral";
import { selectCalendarExamplePayload } from "../examplePayloads";
import { listAllCalendars } from "../helpers/listAllCalendars";
import { selectCalendarInputs } from "../inputs";

export const selectCalendar = dataSource({
  display: {
    label: "Select Calendar",
    description: "Select a calendar from the Google Calendar account.",
  },
  inputs: selectCalendarInputs,
  perform: async (_context, { connection }) => {
    const { data: calendarList } = await listAllCalendars({
      connection,
      fetchAll: true,
    });
    const pickListOptions: Element[] = calendarList.items.map((calendar) => ({
      key: calendar.id,
      label: calendar.summary,
    }));

    pickListOptions.sort((a, b) => a.label.localeCompare(b.label));

    return { result: pickListOptions };
  },
  dataSourceType: "picklist",
  examplePayload: selectCalendarExamplePayload,
});
