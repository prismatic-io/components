import { createHash } from "node:crypto";
import { Agent } from "node:https";
import { isIP } from "node:net";
import { checkServerIdentity } from "node:tls";
import { type Connection, ConnectionError, util } from "@prismatic-io/spectral";
import {
  createClient as createHttpClient,
  type HttpClient,
} from "@prismatic-io/spectral/dist/clients/http";
import { ciscoCatalystCenterBasicAuth } from "./connections";
import {
  AUTH_TOKEN_HEADER,
  AUTH_TOKEN_PATH,
  HTTP_TOO_MANY_REQUESTS,
  ISSUE_RATE_LIMIT_RETRIES,
  ISSUE_RATE_LIMIT_RETRY_DELAY_MS,
  TOKEN_TTL_MS,
} from "./constants";
import type {
  AuthTokenResponse,
  CachedToken,
  CatalystCenterConnectionFields,
  ClientRetryConfig,
  RawRequestClientOptions,
  RequestTarget,
  Session,
} from "./types";

const tokenCache = new Map<string, CachedToken>();

const buildCacheKey = (baseUrl: string, username: string, password: string) =>
  createHash("sha256")
    .update(`${baseUrl}|${username}|${password}`)
    .digest("hex");

const buildTlsAgent = (hostname: string, ignoreSslErrors: boolean): Agent =>
  new Agent({
    rejectUnauthorized: !ignoreSslErrors,
    servername: isIP(hostname) ? undefined : hostname,
    checkServerIdentity: (_dialed, cert) => checkServerIdentity(hostname, cert),
  });

const resolveRequestTarget = (
  applianceUrl: string,
  fields: CatalystCenterConnectionFields,
): RequestTarget => {
  const ignoreSslErrors = fields.ignoreSslErrors === true;
  const tunnelHost = fields.host?.trim() ?? "";

  if (!tunnelHost) {
    return {
      baseUrl: applianceUrl,
      httpsAgent: ignoreSslErrors
        ? new Agent({ rejectUnauthorized: false })
        : undefined,
    };
  }

  const url = new URL(applianceUrl);
  const basePath = applianceUrl.slice(url.origin.length);
  const port =
    fields.port?.trim() || (url.protocol === "https:" ? "443" : "80");

  return {
    baseUrl: `${url.protocol}//${tunnelHost}:${port}${basePath}`,
    hostHeader: url.host,
    httpsAgent:
      url.protocol === "https:"
        ? buildTlsAgent(url.hostname, ignoreSslErrors)
        : undefined,
  };
};

const getConnectionFields = (
  connection: Connection,
): CatalystCenterConnectionFields => ({
  username: util.types.toString(connection.fields.username),
  password: util.types.toString(connection.fields.password),
  baseUrl: connection.fields.baseUrl
    ? util.types.toString(connection.fields.baseUrl)
    : undefined,
  host: connection.fields.host
    ? util.types.toString(connection.fields.host)
    : undefined,
  port: connection.fields.port
    ? util.types.toString(connection.fields.port)
    : undefined,
  ignoreSslErrors: util.types.toBool(connection.fields.ignoreSslErrors),
});

const validateConnection = (
  connection: Connection,
  fields: CatalystCenterConnectionFields,
  applianceUrl: string,
): void => {
  if (connection.key !== ciscoCatalystCenterBasicAuth.key) {
    throw new ConnectionError(
      connection,
      `Received unexpected connection type: ${connection.key}`,
    );
  }

  if (!applianceUrl) {
    throw new ConnectionError(
      connection,
      "No Catalyst Center Base URL was provided. Set it to the appliance's HTTPS address, also when the connection uses the on-prem agent.",
    );
  }

  if (!fields.username || !fields.password) {
    throw new ConnectionError(
      connection,
      "A Catalyst Center username and password are both required to request an authentication token.",
    );
  }
};

const fetchToken = async (
  connection: Connection,
  target: RequestTarget,
  fields: CatalystCenterConnectionFields,
): Promise<string> => {
  const authClient = createHttpClient({
    baseUrl: target.baseUrl,
    headers: {
      Authorization: `Basic ${Buffer.from(`${fields.username}:${fields.password}`).toString("base64")}`,
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(target.hostHeader ? { Host: target.hostHeader } : {}),
    },
    responseType: "json",
    debug: false,
  });

  if (target.httpsAgent) {
    authClient.defaults.httpsAgent = target.httpsAgent;
  }

  const { data } = await authClient.post<AuthTokenResponse>(AUTH_TOKEN_PATH);

  if (!data?.Token) {
    throw new ConnectionError(
      connection,
      "Catalyst Center accepted the credentials but returned no token. Confirm the account is enabled and has API access.",
    );
  }

  return data.Token;
};

const resolveSession = async (connection: Connection): Promise<Session> => {
  const fields = getConnectionFields(connection);
  const applianceUrl = fields.baseUrl?.replace(/\/+$/, "") ?? "";
  validateConnection(connection, fields, applianceUrl);
  const target = resolveRequestTarget(applianceUrl, fields);

  const cacheKey = buildCacheKey(
    applianceUrl,
    fields.username,
    fields.password,
  );

  for (const [key, entry] of tokenCache) {
    if (entry.expiresAt <= Date.now()) {
      tokenCache.delete(key);
    }
  }

  const cached = tokenCache.get(cacheKey);

  let token =
    cached && cached.expiresAt > Date.now() ? cached.token : undefined;
  if (!token) {
    token = await fetchToken(connection, target, fields);
    tokenCache.set(cacheKey, { token, expiresAt: Date.now() + TOKEN_TTL_MS });
  }

  return { target, token };
};

const sessionHeaders = ({
  target,
  token,
}: Session): Record<string, string> => ({
  [AUTH_TOKEN_HEADER]: token,
  ...(target.hostHeader ? { Host: target.hostHeader } : {}),
});

const applyTransport = (client: HttpClient, target: RequestTarget): void => {
  if (target.httpsAgent) {
    client.defaults.httpsAgent = target.httpsAgent;
  }
  client.defaults.paramsSerializer = { indexes: null };
};

const createJsonClient = async (
  connection: Connection,
  retryConfig: ClientRetryConfig | undefined,
  debug = false,
): Promise<HttpClient> => {
  const session = await resolveSession(connection);

  const client = createHttpClient({
    baseUrl: session.target.baseUrl,
    headers: {
      ...sessionHeaders(session),
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    debug,
    responseType: "json",
    retryConfig,
  });
  applyTransport(client, session.target);

  return client;
};

export const createClient = async (
  connection: Connection,
  debug = false,
): Promise<HttpClient> => {
  return await createJsonClient(connection, undefined, debug);
};

export const createIssuePollingClient = async (
  connection: Connection,
  debug = false,
): Promise<HttpClient> => {
  return await createJsonClient(
    connection,
    {
      retries: ISSUE_RATE_LIMIT_RETRIES,
      retryDelay: ISSUE_RATE_LIMIT_RETRY_DELAY_MS,
      retryCondition: (error) =>
        error.response?.status === HTTP_TOO_MANY_REQUESTS,
    },
    debug,
  );
};

export const createRawRequestClient = async (
  connection: Connection,
  options: RawRequestClientOptions,
  debug = false,
): Promise<{ client: HttpClient; authHeaders: Record<string, string> }> => {
  const session = await resolveSession(connection);

  const client = createHttpClient({
    baseUrl: session.target.baseUrl,
    responseType: "json",
    debug,
    ...options,
  });
  applyTransport(client, session.target);

  return { client, authHeaders: sessionHeaders(session) };
};
