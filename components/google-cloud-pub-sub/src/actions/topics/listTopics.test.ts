import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { googleConnection } from "../../connections";
import { PUBSUB_BASE_URL } from "../../constants";
import { listTopicsExamplePayload } from "../../examplePayloads";
import { listTopics } from "./listTopics";

const PATH = "/v1/projects/p/topics";

const connectionInput = createConnection(
  googleConnection,
  { clientId: "client-id", clientSecret: "client-secret" },
  { access_token: "test-token" },
);

const firstTopic = listTopicsExamplePayload.data.topics?.[0];
const secondTopic = listTopicsExamplePayload.data.topics?.[1];
const { nextPageToken } = listTopicsExamplePayload.data;

describe("listTopics", () => {
  afterEach(() => nock.cleanAll());

  test("returns one page with its nextPageToken when Fetch All is off", async () => {
    const scope = nock(PUBSUB_BASE_URL)
      .get(PATH)
      .query({ pageSize: "2" })
      .reply(200, listTopicsExamplePayload.data);

    const { result } = await invoke(listTopics, {
      connectionInput,
      projectId: "p",
      fetchAll: false,
      pagination: { pageToken: "", pageSize: 2 },
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: listTopicsExamplePayload.data });
  });

  test("walks both pages and merges the topics when Fetch All is on", async () => {
    const scope = nock(PUBSUB_BASE_URL)
      .get(PATH)
      .query((query) => Object.keys(query).length === 0)
      .reply(200, { topics: [firstTopic], nextPageToken })
      .get(PATH)
      .query({ pageToken: nextPageToken })
      .reply(200, { topics: [secondTopic] });

    const { result } = await invoke(listTopics, {
      connectionInput,
      projectId: "p",
      fetchAll: true,
      pagination: { pageToken: "", pageSize: 0 },
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({
      data: { topics: [firstTopic, secondTopic], nextPageToken: undefined },
    });
  });

  test("sends a real pageToken and pageSize in the query", async () => {
    const scope = nock(PUBSUB_BASE_URL)
      .get(PATH)
      .query({ pageToken: "abc", pageSize: "5" })
      .reply(200, listTopicsExamplePayload.data);

    await invoke(listTopics, {
      connectionInput,
      projectId: "p",
      fetchAll: false,
      pagination: { pageToken: "abc", pageSize: 5 },
    });

    expect(scope.isDone()).toBe(true);
  });

  test("omits a blank pageToken and a zero pageSize from the query", async () => {
    const scope = nock(PUBSUB_BASE_URL)
      .get(PATH)
      .query((query) => Object.keys(query).length === 0)
      .reply(200, listTopicsExamplePayload.data);

    await invoke(listTopics, {
      connectionInput,
      projectId: "p",
      fetchAll: false,
      pagination: { pageToken: "", pageSize: 0 },
    });

    expect(scope.isDone()).toBe(true);
  });
});
