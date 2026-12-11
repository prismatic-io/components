import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { assignDevicesToSiteExamplePayload } from "../../examplePayloads/sites";
import { assignDevicesToSiteInputs } from "../../inputs";
import { assignDevicesToSiteOutputSchema } from "../../outputSchemas";
import type { ExecutionReference } from "../../types";
import { requireNonEmptyList } from "../../utils";

export const assignDevicesToSite = action({
  display: {
    label: "Assign Devices to Site",
    description:
      "Assign one or more devices to a site by management IP address. Catalyst Center runs this asynchronously and returns an execution ID; poll Get Execution Status with that ID to learn whether the assignment completed.",
  },
  inputs: assignDevicesToSiteInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: assignDevicesToSiteOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => assignDevicesToSiteExamplePayload,
  perform: async (context, { connection, siteId, deviceIps }) => {
    requireNonEmptyList(deviceIps, "Device IP Addresses");
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.post<ExecutionReference>(
      `${INTENT_API_BASE}/assign-device-to-site/${encodeURIComponent(siteId)}/device`,
      { device: deviceIps.map((ip) => ({ ip })) },
    );

    return { data };
  },
  examplePayload: assignDevicesToSiteExamplePayload,
});
