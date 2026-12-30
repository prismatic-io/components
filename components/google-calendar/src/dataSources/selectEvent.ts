import { dataSource, type Element } from "@prismatic-io/spectral";
import { selectEventExamplePayload } from "../examplePayloads";
import { listAllEvents } from "../helpers/listAllEvents";
import { selectEventInputs } from "../inputs";

export const selectEvent = dataSource({
  display: {
    label: "Select Event",
    description: "Select an event from a Google Calendar calendar.",
  },
  inputs: selectEventInputs,
  perform: async (_context, { connection: googleConnection, calendarId }) => {
    const result = await listAllEvents({
      googleConnection,
      calendarId,
      fetchAll: true,
    });
    const pickListOptions: Element[] = result.data.items.map((event) => ({
      key: event.id,
      label: `${event.summary} (${event.start.dateTime || event.start.date} to ${event.end.dateTime || event.end.date})`,
    }));

    pickListOptions.sort((a, b) => a.label.localeCompare(b.label));

    return { result: pickListOptions };
  },
  dataSourceType: "picklist",
  examplePayload: selectEventExamplePayload,
});
