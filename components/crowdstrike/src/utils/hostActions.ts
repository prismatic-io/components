import type { Connection } from "@prismatic-io/spectral";
import { createClient } from "../client";
import {
  DEVICES_ENTITIES_DEVICES_ACTIONS_V2,
  type FalconHostActionName,
} from "../constants";
import type { FalconActionResult, FalconResponse } from "../types";

export const postHostAction = async (
  connection: Connection,
  debug: boolean,
  actionName: FalconHostActionName,
  hostIds: string[],
): Promise<FalconResponse> => {
  const client = await createClient(connection, debug);
  const { data } = await client.post<FalconResponse>(
    DEVICES_ENTITIES_DEVICES_ACTIONS_V2,
    { ids: hostIds },
    { params: { action_name: actionName } },
  );

  return data;
};

export const buildHostActionExample = (
  payload: FalconActionResult,
  hostIds: string[],
): { data: unknown } => {
  const [result] = (payload.data.resources ?? []) as Record<string, string>[];

  return {
    data: {
      ...payload.data,
      resources: hostIds.map((id) => ({ ...result, id })),
    },
  };
};
