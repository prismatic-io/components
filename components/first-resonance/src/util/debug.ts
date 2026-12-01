export const describeShape = (value: unknown): unknown => {
  if (value === null || value === undefined) return value ?? null;
  if (Array.isArray(value)) {
    return value.length === 0
      ? []
      : { length: value.length, firstItem: describeShape(value[0]) };
  }
  if (typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, item]) => [
        key,
        describeShape(item),
      ]),
    );
  }
  return typeof value;
};

export const describeErrors = (errors: unknown): unknown => {
  if (!Array.isArray(errors)) return undefined;
  return {
    count: errors.length,
    errors: errors.map((error: unknown) => {
      const { path, extensions } = (error ?? {}) as {
        path?: unknown;
        extensions?: { code?: unknown } | null;
      };
      const code = extensions?.code;
      return {
        code: typeof code === "string" ? code : undefined,
        path: Array.isArray(path)
          ? path.filter(
              (step) => typeof step === "string" || typeof step === "number",
            )
          : undefined,
      };
    }),
  };
};

const describeOperationType = (query: string): string => {
  const source = query.replace(/^(?:\s|#[^\n\r]*)+/, "");
  if (source.startsWith("{")) return "query";
  const keyword = /^(query|mutation|subscription)(?![\w])/.exec(source);
  return keyword ? keyword[1] : "unknown";
};

const describeOperation = (operation: unknown): unknown => {
  if (operation === null) return "null";
  if (typeof operation !== "object" || Array.isArray(operation)) {
    return Array.isArray(operation) ? "array" : typeof operation;
  }
  const { query, operationName, variables } = operation as Record<
    string,
    unknown
  >;
  return {
    operationName:
      typeof operationName === "string" ? operationName : undefined,
    operationType:
      typeof query === "string" ? describeOperationType(query) : "unknown",
    queryLength: typeof query === "string" ? query.length : undefined,
    variables: describeShape(variables),
  };
};

export const describeRequestBody = (body: unknown): unknown => {
  if (typeof body !== "string") return typeof body;
  let parsed: unknown;
  try {
    parsed = JSON.parse(body);
  } catch {
    return typeof body;
  }
  if (Array.isArray(parsed)) {
    return { batch: parsed.length, operations: parsed.map(describeOperation) };
  }
  return describeOperation(parsed);
};
