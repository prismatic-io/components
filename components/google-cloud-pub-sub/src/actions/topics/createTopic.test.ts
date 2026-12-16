import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { googleConnection } from "../../connections";
import { PUBSUB_BASE_URL } from "../../constants";
import { getTopicExamplePayload } from "../../examplePayloads";
import { createTopic } from "./createTopic";

const PATH = "/v1/projects/p/topics/t";

const connectionInput = createConnection(
  googleConnection,
  { clientId: "client-id", clientSecret: "client-secret" },
  { access_token: "test-token" },
);

const params = {
  connectionInput,
  projectId: "p",
  topic: "t",
  additionalFields: {
    labels: undefined,
    messageStoragePolicy: undefined,
    kmsKeyName: "",
    schemaSettings: undefined,
    satisfiesPzs: false,
    messageRetentionDuration: "",
  },
};

describe("createTopic", () => {
  afterEach(() => nock.cleanAll());

  test("creates the topic and reports alreadyExisted false", async () => {
    let sentBody: unknown;
    const scope = nock(PUBSUB_BASE_URL)
      .put(PATH, (body) => {
        sentBody = body;
        return true;
      })
      .reply(200, getTopicExamplePayload.data);

    const { result } = await invoke(createTopic, params);

    expect(scope.isDone()).toBe(true);
    expect(sentBody).toEqual({});
    expect(result).toEqual({ data: { ...getTopicExamplePayload.data, alreadyExisted: false } });
  });

  test("returns the topic name with alreadyExisted true on 409", async () => {
    nock(PUBSUB_BASE_URL)
      .put(PATH)
      .reply(409, { error: { code: 409, message: "Resource already exists in the project" } });

    const { result } = await invoke(createTopic, params);

    expect(result).toEqual({ data: { name: "projects/p/topics/t", alreadyExisted: true } });
  });

  test("rethrows a non-409 error", async () => {
    nock(PUBSUB_BASE_URL)
      .put(PATH)
      .reply(400, { error: { code: 400, message: "Invalid resource name" } });

    await expect(invoke(createTopic, params)).rejects.toThrow("Invalid resource name");
  });
});
