import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import rawRequest from "./actions/rawRequest";
import { postmarkConnection } from "./connections";

const raw = process.env.PRISMATIC_LIVE_POSTMARK;
const live = raw ? describe : describe.skip;
const connection = createConnection(
  postmarkConnection,
  raw ? JSON.parse(raw).fields : {},
);

live("test Postmark rawRequest action", () => {
  test("verify the return value of rawRequest action", async () => {
    const { result } = await invoke(rawRequest, {
      connection,
      url: "https://api.postmarkapp.com/servers?count=1&offset=0",
      method: "GET",
      data: [],
      formData: [],
      fileData: [],
      fileDataFileNames: {},
      queryParams: [],
      headers: [],
      responseType: "text",
      timeout: 0,
      retryDelayMS: 0,
      retryAllErrors: false,
      maxRetries: 0,
      useExponentialBackoff: false,
    });

    const data = JSON.parse(result.data);
    expect(typeof data.TotalCount).toBe("number");
    expect(Array.isArray(data.Servers)).toBe(true);
  });
});
