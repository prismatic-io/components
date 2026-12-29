import { util } from "@prismatic-io/spectral";
import {
  cleanGroupingTags,
  compact,
  lookBackDateClean,
  pageLimitClean,
  pageOffsetClean,
  recordsPerPollClean,
  requireAnyUpdate,
  requireNonEmptyList,
  sequenceIdClean,
  toOptionalString,
  toStringList,
} from "./clean";

describe("toOptionalString", () => {
  test("trims a supplied value", () => {
    expect(toOptionalString("  0123abc  ")).toBe("0123abc");
  });

  test("preserves omission for null, undefined, and whitespace-only input", () => {
    expect(toOptionalString(undefined)).toBeUndefined();
    expect(toOptionalString(null)).toBeUndefined();
    expect(toOptionalString("   ")).toBeUndefined();
    expect(toOptionalString("")).toBeUndefined();
  });

  test("coerces a non-string rather than throwing", () => {
    expect(toOptionalString(42)).toBe("42");
    expect(toOptionalString(true)).toBe("true");
  });
});

describe("number coercion shared by the whole-number cleans", () => {
  test("coerces a numeric string, trimming surrounding whitespace", () => {
    expect(pageOffsetClean(" 100 ")).toBe(100);
    expect(pageOffsetClean("0")).toBe(0);
  });

  test("preserves omission for null, undefined, and the empty string", () => {
    expect(pageOffsetClean(undefined)).toBeUndefined();
    expect(pageOffsetClean(null)).toBeUndefined();
    expect(pageOffsetClean("")).toBeUndefined();
  });

  test("throws on a value that cannot be coerced to a number", () => {
    expect(() => pageOffsetClean("abc")).toThrow(
      "Value 'abc' cannot be coerced to a number.",
    );
    expect(() => pageLimitClean({})).toThrow(/cannot be coerced to a number/);
  });
});

describe("toStringList", () => {
  test("keeps an array, trimming each entry and dropping the blanks", () => {
    expect(toStringList([" a ", "b", "", "   "])).toEqual(["a", "b"]);
  });

  test("splits a comma-separated string, which is what a templated single value produces", () => {
    expect(toStringList("a, b ,c")).toEqual(["a", "b", "c"]);
    expect(toStringList("a")).toEqual(["a"]);
  });

  test("returns an empty list for null, undefined, and the empty string", () => {
    expect(toStringList(undefined)).toEqual([]);
    expect(toStringList(null)).toEqual([]);
    expect(toStringList("")).toEqual([]);
    expect(toStringList([])).toEqual([]);
  });
});

describe("util.types.toBool", () => {
  test("is used directly for the checkbox inputs that default to a value", () => {
    expect(util.types.toBool("true")).toBe(true);
    expect(util.types.toBool("false")).toBe(false);
    expect(util.types.toBool(undefined)).toBe(false);
  });
});

describe("compact", () => {
  test("drops only the undefined entries", () => {
    expect(
      compact({ a: 1, b: undefined, c: 0, d: null as unknown as number }),
    ).toEqual({ a: 1, c: 0, d: null });
  });

  test("returns an empty object when every entry is omitted", () => {
    expect(compact({ a: undefined, b: undefined })).toEqual({});
  });
});

describe("lookBackDateClean", () => {
  test("returns an empty string for an empty value", () => {
    expect(lookBackDateClean(undefined)).toBe("");
    expect(lookBackDateClean(null)).toBe("");
    expect(lookBackDateClean("  ")).toBe("");
  });

  test("converts a valid date to midnight UTC", () => {
    expect(lookBackDateClean(" 2026-01-01 ")).toBe("2026-01-01T00:00:00.000Z");
  });

  test("rejects a value not in YYYY-MM-DD format", () => {
    expect(() => lookBackDateClean("01/01/2026")).toThrow(
      /Look-back Date must be a date in YYYY-MM-DD format/,
    );
    expect(() => lookBackDateClean(20260101)).toThrow(
      /Look-back Date must be a date in YYYY-MM-DD format/,
    );
  });

  test("rejects a non-calendar date", () => {
    expect(() => lookBackDateClean("2026-02-31")).toThrow(
      /Look-back Date must be a date in YYYY-MM-DD format/,
    );
  });

  test("rejects a future date", () => {
    expect(() => lookBackDateClean("2999-01-01")).toThrow(
      /Look-back Date cannot be a future date/,
    );
  });
});

