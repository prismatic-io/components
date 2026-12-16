import { createConnection, invokeDataSource } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { googleConnection } from "../connections";
import { PUBSUB_BASE_URL } from "../constants";
import { listTopicsExamplePayload, topicsExamplePayload } from "../examplePayloads";
import { topics } from "./topics";

const PATH = "/v1/projects/p/topics";

const connection = createConnection(
  googleConnection,
  { clientId: "client-id", clientSecret: "client-secret" },
  { access_token: "test-token" },
);

const params = { connection, projectId: "p" };
const { nextPageToken } = listTopicsExamplePayload.data;

describe("topics data source", () => {
  afterEach(() => nock.cleanAll());

  test("returns sorted label/key elements across every page", async () => {
    const firstTopic = listTopicsExamplePayload.data.topics?.[0];
    const secondTopic = listTopicsExamplePayload.data.topics?.[1];
    const scope = nock(PUBSUB_BASE_URL)
      .get(PATH)
      .query((query) => Object.keys(query).length === 0)
      .reply(200, { topics: [secondTopic], nextPageToken })
      .get(PATH)
      .query({ pageToken: nextPageToken })
      .reply(200, { topics: [firstTopic] });

    const { result } = await invokeDataSource(topics, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual(topicsExamplePayload.result);
  });

  test("returns an empty array when there are no topics", async () => {
    nock(PUBSUB_BASE_URL).get(PATH).query(true).reply(200, {});

    const { result } = await invokeDataSource(topics, params);

    expect(result).toEqual([]);
  });
});
