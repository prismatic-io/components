import { describe, expect, it, vi } from "vitest";

const { watch } = vi.hoisted(() => ({
  watch: vi.fn().mockResolvedValue({ data: { historyId: "1", expiration: "2" } }),
}));

vi.mock("../../client", () => ({
  createClient: vi.fn().mockResolvedValue({ users: { watch } }),
}));

import { createPushNotification } from "./createPushNotification";

const run = (labelIdsInput: string[]) =>
  createPushNotification.perform(
    { debug: { enabled: false } } as never,
    {
      connection: {},
      userIdInput: "me",
      topicNameInput: "projects/p/topics/t",
      labelIdsInput,
    } as never,
  );

describe("Create Push Notification (Watch Request)", () => {
  it("leaves labelIds out of the watch request when Label ID is empty", async () => {
    await run([]);

    expect(watch).toHaveBeenLastCalledWith({
      userId: "me",
      requestBody: { topicName: "projects/p/topics/t" },
    });
  });

  it("sends the label IDs when Label ID has values", async () => {
    await run(["INBOX"]);

    expect(watch).toHaveBeenLastCalledWith({
      userId: "me",
      requestBody: { topicName: "projects/p/topics/t", labelIds: ["INBOX"] },
    });
  });

  it("rejects with Gmail's error when the watch request is refused", async () => {
    watch.mockRejectedValueOnce(Object.assign(new Error("Invalid topicName"), { code: 400 }));

    await expect(run([])).rejects.toMatchObject({ code: 400, message: "Invalid topicName" });
  });
});
