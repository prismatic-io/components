import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { sendSMS } from "./actions/sms";
import { twilioApiKeyConnection } from "./connections";

const raw = process.env.PRISMATIC_LIVE_API_KEY_SECRET;
const live = raw ? describe : describe.skip;
const connection = createConnection(
  twilioApiKeyConnection,
  raw ? JSON.parse(raw).fields : {},
);

live("test SMS action", () => {
  test("verify the query action works as expected", async () => {
    const { result } = await invoke(sendSMS, {
      to: "16059313845",
      from: "15005550006",
      message: "myMessage",
      twilioConnection: connection,
    });
    expect(result.data).toHaveProperty("status");
  });
});
