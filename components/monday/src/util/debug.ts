export const describeShape = (value: unknown): unknown => {
  if (value === null || value === undefined) return value ?? null;
  if (Array.isArray(value)) {
    return value.length === 0
      ? []
      : { length: value.length, firstItem: describeShape(value[0]) };
  }
  if (typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([k, v]) => [
        k,
        describeShape(v),
      ]),
    );
  }
  return typeof value;
};

export const describeErrors = (
  errors: unknown,
): { count: number; codes: unknown[] } | undefined => {
  if (!Array.isArray(errors) || errors.length === 0) return undefined;
  return {
    count: errors.length,
    codes: errors.map((e) => ({
      code: (e as Record<string, unknown>)?.extensions
        ? ((e as Record<string, unknown>).extensions as Record<string, unknown>)
            ?.code
        : undefined,
      path: (e as Record<string, unknown>)?.path,
    })),
  };
};

export const describeRequestBody = (
  body: string | undefined,
): Record<string, unknown> | undefined => {
  if (!body) return undefined;
  try {
    const parsed = JSON.parse(body) as Record<string, unknown>;
    const query = typeof parsed.query === "string" ? parsed.query : undefined;
    const operationMatch = query?.match(
      /^\s*(query|mutation|subscription)\s+(\w+)/,
    );
    return {
      operationType: operationMatch?.[1] ?? "unknown",
      operationName: operationMatch?.[2] ?? "anonymous",
      queryLength: query?.length ?? 0,
      variableShape: parsed.variables
        ? describeShape(parsed.variables)
        : undefined,
    };
  } catch {
    return { raw: "unparseable" };
  }
};
