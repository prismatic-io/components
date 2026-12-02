export const odataLiteral = (value: string): string =>
  encodeURIComponent(value.replace(/'/g, "''"));
