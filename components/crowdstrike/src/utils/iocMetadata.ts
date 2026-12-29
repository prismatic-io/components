import type { Connection } from "@prismatic-io/spectral";
import { createClient } from "../client";
import type { FalconResponse, PicklistOption } from "../types";

export const listIocMetadata = async (
  connection: Connection,
  path: string,
): Promise<PicklistOption[]> => {
  const client = await createClient(connection);
  const { data } = await client.get<FalconResponse<string>>(path);

  return (data.resources ?? []).map((value) => ({ label: value, key: value }));
};
