import type { FalconMeta, FalconResponse } from "./falcon";

export interface FalconActionResult<TResource = unknown> {
  data: FalconResponse<TResource>;
}

export interface FalconResourcesResult<TResource = unknown> {
  data: { resources: TResource[] };
}

export interface FalconListResult<TResource = unknown> {
  data: { resources: TResource[]; meta?: FalconMeta };
}

export interface FalconHydratedListResult<TResource = unknown> {
  data: { resources: TResource[]; ids: string[]; meta?: FalconMeta };
}
