import type { MockedFunction } from "vitest";
import { createClient } from "../../client";
import { cleanOptionalKeyValueList } from "../../util";
import { createDestination } from "./create";
import { updateDestination } from "./update";

vi.mock("../../client");

const mockedCreateClient = createClient as MockedFunction<typeof createClient>;

const context = { debug: { enabled: false } } as never;

const settingsClean = (
  action: typeof createDestination | typeof updateDestination,
) => action.inputs.settings.clean as (value: unknown) => unknown;

beforeEach(() => vi.clearAllMocks());

describe("cleanOptionalKeyValueList", () => {
  test("turns a key-value list into an object", () => {
    expect(
      cleanOptionalKeyValueList([{ key: "apiKey", value: "abc" }]),
    ).toEqual({ apiKey: "abc" });
  });

  test.each([[[]], [undefined], [null]])(
    "returns undefined for %j",
    (value) => {
      expect(cleanOptionalKeyValueList(value)).toBeUndefined();
    },
  );
});

describe("Update Destination", () => {
  test("leaves settings out when Settings is empty", async () => {
    const patch = vi.fn().mockResolvedValue({ data: {} });
    mockedCreateClient.mockReturnValue({ patch } as never);

    await updateDestination.perform(context, {
      connectionInput: {},
      region: "api.segmentapis.com",
      destinationId: "dest-1",
      enabled: "",
      name: "Renamed",
      settings: settingsClean(updateDestination)([]),
    } as never);

    expect(patch.mock.calls[0][1]).toEqual({
      enabled: undefined,
      name: "Renamed",
      settings: undefined,
    });
  });
});

describe("Create Destination", () => {
  test("sends the settings it was given", async () => {
    const post = vi.fn().mockResolvedValue({ data: {} });
    mockedCreateClient.mockReturnValue({ post } as never);

    await createDestination.perform(context, {
      connectionInput: {},
      region: "api.segmentapis.com",
      enabled: "true",
      name: "Webhooks",
      settings: settingsClean(createDestination)([
        { key: "apiKey", value: "abc" },
      ]),
      sourceId: "src-1",
      metadataId: "meta-1",
    } as never);

    expect(post.mock.calls[0][1]).toMatchObject({
      settings: { apiKey: "abc" },
    });
  });

  test("sends an empty settings object when Settings is empty", async () => {
    const post = vi.fn().mockResolvedValue({ data: {} });
    mockedCreateClient.mockReturnValue({ post } as never);

    await createDestination.perform(context, {
      connectionInput: {},
      region: "api.segmentapis.com",
      enabled: "true",
      name: "Webhooks",
      settings: settingsClean(createDestination)(undefined),
      sourceId: "src-1",
      metadataId: "meta-1",
    } as never);

    expect(post.mock.calls[0][1].settings).toEqual({});
  });
});
