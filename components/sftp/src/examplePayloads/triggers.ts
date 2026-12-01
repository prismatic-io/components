import type { TriggerBaseResult, TriggerPayload } from "@prismatic-io/spectral";

export const newOrModifiedFilesExamplePayload: TriggerBaseResult<TriggerPayload> =
  {
    payload: {
      headers: {},
      body: {
        data: {
          newFiles: [
            {
              path: "/remote/uploads/invoice-2024-01.csv",
              size: 1024,
              modifiedAt: 1707754800000,
            },
          ],
          modifiedFiles: [
            {
              path: "/remote/uploads/report-q4.xlsx",
              size: 2048,
              modifiedAt: 1707754900000,
            },
          ],
        },
        contentType: "",
      },
      rawBody: {
        data: {},
        contentType: "",
      },
      queryParameters: {},
      pathFragment: "",
      webhookUrls: {
        "": "",
      },
      webhookApiKeys: {
        "": [""],
      },
      invokeUrl: "",
      executionId: "",
      customer: {
        id: "",
        name: "",
        externalId: "",
      },
      instance: {
        id: "",
        name: "",
      },
      user: {
        id: "",
        name: "",
        externalId: "",
        email: "",
      },
      integration: {
        id: "",
        name: "",
        versionSequenceId: "",
        externalVersion: "",
      },
      flow: {
        id: "",
        name: "",
        stableId: "",
      },
      startedAt: "",
      globalDebug: false,
    },
  };
