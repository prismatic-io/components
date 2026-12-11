import type { DeviceInterface } from "../types";
import { listEnvelope } from "../utils";

const exampleInterface: DeviceInterface = {
  id: "9f8e7d6c-5b4a-4392-8170-6f5e4d3c2b1a",
  name: "GigabitEthernet1/0/1",
  portName: "GigabitEthernet1/0/1",
  description: "Uplink to distribution",
  status: "up",
  adminStatus: "UP",
  macAddress: "f8:7b:20:67:62:81",
  ipv4Address: "10.10.20.51",
  speed: "1000000",
  deviceId: "1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d",
  duplex: "FullDuplex",
  ifIndex: "9",
  interfaceType: "Physical",
  isisSupport: "false",
  lastUpdated: "2026-08-31 14:02:11",
  mediaType: "10/100/1000BaseTX",
  mtu: "1500",
  ospfSupport: "false",
  pid: "C9300-48UXM",
  portMode: "access",
  serialNo: "FXS2231Q1ZY",
  series: "Cisco Catalyst 9300 Series Switches",
  voiceVlan: "NA",
};

export const listInterfacesExamplePayload = {
  data: { response: [exampleInterface] },
};

export const getInterfaceExamplePayload = {
  data: { response: exampleInterface, version: "1.0" },
};

export const listInterfacesByDeviceExamplePayload = {
  data: listEnvelope([exampleInterface]),
};

export const getInterfaceByIpExamplePayload = {
  data: listEnvelope([exampleInterface]),
};
