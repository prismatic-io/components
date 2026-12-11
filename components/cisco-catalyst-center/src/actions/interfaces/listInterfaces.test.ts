import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { listInterfacesExamplePayload } from "../../examplePayloads/interfaces";
import { catalystFixture, queryOf, recordRequest } from "../../testHelpers";
import { listInterfaces } from "./listInterfaces";

const PATH = `${INTENT_API_BASE}/interface`;

const inputs = { fetchAll: false, pagination: { offset: 1, limit: 2 } };

describe("listInterfaces", () => {
  afterEach(() => nock.cleanAll());

  test("requests the first page at the one-based offset", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query({ offset: "1", limit: "2" })
      .reply(200, listInterfacesExamplePayload.data);

    const { result } = await invoke(listInterfaces, { connection, ...inputs });

    expect(result.data).toEqual(listInterfacesExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).query(true).reply(500, { message: "internal error" });

    await expect(
      invoke(listInterfaces, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("listInterfaces request construction", () => {
  afterEach(() => nock.cleanAll());

  test("sends only the page window when nothing optional is set", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({ response: [] });
    scope
      .get(`${INTENT_API_BASE}/interface`)
      .query(true)
      .reply(200, sent.reply);

    await invoke(listInterfaces, {
      connection,
      fetchAll: false,
      pagination: { offset: undefined, limit: undefined },
    });

    expect(sent.requests).toHaveLength(1);
    expect(queryOf(sent.requests[0].uri)).toEqual({
      offset: "1",
      limit: "500",
    });
  });
});
