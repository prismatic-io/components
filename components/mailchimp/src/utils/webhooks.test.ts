import { getWebhookExamplePayload } from "../examplePayloads";
import {
  toWebhookEvents,
  toWebhookSources,
  webhookSettingsMatch,
} from "./webhooks";

const noEvents = {
  subscribe: false,
  unsubscribe: false,
  profile: false,
  cleaned: false,
  upemail: false,
  campaign: false,
};

const noSources = { user: false, admin: false, api: false };

describe("toWebhookEvents", () => {
  test("maps the selected events to true and the rest to false", () => {
    expect(toWebhookEvents(["subscribe", "upemail"])).toEqual({
      ...noEvents,
      subscribe: true,
      upemail: true,
    });
  });

  test("ignores values that are not Mailchimp events", () => {
    expect(toWebhookEvents(["campaign", "bogus"])).toEqual({
      ...noEvents,
      campaign: true,
    });
  });

  test("returns every event false for an empty or absent value", () => {
    expect(toWebhookEvents([])).toEqual(noEvents);
    expect(toWebhookEvents(undefined)).toEqual(noEvents);
  });
});

describe("toWebhookSources", () => {
  test("maps the selected sources to true and the rest to false", () => {
    expect(toWebhookSources(["user", "api"])).toEqual({
      ...noSources,
      user: true,
      api: true,
    });
  });

  test("returns every source false for an empty or absent value", () => {
    expect(toWebhookSources([])).toEqual(noSources);
    expect(toWebhookSources(undefined)).toEqual(noSources);
  });
});

describe("webhookSettingsMatch", () => {
  const webhook = getWebhookExamplePayload.data;

  test("matches when every sent event and source has the same value", () => {
    expect(webhookSettingsMatch(webhook, webhook.events, webhook.sources)).toBe(
      true,
    );
  });

  test("does not match when one event differs", () => {
    expect(
      webhookSettingsMatch(
        webhook,
        { ...webhook.events, campaign: true },
        webhook.sources,
      ),
    ).toBe(false);
  });

  test("does not match when one source differs", () => {
    expect(
      webhookSettingsMatch(webhook, webhook.events, {
        ...webhook.sources,
        api: true,
      }),
    ).toBe(false);
  });

  test("ignores event keys Mailchimp returns that the component does not send", () => {
    const withExtraKeys = {
      ...webhook,
      events: { ...webhook.events, extra_event: true },
    };
    expect(
      webhookSettingsMatch(withExtraKeys, webhook.events, webhook.sources),
    ).toBe(true);
  });
});
