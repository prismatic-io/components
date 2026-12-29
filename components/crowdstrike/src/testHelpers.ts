import type { ActionContext, Connection } from "@prismatic-io/spectral";
import type { TriggerPayload } from "@prismatic-io/spectral/dist/serverTypes";
import {
  createConnection,
  invokeTrigger,
} from "@prismatic-io/spectral/dist/testing";
import { oauth2ClientCredentials } from "./connections";
import type { FalconPollingState } from "./types";

export const FALCON_BASE = "https://api.crowdstrike.com";

export const testConnection = createConnection(
  oauth2ClientCredentials,
  { tokenUrl: `${FALCON_BASE}/oauth2/token` },
  { access_token: "test-access-token" },
) as Connection;

export interface PollingHarness {
  store: { state: FalconPollingState };
  setStateCalls: FalconPollingState[];
  context: Partial<ActionContext>;
}

export const createPollingHarness = (
  initialState: FalconPollingState = {},
): PollingHarness => {
  const store = { state: initialState };
  const setStateCalls: FalconPollingState[] = [];

  return {
    store,
    setStateCalls,
    context: {
      polling: {
        getState: () => store.state as Record<string, string>,
        setState: (next: Record<string, unknown>) => {
          store.state = next as FalconPollingState;
          setStateCalls.push(next as FalconPollingState);
        },
        invokeAction: () =>
          Promise.reject(
            new Error("invokeAction is not used by this trigger factory"),
          ),
      },
    } as Partial<ActionContext>,
  };
};

export const noPagination = {} as { limit?: number; offset?: number };

export const falconError = (code: number, message: string) => ({
  errors: [{ code, message }],
});

export interface PolledResult {
  payload: { body: { data: unknown } };
  polledNoChanges?: boolean;
}

export const invokePollingTrigger = async (
  trigger: unknown,
  context: Partial<ActionContext>,
  params: Record<string, unknown>,
  payload?: TriggerPayload,
): Promise<{ result: PolledResult }> => {
  const { result } = await invokeTrigger(
    trigger as never,
    context,
    payload,
    params as never,
  );
  return { result: result as unknown as PolledResult };
};
