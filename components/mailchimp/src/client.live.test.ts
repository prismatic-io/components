import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { getListsInfo } from "./actions/lists/getListsInfo";
import listWebhooks from "./actions/webhooks/listWebhooks";
import { createClient } from "./client";
import { mailchimpConnection } from "./connections";
import { captureConsoleLog } from "./testHelpers";

const raw = process.env.PRISMATIC_LIVE_API_KEY;
const live = raw ? describe : describe.skip;
const apiKey: string = raw ? JSON.parse(raw).fields.apiKey : "";

const connection = createConnection(mailchimpConnection, { apiKey });

const secretForms = () => [
  apiKey,
  Buffer.from(`_:${apiKey}`).toString("base64"),
  Buffer.from(`anystring:${apiKey}`).toString("base64"),
];

const debugContext = {
  debug: {
    enabled: true,
    timeElapsed: { mark: () => {}, measure: () => {} },
    memoryUsage: () => {},
    results: {
      timeElapsed: { marks: {}, measurements: {} },
      memoryUsage: [],
      allowedMemory: 0,
    },
  },
};

const expectNoKey = (lines: string[]) => {
  expect(lines.length).toBeGreaterThan(0);
  const text = lines.join("\n");
  for (const secret of secretForms()) expect(text).not.toContain(secret);
};

live("live Mailchimp API Key connection with debug on", () => {
  test("the client reaches Mailchimp and its debug log omits the key", async () => {
    const log = captureConsoleLog();
    let health: unknown;
    try {
      const client = await createClient(connection, true);
      ({
        data: { health_status: health },
      } = await client.get("/ping"));
    } finally {
      log.restore();
    }
    expect(health).toBe("Everything's Chimpy!");
    expectNoKey(log.lines);
  });

  test("Get Lists Info and List Webhooks run live and their debug logs omit the key", async () => {
    const log = captureConsoleLog();
    let lists: Array<{ id: string }>;
    let webhooks: unknown;
    try {
      const listsResult = await invoke(
        getListsInfo,
        { connection, fetchAll: false, pagination: { count: 1, offset: 0 } },
        debugContext,
      );
      lists = (listsResult.result?.data as { lists: Array<{ id: string }> })
        .lists;
      expect(lists.length).toBeGreaterThan(0);
      const webhooksResult = await invoke(
        listWebhooks,
        { connection, listId: lists[0].id },
        debugContext,
      );
      webhooks = webhooksResult.result?.data;
    } finally {
      log.restore();
    }
    expect(webhooks).toBeDefined();
    expectNoKey(log.lines);
  });
});
