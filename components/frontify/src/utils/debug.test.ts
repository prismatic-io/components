import { describe, expect, test } from "vitest";
import { describeErrors, describeRequestBody, describeShape } from "./debug";

describe("describeShape", () => {
  test("keeps keys and replaces scalars with their type", () => {
    expect(
      describeShape({ a: "fake-token-abc", b: 1, c: true, d: null }),
    ).toEqual({ a: "string", b: "number", c: "boolean", d: null });
  });

  test("describes a list by length and first item, and an empty list as empty", () => {
    expect(describeShape([{ id: "x" }, { id: "y" }])).toEqual({
      length: 2,
      firstItem: { id: "string" },
    });
    expect(describeShape([])).toEqual([]);
    expect(describeShape(undefined)).toBeNull();
  });
});

describe("describeRequestBody", () => {
  test("describes the operation by name, type and query length, never the query text", () => {
    const query = 'mutation Login { login(password: "hunter2-fake") }';
    const body = JSON.stringify({
      query,
      operationName: "Login",
      variables: { password: "fake-password-123" },
    });
    const described = describeRequestBody(body);
    expect(described).toEqual({
      operationName: "Login",
      operationType: "mutation",
      queryLength: query.length,
      variables: { password: "string" },
    });
    expect(JSON.stringify(described)).not.toContain("hunter2-fake");
  });

  test("derives the operation type from the first keyword, a leading brace being a query", () => {
    const type = (query: string) =>
      (
        describeRequestBody(JSON.stringify({ query })) as {
          operationType: string;
        }
      ).operationType;
    expect(type("{ a }")).toBe("query");
    expect(type("  # note\n query Q { a }")).toBe("query");
    expect(type("subscription S { a }")).toBe("subscription");
    expect(type("fragment F on T { a }")).toBe("unknown");
    expect(type("queryish { a }")).toBe("unknown");
  });

  test("returns only the type for a non-string, non-JSON, null or scalar body", () => {
    expect(describeRequestBody("not json fake-password-123")).toBe("string");
    expect(describeRequestBody(undefined)).toBe("undefined");
    expect(describeRequestBody({ password: "fake-password-123" })).toBe(
      "object",
    );
    expect(describeRequestBody("null")).toBe("null");
    expect(describeRequestBody("42")).toBe("number");
  });

  test("describes a batched array body operation by operation", () => {
    const body = JSON.stringify([
      {
        query: "query A { a }",
        operationName: "A",
        variables: { x: "s3cret" },
      },
      { query: "{ b }" },
    ]);
    const described = describeRequestBody(body) as {
      batch: number;
      operations: unknown[];
    };
    expect(described.batch).toBe(2);
    expect(described.operations).toEqual([
      {
        operationName: "A",
        operationType: "query",
        queryLength: 13,
        variables: { x: "string" },
      },
      { operationType: "query", queryLength: 5, variables: null },
    ]);
    expect(JSON.stringify(described)).not.toContain("s3cret");
  });
});

describe("describeErrors", () => {
  test("keeps the count, and from each error only extensions.code and path", () => {
    const described = describeErrors([
      {
        message: 'Variable "$password" got invalid value "hunter2-fake"',
        path: ["login", 0],
        extensions: { code: "INVALID_VARIABLE", value: "hunter2-fake" },
      },
      { message: "hunter2-fake" },
    ]);
    expect(JSON.parse(JSON.stringify(described))).toEqual({
      count: 2,
      errors: [{ code: "INVALID_VARIABLE", path: ["login", 0] }, {}],
    });
    expect(JSON.stringify(described)).not.toContain("hunter2-fake");
  });

  test("ignores anything that is not an array of errors", () => {
    expect(describeErrors(undefined)).toBeUndefined();
    expect(describeErrors("hunter2-fake")).toBeUndefined();
    expect(
      JSON.parse(JSON.stringify(describeErrors([null, "hunter2-fake"]))),
    ).toEqual({
      count: 2,
      errors: [{}, {}],
    });
  });
});
