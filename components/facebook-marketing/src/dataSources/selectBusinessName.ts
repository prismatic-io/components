import { dataSource, type Element } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { businessNamesResponse } from "../examplePayloads";
import { businessNamesInputs } from "../inputs";

export const businessNames = dataSource({
  display: {
    label: "Business Names",
    description: "A picklist of business names",
  },
  inputs: businessNamesInputs,
  perform: async (_context, { version, connection }) => {
    const client = createClient(connection, false, version);
    const { data } = await client.get("/me/businesses");
    const result = (
      (data?.data as { name: string; id: string }[]) ?? []
    ).map<Element>(({ name, id }) => ({
      label: name,
      key: id,
    }));
    return { result };
  },
  dataSourceType: "picklist",
  examplePayload: businessNamesResponse,
});
