import { SUCCESS_RESPONSE } from "../constants";

export const createCustomerExamplePayload = {
  data: {
    accountId:
      "qm:a713c8ea-1075-4e30-9d96-891a7d181739:5ad6d3581db05e2a66fa80b",
    name: "qm:a713c8ea-1075-4e30-9d96-891a7d181739:5ad6d3581db05e2a66fa80b",
    key: "qm:a713c8ea-1075-4e30-9d96-891a7d181739:5ad6d3581db05e2a66fa80b",
    emailAddress: "fred@example.com",
    displayName: "Fred F. User",
    active: true,
    timeZone: "Australia/Sydney",
  },
};

export const createPortalOnlyCustomerExamplePayload = {
  data: {
    accountId: "5b10ac8d82e05b22cc7d4ef5",
    name: "fred@example.com",
    emailAddress: "fred@example.com",
    displayName: "Fred F. User",
    active: true,
    timeZone: "Australia/Sydney",
    _links: {
      jiraRest:
        "https://your-domain.atlassian.net/rest/api/2/user?accountId=5b10ac8d82e05b22cc7d4ef5",
      self: "https://your-domain.atlassian.net/rest/api/2/user?accountId=5b10ac8d82e05b22cc7d4ef5",
    },
  },
};

export const listCustomersExamplePayload = {
  data: {
    _expands: [],
    size: 1,
    start: 0,
    limit: 50,
    isLastPage: true,
    _links: {
      base: "https://your-domain.atlassian.net/rest/servicedeskapi",
      context: "context",
    },
    values: [
      {
        accountId: "5b10ac8d82e05b22cc7d4ef5",
        emailAddress: "fred@example.com",
        displayName: "Fred F. User",
        active: true,
        timeZone: "Australia/Sydney",
        _links: {
          jiraRest:
            "https://your-domain.atlassian.net/rest/api/2/user?accountId=5b10ac8d82e05b22cc7d4ef5",
          self: "https://your-domain.atlassian.net/rest/api/2/user?accountId=5b10ac8d82e05b22cc7d4ef5",
        },
      },
    ],
  },
};

export const addCustomersExamplePayload = {
  data: SUCCESS_RESPONSE,
};

export const removeCustomersExamplePayload = {
  data: SUCCESS_RESPONSE,
};

export const revokePortalAccessExamplePayload = {
  data: SUCCESS_RESPONSE,
};