describe("recordsPerPollClean", () => {
  test("preserves omission so the default applies", () => {
    expect(recordsPerPollClean(undefined)).toBeUndefined();
    expect(recordsPerPollClean("")).toBeUndefined();
  });

  test("passes a value of at least 1 through as a number", () => {
    expect(recordsPerPollClean("1")).toBe(1);
    expect(recordsPerPollClean("250")).toBe(250);
  });

  test("rejects zero", () => {
    expect(() => recordsPerPollClean("0")).toThrow(
      /Records Per Poll must be at least 1/,
    );
  });

  test("rejects a negative value", () => {
    expect(() => recordsPerPollClean("-5")).toThrow(
      /Records Per Poll must be at least 1/,
    );
  });

  test("accepts the alerts query maximum of 10000", () => {
    expect(recordsPerPollClean("10000")).toBe(10000);
  });

  test("rejects a value above the alerts query maximum", () => {
    expect(() => recordsPerPollClean("10001")).toThrow(
      "Records Per Poll must be at most 10000. Received: 10001",
    );
  });

  test("rejects a fraction, which the query would refuse as its limit", () => {
    expect(() => recordsPerPollClean("2.5")).toThrow(
      "Records Per Poll must be a whole number. Received: 2.5",
    );
  });
});

describe("pageLimitClean", () => {
  test("preserves omission so the API default applies", () => {
    expect(pageLimitClean(undefined)).toBeUndefined();
    expect(pageLimitClean("")).toBeUndefined();
  });

  test("passes a whole number of at least 1 through", () => {
    expect(pageLimitClean("1")).toBe(1);
    expect(pageLimitClean(" 500 ")).toBe(500);
  });

  test("rejects zero and negative values", () => {
    expect(() => pageLimitClean("0")).toThrow(
      "Limit must be at least 1. Received: 0",
    );
    expect(() => pageLimitClean("-5")).toThrow(
      "Limit must be at least 1. Received: -5",
    );
  });

  test("rejects a fraction", () => {
    expect(() => pageLimitClean("2.5")).toThrow(
      "Limit must be a whole number. Received: 2.5",
    );
  });
});

describe("pageOffsetClean", () => {
  test("preserves omission and accepts zero", () => {
    expect(pageOffsetClean(undefined)).toBeUndefined();
    expect(pageOffsetClean("0")).toBe(0);
    expect(pageOffsetClean("200")).toBe(200);
  });

  test("rejects a negative value and a fraction", () => {
    expect(() => pageOffsetClean("-1")).toThrow(
      "Offset must be at least 0. Received: -1",
    );
    expect(() => pageOffsetClean("1.5")).toThrow(
      "Offset must be a whole number. Received: 1.5",
    );
  });
});

describe("sequenceIdClean", () => {
  test("preserves omission and accepts zero", () => {
    expect(sequenceIdClean("")).toBeUndefined();
    expect(sequenceIdClean("0")).toBe(0);
    expect(sequenceIdClean("3")).toBe(3);
  });

  test("rejects a negative value and a fraction", () => {
    expect(() => sequenceIdClean("-1")).toThrow(
      "Sequence ID must be at least 0. Received: -1",
    );
    expect(() => sequenceIdClean("0.5")).toThrow(
      "Sequence ID must be a whole number. Received: 0.5",
    );
  });
});

describe("requireAnyUpdate", () => {
  test("accepts an update that requests at least one change", () => {
    expect(() => requireAnyUpdate(true, ["Name", "Description"])).not.toThrow();
  });

  test("names every input that could carry a change, in order", () => {
    expect(() =>
      requireAnyUpdate(false, ["Name", "Description", "Assignment Rule"]),
    ).toThrow(
      "No update was requested. Supply at least one of Name, Description, or Assignment Rule.",
    );
  });

  test("joins two labels without a list comma", () => {
    expect(() => requireAnyUpdate(false, ["Name", "Description"])).toThrow(
      "No update was requested. Supply at least one of Name or Description.",
    );
  });
});

describe("requireNonEmptyList", () => {
  test("returns a populated list unchanged", () => {
    expect(requireNonEmptyList(["a"], "Host IDs")).toEqual(["a"]);
  });

  test.each([[[]], [undefined]])(
    "throws an error naming the input for %j",
    (value) => {
      expect(() => requireNonEmptyList(value, "Host IDs")).toThrow(
        "Host IDs requires at least one value, but none was provided.",
      );
    },
  );
});

describe("cleanGroupingTags", () => {
  test("adds the grouping prefix to a bare tag", () => {
    expect(cleanGroupingTags(["Finance"])).toEqual([
      "FalconGroupingTags/Finance",
    ]);
  });

  test("leaves an already-prefixed tag alone", () => {
    expect(cleanGroupingTags(["Finance", "FalconGroupingTags/Legal"])).toEqual([
      "FalconGroupingTags/Finance",
      "FalconGroupingTags/Legal",
    ]);
  });

  test("accepts a comma-separated string", () => {
    expect(cleanGroupingTags("Finance, Legal")).toEqual([
      "FalconGroupingTags/Finance",
      "FalconGroupingTags/Legal",
    ]);
  });

  test.each([[[]], [""], [undefined], [null]])(
    "returns undefined for %j without throwing",
    (value) => {
      expect(cleanGroupingTags(value)).toBeUndefined();
    },
  );
});
