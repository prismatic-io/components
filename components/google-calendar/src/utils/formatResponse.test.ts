import { formatResponse } from "./formatResponse";

const url = "https://www.googleapis.com/calendar/v3/calendars/primary";

describe("formatResponse", () => {
  test("flattens fetch headers and keeps only the documented keys", () => {
    const headers = new Headers();
    headers.append("Content-Type", "application/json; charset=UTF-8");
    headers.append("Vary", "Origin");
    headers.append("Vary", "X-Origin");

    const response = {
      data: { id: "primary" },
      headers,
      status: 200,
      statusText: "OK",
      url,
      config: { headers: { Authorization: "Bearer test-access-token" } },
      size: 0,
    };

    expect(formatResponse(response)).toEqual({
      data: { id: "primary" },
      headers: {
        "content-type": "application/json; charset=UTF-8",
        vary: "Origin, X-Origin",
      },
      status: 200,
      statusText: "OK",
      request: { responseURL: url },
    });
  });

  test("passes plain header records through", () => {
    const headers = { "content-type": "application/json", ":status": 200 };

    expect(
      formatResponse({
        data: "",
        headers,
        status: 204,
        statusText: "No Content",
        url,
      })
    ).toEqual({
      data: "",
      headers,
      status: 204,
      statusText: "No Content",
      request: { responseURL: url },
    });
  });
});
