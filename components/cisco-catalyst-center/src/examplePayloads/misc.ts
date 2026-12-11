import { listNetworkDevicesExamplePayload } from "./devices";

const [exampleDeviceListItem] = listNetworkDevicesExamplePayload.data.response;

export const rawRequestExamplePayload = {
  data: { response: [exampleDeviceListItem], version: "1.0" },
};
