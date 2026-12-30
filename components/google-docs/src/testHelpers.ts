import { createConnection } from "@prismatic-io/spectral/testing";
import { googleDocsOauth2 } from "./connections";

export const DOCS_HOST = "https://docs.googleapis.com";

export const ACCESS_TOKEN = "test-token";

export const AUTH_HEADERS = { Authorization: `Bearer ${ACCESS_TOKEN}` };

export const NOT_FOUND_ERROR = {
  error: {
    code: 404,
    message: "Requested entity was not found.",
    status: "NOT_FOUND",
  },
};

export const connection = createConnection(
  googleDocsOauth2,
  {},
  { access_token: ACCESS_TOKEN },
);

export const connectionWithoutToken = createConnection(
  googleDocsOauth2,
  {},
  {},
);
