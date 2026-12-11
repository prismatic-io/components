import type { ActionContext, TriggerPayload } from "@prismatic-io/spectral";
import type { HttpClient } from "@prismatic-io/spectral/dist/clients/http";
import type {
  ActionLogger,
  ConnectionValue,
} from "@prismatic-io/spectral/dist/serverTypes";
import {
  createConnection,
  invokeTrigger,
} from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { createClient } from "./client";
import { ciscoCatalystCenterBasicAuth } from "./connections/ciscoCatalystCenterBasicAuth";
import { AUTH_TOKEN_HEADER, AUTH_TOKEN_PATH } from "./constants";

export const TEST_TOKEN = "test-session-token";

export const TEST_USERNAME = "api-user";
export const TEST_PASSWORD = "s3cur3P@ssw0rd";

let hostSequence = 0;

export const nextBaseUrl = (): string =>
  `https://catalyst-test-${++hostSequence}.example.com`;

export interface CatalystTestFixture {
  baseUrl: string;
  connection: ConnectionValue;
  scope: nock.Scope;
}

export const catalystFixture = (): CatalystTestFixture => {
  const baseUrl = nextBaseUrl();
  const connection = createConnection(ciscoCatalystCenterBasicAuth, {
    baseUrl,
    username: TEST_USERNAME,
    password: TEST_PASSWORD,
  });

  const scope = nock(baseUrl)
    .post(AUTH_TOKEN_PATH)
    .reply(200, { Token: TEST_TOKEN });

  return { baseUrl, connection, scope };
};

export const withToken = (interceptor: nock.Interceptor): nock.Interceptor =>
  interceptor.matchHeader(AUTH_TOKEN_HEADER, TEST_TOKEN);

export const catalystClient = (
  fixture: CatalystTestFixture,
): Promise<HttpClient> => createClient(fixture.connection);

export interface PollingStore {
  state: Record<string, unknown>;
  setCalls: Record<string, unknown>[];
}

export const createPollingStore = (
  initial: Record<string, unknown> = {},
): PollingStore => ({ state: initial, setCalls: [] });

export const invokePollingTrigger = async <TResult>(
  trigger: { perform: unknown },
  store: PollingStore,
  payload: TriggerPayload,
  params: Record<string, unknown>,
  contextOverrides: Partial<ActionContext> = {},
): Promise<{ result: TResult; loggerMock: ActionLogger }> => {
  const context = {
    ...contextOverrides,
    polling: {
      getState: () => store.state,
      setState: (newState: Record<string, unknown>) => {
        store.state = newState;
        store.setCalls.push(newState);
      },
      invokeAction: () =>
        Promise.reject(new Error("polling.invokeAction is not used")),
    },
  };

  const { result, loggerMock } = await invokeTrigger(
    trigger as unknown as Parameters<typeof invokeTrigger>[0],
    context as unknown as Partial<ActionContext>,
    payload,
    params,
  );

  return { result: result as TResult, loggerMock };
};

export const FREE_TEXT = "O'Brien #1?";

export const FREE_TEXT_ENCODED = "O'Brien%20%231%3F";

export interface RecordedRequest {
  uri: string;
  body: unknown;
  headers: Record<string, string | string[] | undefined>;
}

export const recordRequest = (replyBody: nock.Body = {}) => {
  const requests: RecordedRequest[] = [];
  return {
    requests,
    reply: function (
      this: nock.ReplyFnContext,
      uri: string,
      body: nock.Body,
    ): nock.Body {
      requests.push({ uri, body, headers: this.req.headers });
      return replyBody;
    },
  };
};

export const queryOf = (uri: string): Record<string, string> =>
  Object.fromEntries(new URL(uri, "http://localhost").searchParams.entries());
