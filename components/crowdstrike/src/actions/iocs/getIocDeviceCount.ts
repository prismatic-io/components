import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { getIocDeviceCountExamplePayload } from "../../examplePayloads/iocs";
import { getIocDeviceCountInputs } from "../../inputs";
import { getIocDeviceCountOutputSchema } from "../../outputSchemas";
import type { FalconErrorResponse, FalconResponse } from "../../types";
import {
  IOC_NOT_OBSERVED_MESSAGE,
  IOCS_AGGREGATES_INDICATORS_DEVICE_COUNT_V1,
} from "../../constants";

export const getIocDeviceCount = action({
  display: {
    label: "Get Indicator Device Count",
    description:
      "Return how many hosts in the tenant have observed a given indicator",
  },
  inputs: getIocDeviceCountInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getIocDeviceCountOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    try {
      const { data } = await client.get<FalconResponse>(
        IOCS_AGGREGATES_INDICATORS_DEVICE_COUNT_V1,
        { params: { type: params.type, value: params.value } },
      );

      return { data };
    } catch (error) {
      const response = (error as { response?: FalconErrorResponse })?.response;
      const isFalconNotFound =
        response?.status === 404 &&
        response.data?.errors?.some(
          (falconError) =>
            falconError.code === 404 &&
            falconError.message === IOC_NOT_OBSERVED_MESSAGE,
        );
      if (!isFalconNotFound) throw error;

      return {
        data: {
          meta: response.data?.meta,
          resources: [
            { type: params.type, value: params.value, device_count: 0 },
          ],
        },
      };
    }
  },
  examplePerform: async () => getIocDeviceCountExamplePayload,
  examplePayload: getIocDeviceCountExamplePayload,
});
