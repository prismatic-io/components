import { rawRequestInputs } from "./misc";

describe("rawRequestInputs.includeFullResponse.clean", () => {
  const { clean } = rawRequestInputs.includeFullResponse;

  test.each([
    [true, true],
    ["true", true],
    [false, false],
    ["false", false],
    ["", false],
    [undefined, false],
  ])("cleans %j to %j", (value, expected) => {
    expect(clean(value)).toBe(expected);
  });
});
