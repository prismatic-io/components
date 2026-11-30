import { action, util } from "@prismatic-io/spectral";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { mailchimpConnection, mailchimpOAuthConnection } from "./connections";

export const API_KEY = "0123456789abcdefSECRETKEY-us1";
export const ACCESS_TOKEN = "SECRET-ACCESS-TOKEN-0123456789";
export const API_HOST = "https://us1.api.mailchimp.com";
export const METADATA_HOST = "https://login.mailchimp.com";

export const apiKeyConnection = createConnection(mailchimpConnection, {
  apiKey: API_KEY,
});

export const oauthConnection = createConnection(
  mailchimpOAuthConnection,
  {},
  { access_token: ACCESS_TOKEN },
);

const encode = (value: string) => Buffer.from(`_:${value}`).toString("base64");

export const SECRETS = [
  API_KEY,
  ACCESS_TOKEN,
  encode(API_KEY),
  encode(ACCESS_TOKEN),
];

export const captureConsoleLog = () => {
  const lines: string[] = [];
  const spy = vi
    .spyOn(console, "log")
    .mockImplementation((...args: unknown[]) => {
      lines.push(
        args
          .map((arg) =>
            util.types.isString(arg) ? arg : util.types.toJSON(arg, false),
          )
          .join(" "),
      );
    });
  return { lines, restore: () => spy.mockRestore() };
};

const captureContext = action({
  display: {
    label: "Capture Context",
    description: "Test-only action that returns its context.",
  },
  inputs: {},
  perform: async (context) => ({ data: context }),
});

export const createLifecycleContext = async (
  flowName: string,
  webhookUrl: string,
) => {
  const {
    result: { data },
  } = await invoke(
    captureContext,
    {},
    {
      webhookUrls: { [flowName]: webhookUrl },
      flow: { id: "flowId", name: flowName, stableId: "flowStableId" },
    },
  );
  return data;
};
