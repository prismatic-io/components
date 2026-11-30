import { rawRequestInputs } from "./misc";

describe("includeFullResponse clean", () => {
  const { clean } = rawRequestInputs.includeFullResponse;

  test.each([
    [true, true],
    ["true", true],
    [false, false],
    ["false", false],
    ["", false],
    [undefined, false],
  ])("turns %s into %s", (value, expected) => {
    expect(clean(value)).toBe(expected);
  });
});
