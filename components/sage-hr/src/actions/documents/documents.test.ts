import type { MockedFunction } from "vitest";
import { createClient } from "../../client";
import { requireNonEmptyList, valueListInputClean } from "../../util";
import { createDocument } from "./create";
import { updateDocument } from "./update";

vi.mock("../../client");

const mockedCreateClient = createClient as MockedFunction<typeof createClient>;

const context = { debug: { enabled: false } } as never;

const baseParams = (employee_id: unknown) =>
  ({
    connectionInput: {},
    fileInput: { data: Buffer.from("file"), contentType: "text/plain" },
    file_name: "file.txt",
    document_id: "42",
    employee_id,
  }) as never;

beforeEach(() => vi.clearAllMocks());

describe("requireNonEmptyList", () => {
  test("returns a non-empty list unchanged", () => {
    expect(requireNonEmptyList(["7"], "Employee IDs")).toEqual(["7"]);
  });

  test.each([[[]], [undefined]])("throws a clear error for %j", (value) => {
    expect(() =>
      requireNonEmptyList(value as string[] | undefined, "Employee IDs"),
    ).toThrow("Employee IDs must contain at least one value.");
  });
});

const emptyCleanedValues = [
  [valueListInputClean([])],
  [valueListInputClean(["000xxx"])],
];

describe.each([
  ["Create Document", createDocument],
  ["Update Document", updateDocument],
])("%s with no employee IDs", (_label, documentAction) => {
  test.each(emptyCleanedValues)(
    "rejects %j before any request",
    async (employeeIds) => {
      await expect(
        documentAction.perform(context, baseParams(employeeIds)),
      ).rejects.toThrow("Employee IDs must contain at least one value.");
      expect(mockedCreateClient).not.toHaveBeenCalled();
    },
  );
});
