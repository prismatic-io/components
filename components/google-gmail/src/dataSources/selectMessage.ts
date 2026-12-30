import { dataSource, type Element } from "@prismatic-io/spectral";
import { selectMessageInputs } from "../inputs";
import { createClient } from "../client";
import { selectMessageExamplePayload } from "../examplePayloads";
import { listAllMessages } from "../util";

export const selectMessage = dataSource({
  display: {
    label: "Select Message",
    description: "Select a message from the list of messages.",
  },
  inputs: selectMessageInputs,
  perform: async (context, { connection, userId, query }) => {
    const client = await createClient(connection);
    const data = await listAllMessages(
      client,
      {
        userId,
        q: query,
      },
      true,
      true,
    );
    const result = (data.messages ?? []).map<Element>((message) => ({
      label: message.snippet ?? "",
      key: message.id ?? "",
    }));
    return { result };
  },
  dataSourceType: "picklist",
  examplePayload: selectMessageExamplePayload,
});
