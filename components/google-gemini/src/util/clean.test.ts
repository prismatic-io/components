import { SAFETY_SETTINGS_ERROR } from "../constants";
import {
  cleanCode,
  cleanImagePromptLanguage,
  cleanKeyValueList,
  cleanNumber,
  cleanSafetySettings,
  cleanString,
  cleanVideoResolution,
} from "./clean";

describe("cleanString", () => {
  test("returns undefined for a blank value", () => {
    expect(cleanString("")).toBeUndefined();
    expect(cleanString(undefined)).toBeUndefined();
    expect(cleanString(null)).toBeUndefined();
  });

  test("returns the value as a string", () => {
    expect(cleanString("gemini-2.5-flash")).toBe("gemini-2.5-flash");
    expect(cleanString(42)).toBe("42");
  });
});

describe("cleanNumber", () => {
  test("returns undefined for a blank value", () => {
    expect(cleanNumber("")).toBeUndefined();
    expect(cleanNumber(undefined)).toBeUndefined();
  });

  test("converts a numeric string to a number", () => {
    expect(cleanNumber("0.7")).toBe(0.7);
    expect(cleanNumber(8)).toBe(8);
  });

  test("rejects a value that is not a number", () => {
    expect(() => cleanNumber("abc")).toThrow();
  });
});

describe("cleanCode", () => {
  test("returns undefined for a blank value", () => {
    expect(cleanCode("")).toBeUndefined();
    expect(cleanCode(undefined)).toBeUndefined();
  });

  test("parses a JSON string", () => {
    expect(cleanCode('[{"category":"HARM_CATEGORY_HARASSMENT"}]')).toEqual([
      { category: "HARM_CATEGORY_HARASSMENT" },
    ]);
  });

  test("returns a value that is already parsed unchanged", () => {
    const value = [{ role: "user", parts: [{ text: "Hello" }] }];
    expect(cleanCode(value)).toEqual(value);
  });
});

describe("cleanKeyValueList", () => {
  test("returns undefined for a blank or empty value", () => {
    expect(cleanKeyValueList(undefined)).toBeUndefined();
    expect(cleanKeyValueList([])).toBeUndefined();
    expect(cleanKeyValueList("")).toBeUndefined();
  });

  test("converts a key value list to an object", () => {
    expect(
      cleanKeyValueList([
        { key: "negativePrompt", value: "rain" },
        { key: "seed", value: "7" },
      ]),
    ).toEqual({ negativePrompt: "rain", seed: "7" });
  });
});

describe("cleanImagePromptLanguage", () => {
  test("returns undefined for a blank value", () => {
    expect(cleanImagePromptLanguage("")).toBeUndefined();
  });

  test("returns the selected language", () => {
    expect(cleanImagePromptLanguage("en")).toBe("en");
  });
});

describe("cleanVideoResolution", () => {
  test("returns undefined for a blank value", () => {
    expect(cleanVideoResolution("")).toBeUndefined();
    expect(cleanVideoResolution(undefined)).toBeUndefined();
  });

  test("translates the dropdown values to the values the API documents", () => {
    expect(cleanVideoResolution("1280x720")).toBe("720p");
    expect(cleanVideoResolution("1920x1080")).toBe("1080p");
  });

  test("passes any other value through unchanged", () => {
    expect(cleanVideoResolution("720p")).toBe("720p");
    expect(cleanVideoResolution("4k")).toBe("4k");
  });
});

describe("cleanSafetySettings", () => {
  const setting = {
    category: "HARM_CATEGORY_HARASSMENT",
    threshold: "BLOCK_NONE",
  };

  test("returns undefined for a blank value", () => {
    expect(cleanSafetySettings("")).toBeUndefined();
    expect(cleanSafetySettings(undefined)).toBeUndefined();
  });

  test("parses a JSON array of settings", () => {
    expect(cleanSafetySettings(JSON.stringify([setting]))).toEqual([setting]);
  });

  test("wraps a single setting in a list", () => {
    expect(cleanSafetySettings(JSON.stringify(setting))).toEqual([setting]);
  });

  test.each([
    ["text that is not JSON", "block everything"],
    [
      "a setting with no threshold",
      '[{"category":"HARM_CATEGORY_HARASSMENT"}]',
    ],
    ["a list of strings", '["HARM_CATEGORY_HARASSMENT"]'],
  ])("rejects %s", (_name, value) => {
    expect(() => cleanSafetySettings(value)).toThrow(SAFETY_SETTINGS_ERROR);
  });
});
