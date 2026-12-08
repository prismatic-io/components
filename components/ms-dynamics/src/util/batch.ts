import { util } from "@prismatic-io/spectral";
import type {
  BatchedActions,
  BatchFailure,
  BatchOperationError,
  BatchOperationResult,
} from "../types";

const toBatchOperationError = (failure: BatchFailure): BatchOperationError => ({
  status: util.types.isNumber(failure.status) ? util.types.toNumber(failure.status) : null,
  code: util.types.toString(failure.error?.code) || util.types.toString(failure.code) || null,
  message: util.types.toString(failure.error?.message) || failure.message || "Unknown error",
});

export const toBatchOperationResults = (
  actions: BatchedActions,
  raw: unknown[]
): BatchOperationResult[] => {
  if (raw.length !== actions.length) {
    throw new Error(
      `Dynamics returned ${raw.length} results for ${actions.length} batch operations, so results cannot be matched to operations.`
    );
  }

  return actions.map((item, index) => {
    const value = raw[index];
    const base = {
      index,
      reference: item.reference === undefined ? null : item.reference,
      action: item.action,
      collection: item.collection,
    };
    const key = item.action === "create" ? null : item.key;

    if (value instanceof Error) {
      return {
        ...base,
        success: false,
        id: key,
        record: null,
        error: toBatchOperationError(value),
      };
    }

    const hasNoRecord =
      util.types.isString(value) ||
      util.types.isBool(value) ||
      value === null ||
      value === undefined;

    if (item.action === "create" && hasNoRecord && !util.types.isString(value)) {
      return {
        ...base,
        success: false,
        id: null,
        record: null,
        error: {
          status: null,
          code: null,
          message: "Dynamics returned no record ID or record for this create.",
        },
      };
    }

    return {
      ...base,
      success: true,
      id: util.types.isString(value) ? value : key,
      record: hasNoRecord ? null : (value as Record<string, unknown>),
      error: null,
    };
  });
};

export const toBatchFailure = (error: unknown): unknown => {
  if (!Array.isArray(error)) return error;

  const failure = error.find((item) => item instanceof Error);
  if (failure === undefined) {
    return new Error("The batch request failed and Dynamics returned no error details.");
  }

  const { status, code, message } = toBatchOperationError(failure);
  const details = [
    status === null ? "" : `status ${status}`,
    code === null ? "" : `code ${code}`,
  ].filter((detail) => detail !== "");
  return new Error(details.length === 0 ? message : `${message} (${details.join(", ")})`);
};
