const escapeFqlLiteral = (value: string): string =>
  value.replace(/\\/g, "\\\\").replace(/'/g, "\\'");

export const buildDeviceFilter = (identifiers: string[]): string =>
  `(device_id:[${identifiers.map((id) => `'${escapeFqlLiteral(id)}'`).join(",")}])`;
