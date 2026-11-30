export const decodedOnce = (value: string): string => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

export const encodePathSegment = (segment: string): string =>
  encodeURIComponent(decodedOnce(segment));

export const encodeItemPath = (path: string): string =>
  path
    .split("/")
    .filter((segment) => segment !== "")
    .map(encodePathSegment)
    .join("/");

export const odataStringLiteral = (value: string): string =>
  `'${encodeURIComponent(decodedOnce(value).replace(/'/g, "''"))}'`;
