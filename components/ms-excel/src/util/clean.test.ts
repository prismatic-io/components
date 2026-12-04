import {
  isMultidimensionalArray,
  is2dArray,
  is3dArray,
  validateFileParsable,
  cleanStringValueListInput,
  buildMultidimensionalSheet,
  cleanString,
  cleanNumber,
  cleanCode,
} from "./clean";

describe("isMultidimensionalArray", () => {
  test("returns true for a 2D array at dimension 2", () => {
    expect(
      isMultidimensionalArray(
        [
          [1, 2],
          [3, 4],
        ],
        2,
      ),
    ).toBe(true);
  });

  test("returns true for a 1D array at dimension 1", () => {
    expect(isMultidimensionalArray([1, 2, 3], 1)).toBe(true);
  });

  test("returns false for a 1D array at dimension 2", () => {
    expect(isMultidimensionalArray([1, 2, 3], 2)).toBe(false);
  });

  test("returns false for a non-array", () => {
    expect(isMultidimensionalArray("string" as unknown as unknown[], 1)).toBe(
      false,
    );
  });
});

describe("is2dArray", () => {
  test("returns value for a valid 2D array", () => {
    const input = [
      [1, 2],
      [3, 4],
    ];
    expect(is2dArray(input)).toEqual(input);
  });

  test("throws for a 1D array", () => {
    expect(() => is2dArray([1, 2, 3])).toThrow("Expecting a valid 2D array");
  });

  test("throws for a non-array", () => {
    expect(() => is2dArray("not an array")).toThrow(
      "Expecting a valid 2D array",
    );
  });
});

describe("is3dArray", () => {
  test("returns value for a valid 3D array", () => {
    const input = [[[1, 2]], [[3, 4]]];
    expect(is3dArray(input)).toEqual(input);
  });

  test("throws for a 2D array", () => {
    expect(() =>
      is3dArray([
        [1, 2],
        [3, 4],
      ]),
    ).toThrow("Expecting a valid 3D array");
  });
});

describe("validateFileParsable", () => {
  test("returns DataPayload for a Buffer", () => {
    const buf = Buffer.from("test");
    const result = validateFileParsable({ data: buf, contentType: "" });
    expect(result.data).toBeInstanceOf(Buffer);
  });

  test("throws for null input", () => {
    expect(() => validateFileParsable(null)).toThrow();
  });
});

describe("cleanStringValueListInput", () => {
  test("returns mapped strings for a valid array", () => {
    expect(cleanStringValueListInput(["a", "b", "c"])).toEqual(["a", "b", "c"]);
  });

  test("returns undefined for a falsy value", () => {
    expect(cleanStringValueListInput(null)).toBeUndefined();
    expect(cleanStringValueListInput(undefined)).toBeUndefined();
  });

  test("throws for an array with a falsy element", () => {
    expect(() => cleanStringValueListInput(["a", "", "c"])).toThrow(
      "Expecting a string value",
    );
  });
});

describe("buildMultidimensionalSheet", () => {
  test("maps sheet data with names and options", () => {
    const data = [[[1, 2]], [[3, 4]]];
    const names = ["Sheet1", "Sheet2"];
    const result = buildMultidimensionalSheet(data, names, null);
    expect(result).toEqual([
      { name: "Sheet1", data: [[1, 2]], options: null },
      { name: "Sheet2", data: [[3, 4]], options: null },
    ]);
  });

  test("throws when data and names lengths differ", () => {
    expect(() => buildMultidimensionalSheet([[1]], ["A", "B"])).toThrow(
      "The number of sheet data and sheet names must be equal.",
    );
  });
});

describe("cleanString", () => {
  test("returns string for truthy value", () => {
    expect(cleanString("hello")).toBe("hello");
  });

  test("returns undefined for falsy value", () => {
    expect(cleanString("")).toBeUndefined();
    expect(cleanString(null)).toBeUndefined();
    expect(cleanString(undefined)).toBeUndefined();
  });
});

describe("cleanNumber", () => {
  test("returns number for truthy value", () => {
    expect(cleanNumber(42)).toBe(42);
    expect(cleanNumber("42")).toBe(42);
  });

  test("returns undefined for falsy value", () => {
    expect(cleanNumber(0)).toBeUndefined();
    expect(cleanNumber(null)).toBeUndefined();
  });
});

describe("cleanCode", () => {
  test("returns object for truthy value", () => {
    const obj = { key: "value" };
    expect(cleanCode(obj)).toEqual(obj);
  });

  test("returns undefined for falsy value", () => {
    expect(cleanCode(null)).toBeUndefined();
    expect(cleanCode(undefined)).toBeUndefined();
  });
});
