import type { InputFieldChoice } from "@prismatic-io/spectral";
import type { HttpClient } from "@prismatic-io/spectral/http";
import { API_URL, API_VERSIONS } from "../constants";

export const enableAdvancedQueries = (
  client: HttpClient,
  search: string | undefined,
  count: boolean | undefined,
): void => {
  if (search || count) {
    client.defaults.headers.common.ConsistencyLevel = "eventual";
  }
};

export const generateApiVersionModel = (): InputFieldChoice[] =>
  Object.keys(API_VERSIONS).map(
    (key): InputFieldChoice => ({
      label: key,
      value: API_VERSIONS[key as keyof typeof API_VERSIONS],
    }),
  );

export const getBaseUrl = (useBeta: boolean): string => {
  const version = useBeta ? API_VERSIONS.beta : API_VERSIONS.v1;

  return `${API_URL}${version}`;
};
