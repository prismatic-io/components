export interface DeviceInterface {
  id: string;
  portName?: string;
  description?: string;
  status?: string;
  adminStatus?: string;
  macAddress?: string;
  ipv4Address?: string;
  speed?: string;
  deviceId?: string;
  [key: string]: unknown;
}
