import {
  cleanAttendees,
  cleanIntUnlessEmpty,
  cleanStringUnlessEmpty,
  lookBackDateClean,
  toOptionalString,
} from "./cleanInputs";

describe("toOptionalString", () => {
  test.each([
    ["text", "text"],
    [42, "42"],
    ["", undefined],
    [undefined, undefined],
    [null, undefined],
  ])("%p becomes %p", (value, expected) => {
    expect(toOptionalString(value)).toBe(expected);
  });
});

describe("cleanStringUnlessEmpty", () => {
  test("keeps a value", () => {
    expect(cleanStringUnlessEmpty("token")).toBe("token");
  });

  test("drops the empty string", () => {
    expect(cleanStringUnlessEmpty("")).toBeUndefined();
  });

  test("turns an absent value into an empty string", () => {
    expect(cleanStringUnlessEmpty(undefined)).toBe("");
  });
});

describe("cleanIntUnlessEmpty", () => {
  test("converts a numeric string", () => {
    expect(cleanIntUnlessEmpty("50")).toBe(50);
  });

  test("drops the empty string", () => {
    expect(cleanIntUnlessEmpty("")).toBeUndefined();
  });

  test("keeps zero", () => {
    expect(cleanIntUnlessEmpty("0")).toBe(0);
  });
});

describe("cleanAttendees", () => {
  test("parses a JSON array of attendees", () => {
    expect(
      cleanAttendees('[{"email":"a@example.com","optional":true}]')
    ).toEqual([{ email: "a@example.com", optional: true }]);
  });

  test("sends no attendees when the input is blank", () => {
    expect(cleanAttendees("")).toBeUndefined();
    expect(cleanAttendees(undefined)).toBeUndefined();
  });
});

describe("lookBackDateClean", () => {
  test("returns an empty string for an empty input", () => {
    expect(lookBackDateClean("")).toBe("");
    expect(lookBackDateClean(undefined)).toBe("");
    expect(lookBackDateClean("   ")).toBe("");
  });

  test("returns a valid past date, trimmed", () => {
    expect(lookBackDateClean(" 2026-01-15 ")).toBe("2026-01-15");
  });

  test.each(["01/15/2026", "2026-1-5", "2026-01-15T00:00:00Z", "yesterday"])(
    "rejects %p as the wrong format",
    (value) => {
      expect(() => lookBackDateClean(value)).toThrow(
        "Look-back Date must be in YYYY-MM-DD format."
      );
    }
  );

  test.each(["2026-02-30", "2026-13-01"])(
    "rejects %p as not a calendar date",
    (value) => {
      expect(() => lookBackDateClean(value)).toThrow(
        "Look-back Date is not a valid calendar date."
      );
    }
  );

  test("rejects a future date", () => {
    expect(() => lookBackDateClean("2999-01-01")).toThrow(
      "Look-back Date cannot be a future date."
    );
  });
});
