import type { MockedFunction } from "vitest";
import { createClient } from "../client";
import { requireNonEmptyList } from "../util";
import { eventTopicSubscription } from "./eventTopicSubscription";

vi.mock("../client");

const mockedCreateClient = createClient as MockedFunction<typeof createClient>;

const context = {
  debug: { enabled: false },
  webhookUrls: { Flow: "https://example.com/hook" },
  flow: { name: "Flow" },
} as never;

beforeEach(() => vi.clearAllMocks());

describe("requireNonEmptyList", () => {
  test("returns a non-empty list unchanged", () => {
    expect(
      requireNonEmptyList(["order.shipped"], "Topics to Subscribe"),
    ).toEqual(["order.shipped"]);
  });

  test.each([[[]], [undefined]])("throws a clear error for %j", (value) => {
    expect(() =>
      requireNonEmptyList(value as string[] | undefined, "Topics to Subscribe"),
    ).toThrow("Topics to Subscribe must contain at least one value.");
  });
});

describe("Event Topic Subscription with no topics", () => {
  test.each([[[]], [undefined]])(
    "deploy rejects %j before any request",
    async (topics) => {
      const onInstanceDeploy = eventTopicSubscription.onInstanceDeploy;
      if (!onInstanceDeploy) throw new Error("onInstanceDeploy missing");
      await expect(
        onInstanceDeploy(context, {
          connectionInput: {},
          version: "2025-07",
          topicsToSubscribe: topics,
          overwriteWebhookSettings: false,
        } as never),
      ).rejects.toThrow("Topics to Subscribe must contain at least one value.");
      expect(mockedCreateClient).not.toHaveBeenCalled();
    },
  );
});
