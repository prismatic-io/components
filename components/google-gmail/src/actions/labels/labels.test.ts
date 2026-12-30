import { util } from "@prismatic-io/spectral";
import { invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { getLabelByNameExamplePayload, listLabelsExamplePayload } from "../../examplePayloads";
import {
  GMAIL_HOST,
  googleErrorReply,
  OAUTH_ACCESS_TOKEN,
  oauthConnection,
} from "../../testHelpers";
import labels from ".";

const LABELS_PATH = "/gmail/v1/users/me/labels";

describe("labels", () => {
  beforeAll(() => {
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.cleanAll();
  });

  describe("listLabels", () => {
    it("returns the labels of the mailbox", async () => {
      const scope = nock(GMAIL_HOST)
        .get(LABELS_PATH)
        .matchHeader("authorization", `Bearer ${OAUTH_ACCESS_TOKEN}`)
        .reply(200, listLabelsExamplePayload.data);

      const { result } = await invoke(labels.listLabels, {
        connection: oauthConnection,
        userId: "me",
      });

      expect(result.data).toEqual(listLabelsExamplePayload.data);
      expect(scope.isDone()).toBe(true);
    });

    it("encodes a free-text user ID in the path", async () => {
      const scope = nock(GMAIL_HOST)
        .get("/gmail/v1/users/O%27Brien%20%231%3F/labels")
        .reply(200, listLabelsExamplePayload.data);

      await invoke(labels.listLabels, { connection: oauthConnection, userId: "O'Brien #1?" });

      expect(scope.isDone()).toBe(true);
    });

    it("rejects with the status code when Gmail refuses the request", async () => {
      nock(GMAIL_HOST).get(LABELS_PATH).reply(403, googleErrorReply(403, "PERMISSION_DENIED"));

      await expect(
        invoke(labels.listLabels, { connection: oauthConnection, userId: "me" }),
      ).rejects.toMatchObject({ code: 403 });
    });
  });

  describe("getLabelByName", () => {
    it("returns the label whose name matches exactly", async () => {
      nock(GMAIL_HOST).get(LABELS_PATH).reply(200, listLabelsExamplePayload.data);

      const { result } = await invoke(labels.getLabelByName, {
        connection: oauthConnection,
        labelName: util.types.toString(getLabelByNameExamplePayload.data.name),
        userId: "me",
      });

      expect(result.data).toEqual(getLabelByNameExamplePayload.data);
    });

    it("throws when no label has the name", async () => {
      nock(GMAIL_HOST).get(LABELS_PATH).reply(200, listLabelsExamplePayload.data);

      await expect(
        invoke(labels.getLabelByName, {
          connection: oauthConnection,
          labelName: "work projects",
          userId: "me",
        }),
      ).rejects.toThrow("Unable to find a label with name work projects");
    });

    it("rejects with the status code when Gmail refuses the request", async () => {
      nock(GMAIL_HOST).get(LABELS_PATH).reply(401, googleErrorReply(401, "UNAUTHENTICATED"));

      await expect(
        invoke(labels.getLabelByName, {
          connection: oauthConnection,
          labelName: "INBOX",
          userId: "me",
        }),
      ).rejects.toMatchObject({ code: 401 });
    });
  });
});
