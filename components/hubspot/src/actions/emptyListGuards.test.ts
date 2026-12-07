import type { MockedFunction } from "vitest";
import { getHubspotClient } from "../client";
import { eventTypeSubscription } from "../triggers/eventTypeSubscription";
import { requireNonEmptyList } from "../util";
import { archiveBatchContacts } from "./contacts/archiveBatchContacts";
import { getBatchContacts } from "./contacts/getBatchContacts";
import { archiveBatchEngagement } from "./engagements/archiveBatchEngagement";

vi.mock("../client");

const mockedGetHubspotClient = getHubspotClient as MockedFunction<typeof getHubspotClient>;

const context = {
  debug: { enabled: false },
  logger: { info: vi.fn() },
  webhookUrls: { Flow: "https://example.com/hook" },
  flow: { name: "Flow" },
} as never;

const hubspotConnection = { key: "privateAppAccessToken", fields: { accessToken: "t" } };

const mockPost = () => {
  const post = vi.fn().mockResolvedValue({ data: { status: "COMPLETE" } });
  mockedGetHubspotClient.mockReturnValue({ post } as never);
  return post;
};

beforeEach(() => vi.clearAllMocks());

describe("requireNonEmptyList", () => {
  test("returns a non-empty list unchanged", () => {
    expect(requireNonEmptyList(["1"], "Contact Ids")).toEqual(["1"]);
  });

  test.each([[[]], [undefined]])("throws a clear error for %j", (value) => {
    expect(() => requireNonEmptyList(value as string[] | undefined, "Contact Ids")).toThrow(
      "Contact Ids must contain at least one value.",
    );
  });
});

describe("archive batch actions with an empty list", () => {
  test.each([[[]], [undefined]])(
    "Archive Batch Contacts rejects %j before any request",
    async (contactIds) => {
      const post = mockPost();
      await expect(
        archiveBatchContacts.perform(context, {
          hubspotConnection,
          timeout: undefined,
          contactIds,
        } as never),
      ).rejects.toThrow("Contact Ids must contain at least one value.");
      expect(post).not.toHaveBeenCalled();
    },
  );

  test.each([[[]], [undefined]])(
    "Archive Batch Engagements rejects %j before any request",
    async (engagementIds) => {
      const post = mockPost();
      await expect(
        archiveBatchEngagement.perform(context, {
          hubspotConnection,
          timeout: undefined,
          engagementObject: "notes",
          engagementIds,
        } as never),
      ).rejects.toThrow("Engagement Ids must contain at least one value.");
      expect(post).not.toHaveBeenCalled();
    },
  );

  test("Archive Batch Contacts still archives the given IDs", async () => {
    const post = mockPost();
    await archiveBatchContacts.perform(context, {
      hubspotConnection,
      timeout: undefined,
      contactIds: ["101", "102"],
    } as never);
    expect(post.mock.calls[0][1]).toEqual({ inputs: [{ id: "101" }, { id: "102" }] });
  });

  test("Get Batch Contacts still accepts an empty Contact Ids list", async () => {
    const post = mockPost();
    await getBatchContacts.perform(context, {
      hubspotConnection,
      timeout: undefined,
      contactIds: undefined,
      properties: undefined,
      propertiesWithHistory: undefined,
      idProperty: undefined,
      archived: false,
    } as never);
    expect(post).toHaveBeenCalledTimes(1);
    expect(post.mock.calls[0][1]).toMatchObject({ inputs: [] });
  });
});

describe("Event Type Subscription with no event types", () => {
  test.each([[[]], [undefined]])("deploy rejects %j before any request", async (eventTypes) => {
    const create = eventTypeSubscription.webhookLifecycleHandlers?.create;
    if (!create) throw new Error("create handler missing");
    await expect(
      create(context, {
        hubspotConnection,
        eventTypes,
        propertyChangeProperties: undefined,
        overwriteWebhookSettings: false,
      } as never),
    ).rejects.toThrow("Event Types must contain at least one value.");
    expect(mockedGetHubspotClient).not.toHaveBeenCalled();
  });
});
