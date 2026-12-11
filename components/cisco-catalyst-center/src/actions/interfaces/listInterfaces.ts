import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { listInterfacesExamplePayload } from "../../examplePayloads/interfaces";
import { listInterfacesInputs } from "../../inputs";
import { listInterfacesOutputSchema } from "../../outputSchemas";
import type { DeviceInterface } from "../../types";
import { fetchPaginated } from "../../utils";

export const listInterfaces = action({
  display: {
    label: "List Interfaces",
    description:
      "List the interfaces Catalyst Center has collected across the device inventory.",
  },
  inputs: listInterfacesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listInterfacesOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => listInterfacesExamplePayload,
  perform: async (context, { connection, fetchAll, pagination }) => {
    const client = await createClient(connection, context.debug.enabled);

    const interfaces = await fetchPaginated<DeviceInterface>(client, {
      path: `${INTENT_API_BASE}/interface`,
      fetchAll,
      offset: pagination?.offset,
      limit: pagination?.limit,
    });

    return { data: { response: interfaces } };
  },
  examplePayload: listInterfacesExamplePayload,
});
