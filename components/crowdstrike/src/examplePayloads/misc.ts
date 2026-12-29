import { getHostDetailsExamplePayload } from "./hosts";

export const rawRequestExamplePayload = {
  data: {
    meta: {
      query_time: 0.042,
      powered_by: "device-api",
      trace_id: "01234567-89ab-cdef-0123-456789abcdef",
    },
    resources: getHostDetailsExamplePayload.data.resources,
    errors: [],
  },
};
