import {
  defaultTriggerPayload,
  invokeTrigger,
} from "@prismatic-io/spectral/dist/testing";
import { describe, expect, test } from "vitest";
import { WEBHOOK_SECRET_HEADER } from "../constants";
import { catalystCenterWebhookExamplePayload } from "../examplePayloads/assurance";
import { catalystCenterWebhook } from "./catalystCenterWebhook";

const SECRET = "s3cur3-w3bh00k-t0k3n";

const payloadWith = (headers: Record<string, string>) => ({
  ...defaultTriggerPayload(),
  headers: { ...defaultTriggerPayload().headers, ...headers },
  body: catalystCenterWebhookExamplePayload.payload.body,
  rawBody: catalystCenterWebhookExamplePayload.payload.rawBody,
});

describe("catalystCenterWebhook payload parse", () => {
  test("returns the delivered payload when no secret is configured", async () => {
    const payload = payloadWith({});
    const { result } = await invokeTrigger(
      catalystCenterWebhook,
      undefined,
      payload,
      { secretHeaderName: WEBHOOK_SECRET_HEADER, secretValue: undefined },
    );

    expect(result?.payload).toEqual(payload);
    expect(result?.payload.body.data).toEqual(
      catalystCenterWebhookExamplePayload.payload.body.data,
    );
  });

  test("accepts a request whose secret header matches", async () => {
    const payload = payloadWith({ [WEBHOOK_SECRET_HEADER]: SECRET });
    const { result } = await invokeTrigger(
      catalystCenterWebhook,
      undefined,
      payload,
      { secretHeaderName: WEBHOOK_SECRET_HEADER, secretValue: SECRET },
    );

    expect(result?.payload).toEqual(payload);
  });

  test("matches the secret header case-insensitively", async () => {
    const payload = payloadWith({ "X-WEBHOOK-TOKEN": SECRET });
    const { result } = await invokeTrigger(
      catalystCenterWebhook,
      undefined,
      payload,
      { secretHeaderName: "x-WeBhOoK-tOkEn", secretValue: SECRET },
    );

    expect(result?.payload).toEqual(payload);
  });

  test("accepts a custom header name", async () => {
    const payload = payloadWith({ "x-catalyst-shared-secret": SECRET });
    const { result } = await invokeTrigger(
      catalystCenterWebhook,
      undefined,
      payload,
      {
        secretHeaderName: "x-catalyst-shared-secret",
        secretValue: SECRET,
      },
    );

    expect(result?.payload).toEqual(payload);
  });

  test("defaults to the documented header name when none is configured", async () => {
    const payload = payloadWith({ [WEBHOOK_SECRET_HEADER]: SECRET });
    const { result } = await invokeTrigger(
      catalystCenterWebhook,
      undefined,
      payload,
      { secretHeaderName: undefined, secretValue: SECRET },
    );

    expect(result?.payload).toEqual(payload);
  });
});

describe("catalystCenterWebhook secret verification", () => {
  test("rejects a request whose secret header is absent", async () => {
    await expect(
      invokeTrigger(catalystCenterWebhook, undefined, payloadWith({}), {
        secretHeaderName: WEBHOOK_SECRET_HEADER,
        secretValue: SECRET,
      }),
    ).rejects.toThrow(
      `The ${WEBHOOK_SECRET_HEADER} header did not carry the expected secret. Rejecting payload.`,
    );
  });

  test("rejects a request whose secret header carries the wrong value", async () => {
    await expect(
      invokeTrigger(
        catalystCenterWebhook,
        undefined,
        payloadWith({ [WEBHOOK_SECRET_HEADER]: "wrong-token" }),
        { secretHeaderName: WEBHOOK_SECRET_HEADER, secretValue: SECRET },
      ),
    ).rejects.toThrow(/did not carry the expected secret/);
  });

  test("rejects a wrong-length secret rather than raising a length error", async () => {
    await expect(
      invokeTrigger(
        catalystCenterWebhook,
        undefined,
        payloadWith({ [WEBHOOK_SECRET_HEADER]: "short" }),
        { secretHeaderName: WEBHOOK_SECRET_HEADER, secretValue: SECRET },
      ),
    ).rejects.toThrow(/did not carry the expected secret/);
  });

  test("names the configured header in the rejection message", async () => {
    await expect(
      invokeTrigger(catalystCenterWebhook, undefined, payloadWith({}), {
        secretHeaderName: "x-catalyst-shared-secret",
        secretValue: SECRET,
      }),
    ).rejects.toThrow(/^The x-catalyst-shared-secret header/);
  });
});

describe("catalystCenterWebhook early return", () => {
  test("returns the payload without verifying during a simulated test execution", async () => {
    const payload = payloadWith({});
    const { result } = await invokeTrigger(
      catalystCenterWebhook,
      { isSimulatedTestExecution: true },
      payload,
      { secretHeaderName: WEBHOOK_SECRET_HEADER, secretValue: SECRET },
    );

    expect(result?.payload).toEqual(payload);
  });
});
