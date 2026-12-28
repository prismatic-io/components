import type { Connection } from "@prismatic-io/spectral";
import { getBaseUrl, getRequestHeaders } from "./client";
import { accessTokenAuth, intercomConnection } from "./connections";
import { API_VERSION_HEADER } from "./constants";

const accessTokenConnection = (fields: Record<string, unknown>): Connection =>
  ({
    key: accessTokenAuth.key,
    configVarKey: "",
    fields: { accessToken: "token-123", ...fields },
  }) as Connection;

describe("getRequestHeaders", () => {
  it("sends no version header when API Version is not set", () => {
    const headers = getRequestHeaders(accessTokenConnection({}));

    expect(headers).toEqual({
      Authorization: "Bearer token-123",
      Accept: "application/json",
    });
  });

  it("sends no version header when API Version is blank", () => {
    const headers = getRequestHeaders(
      accessTokenConnection({ apiVersion: "  " }),
    );

    expect(headers).not.toHaveProperty(API_VERSION_HEADER);
  });

  it("sends the trimmed API Version as the version header", () => {
    const headers = getRequestHeaders(
      accessTokenConnection({ apiVersion: " 2.15 " }),
    );

    expect(headers[API_VERSION_HEADER]).toBe("2.15");
  });

  it("sends the version header on the OAuth 2.0 connection", () => {
    const headers = getRequestHeaders({
      key: intercomConnection.key,
      configVarKey: "",
      fields: { apiVersion: "2.18" },
      token: { access_token: "oauth-token" },
    } as Connection);

    expect(headers).toEqual({
      Authorization: "Bearer oauth-token",
      Accept: "application/json",
      [API_VERSION_HEADER]: "2.18",
    });
  });
});

describe("getBaseUrl", () => {
  it("uses the US host when no region is set", () => {
    expect(getBaseUrl(accessTokenConnection({}))).toBe(
      "https://api.intercom.io/",
    );
  });

  it("uses the US host when the region is blank", () => {
    expect(getBaseUrl(accessTokenConnection({ region: "  " }))).toBe(
      "https://api.intercom.io/",
    );
  });

  it("uses the US host for the us region", () => {
    expect(getBaseUrl(accessTokenConnection({ region: "us" }))).toBe(
      "https://api.intercom.io/",
    );
  });

  it("uses the EU host for the eu region", () => {
    expect(getBaseUrl(accessTokenConnection({ region: "eu" }))).toBe(
      "https://api.eu.intercom.io/",
    );
  });

  it("uses the Australia host for the au region", () => {
    expect(getBaseUrl(accessTokenConnection({ region: "au" }))).toBe(
      "https://api.au.intercom.io/",
    );
  });

  it("throws on an unknown region", () => {
    expect(() => getBaseUrl(accessTokenConnection({ region: "ca" }))).toThrow(
      'Unsupported region "ca"',
    );
  });
});
