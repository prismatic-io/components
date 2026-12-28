import type { Connection } from "@prismatic-io/spectral";
import { describe, expect, it } from "vitest";
import {
  computeAppSecretProof,
  getAccessToken,
  getAppSecretProofParams,
  getAuthHeaders,
} from "./auth";

const makeConnection = (overrides: Partial<Connection> = {}): Connection =>
  ({
    key: "oauth",
    fields: {
      sendAppSecretProof: "false",
      clientSecret: "test-secret",
      ...overrides.fields,
    },
    token: {
      access_token: "test-access-token",
      ...overrides.token,
    },
    ...overrides,
  }) as unknown as Connection;

describe("getAuthHeaders", () => {
  it("returns Bearer header when proof is off", () => {
    const connection = makeConnection();
    expect(getAuthHeaders(connection)).toEqual({
      Authorization: "Bearer test-access-token",
    });
  });

  it("returns empty headers when proof is on", () => {
    const connection = makeConnection({
      fields: { sendAppSecretProof: "true", clientSecret: "test-secret" },
    });
    expect(getAuthHeaders(connection)).toEqual({});
  });

  it("returns Bearer header when sendAppSecretProof is undefined (non-OAuth connection)", () => {
    const connection = makeConnection({
      key: "sandboxToken",
      fields: { token: "sandbox-token" },
      token: undefined,
    });
    expect(getAuthHeaders(connection)).toEqual({
      Authorization: "Bearer sandbox-token",
    });
  });
});

describe("getAccessToken", () => {
  it("returns token from OAuth token object", () => {
    const connection = makeConnection();
    expect(getAccessToken(connection)).toBe("test-access-token");
  });

  it("falls back to fields.token for non-OAuth connections", () => {
    const connection = makeConnection({
      fields: { token: "field-token" },
      token: undefined,
    });
    expect(getAccessToken(connection)).toBe("field-token");
  });
});

describe("computeAppSecretProof", () => {
  it("computes HMAC-SHA256 of access token with app secret", () => {
    const proof = computeAppSecretProof("my-token", "my-secret");
    expect(proof).toBe(
      "84ddc211c015c2a3f591b4f78e5e885b612673c06555b1034090f5f29db3e1de",
    );
  });

  it("produces different proofs for different tokens", () => {
    const proof1 = computeAppSecretProof("token-a", "secret");
    const proof2 = computeAppSecretProof("token-b", "secret");
    expect(proof1).not.toBe(proof2);
  });
});

describe("getAppSecretProofParams", () => {
  it("returns empty object when proof is off", () => {
    const connection = makeConnection();
    expect(getAppSecretProofParams(connection)).toEqual({});
  });

  it("returns access_token and appsecret_proof when proof is on", () => {
    const connection = makeConnection({
      fields: { sendAppSecretProof: "true", clientSecret: "my-secret" },
    });
    const params = getAppSecretProofParams(connection);
    expect(params).toHaveProperty("access_token", "test-access-token");
    expect(params).toHaveProperty("appsecret_proof");
    expect(params.appsecret_proof).toMatch(/^[a-f0-9]{64}$/);
  });

  it("uses tokenOverride when provided", () => {
    const connection = makeConnection({
      fields: { sendAppSecretProof: "true", clientSecret: "my-secret" },
    });
    const params = getAppSecretProofParams(connection, "page-token");
    expect(params.access_token).toBe("page-token");
  });

  it("returns empty object when sendAppSecretProof is undefined", () => {
    const connection = makeConnection({
      key: "sandboxToken",
      fields: { token: "sandbox-token" },
    });
    expect(getAppSecretProofParams(connection)).toEqual({});
  });
});
