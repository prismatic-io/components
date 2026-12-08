interface BatchItemBase {
  collection: string;
  reference?: string;
}
interface CreateAction extends BatchItemBase {
  action: "create";
  data: Record<string, unknown>;
  returnRepresentation?: boolean;
}
interface UpdateAction extends BatchItemBase {
  action: "update";
  key: string;
  data: Record<string, unknown>;
  returnRepresentation?: boolean;
}
interface DeleteAction extends BatchItemBase {
  action: "delete";
  key: string;
}
type BatchedAction = CreateAction | UpdateAction | DeleteAction;
export type BatchedActions = BatchedAction[];

export type BatchFailure = Error & {
  status?: unknown;
  code?: unknown;
  error?: { code?: unknown; message?: unknown };
};

export interface BatchOperationError {
  status: number | null;
  code: string | null;
  message: string;
}

export interface BatchOperationResult {
  index: number;
  reference: string | null;
  action: BatchedAction["action"];
  collection: string;
  success: boolean;
  id: string | null;
  record: Record<string, unknown> | null;
  error: BatchOperationError | null;
}
