import { buildDeviceFilter } from "./fql";

describe("buildDeviceFilter", () => {
  test("quotes each identifier individually", () => {
    expect(buildDeviceFilter(["abc", "def"])).toBe("(device_id:['abc','def'])");
  });

  test("escapes a single quote so it cannot end the literal early", () => {
    expect(buildDeviceFilter(["O'Brien #1?"])).toBe(
      "(device_id:['O\\'Brien #1?'])",
    );
  });

  test("escapes a backslash before the quote so the two do not combine", () => {
    expect(buildDeviceFilter(["a\\b", "c\\'d"])).toBe(
      "(device_id:['a\\\\b','c\\\\\\'d'])",
    );
  });
});
