import { ComponentTestHarness, createConnection, loggerMock } from "@prismatic-io/spectral/testing";
import component from ".";
import { createClient } from "./client";
import { amqpConnection } from "./connections";

const harness = new ComponentTestHarness(component);

const raw = process.env.PRISMATIC_LIVE_AMQP;
const live = raw ? describe : describe.skip;
const connection = createConnection(amqpConnection, raw ? JSON.parse(raw).fields : {});

const message = "This is my message";

interface CheckConnectionResult {
  product: string;
}

interface GetMessageResult {
  message: string;
}

live("Create client & establish connection", () => {
  beforeAll(async () => {
    const client = await createClient(connection, false, loggerMock());
    try {
      const channel = await client.createChannel();
      await channel.assertQueue("myQueue");
      await channel.purgeQueue("myQueue");
    } finally {
      await client.close();
    }
  }, 20000);

  it("attempts connection", async () => {
    const result = await harness.action("checkConnection", {
      amqpConnection: connection,
    });
    expect((result.data as CheckConnectionResult).product).toStrictEqual("RabbitMQ");
  });

  it("sends a message", async () => {
    const result = await harness.action("publishMessage", {
      queueName: "myQueue",
      message,
      amqpConnection: connection,
    });
    expect(result.data).toStrictEqual(true);
  }, 20000);

  it("gets and acks a message", async () => {
    const queue = "myQueue";
    const result = await harness.action("getMessage", {
      queueName: queue,
      amqpConnection: connection,
      acknowledgeMessage: true,
    });
    expect((result.data as GetMessageResult).message).toStrictEqual(message);
  }, 20000);
});
