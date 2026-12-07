import { beforeEach, describe, expect, test, vi } from "vitest";
import { cleanValueList } from "../../util/clean";
import { createWebhook } from "./createWebhook";

const { get, post } = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn() }));
vi.mock("../../auth", () => ({ rawHttpClient: () => ({ get, post }) }));

const context = { logger: { info: vi.fn() } } as never;

beforeEach(() => {
  vi.clearAllMocks();
  get.mockResolvedValue({ data: { webhooks: [], meta: { has_more: false } } });
  post.mockResolvedValue({
    data: { webhook: { id: "01GK8E6BKWMJZD2T8Y5AXJQMG5" } },
  });
});

describe("Create Webhook with Events left empty", () => {
  test.each([[undefined], [[]]])(
    "creates the webhook with no subscriptions for %j",
    async (raw) => {
      await createWebhook.perform(context, {
        zendeskConnection: {},
        callbackUrl: "https://hooks.example.com/zendesk",
        name: "Order sync",
        events: cleanValueList(raw),
        allowDuplicates: false,
      } as never);

      expect(post).toHaveBeenCalledTimes(1);
      const [path, body] = post.mock.calls[0];
      expect(path).toBe("/webhooks");
      expect(body.webhook.subscriptions).toBeUndefined();
      expect(JSON.parse(JSON.stringify(body)).webhook).not.toHaveProperty(
        "subscriptions",
      );
    },
  );
});
