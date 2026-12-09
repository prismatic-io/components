import { SUCCESS_RESPONSE } from "../constants";

export const listOrganizationsExamplePayload = {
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
        _links: {
          self: "https://your-domain.atlassian.net/rest/servicedeskapi/organization/1",
        },
        id: "1",
        name: "Charlie Cakes Franchises",
        scimManaged: false,
      },
    ],
  },
};

export const createOrganizationExamplePayload = {
  data: {
    _links: {
      self: "https://your-domain.atlassian.net/rest/servicedeskapi/organization/1",
    },
    id: "1",
    name: "Charlie Cakes Franchises",
    scimManaged: false,
  },
};

export const getOrganizationExamplePayload = {
  data: {
    _links: {
      self: "https://your-domain.atlassian.net/rest/servicedeskapi/organization/1",
    },
    id: "1",
    name: "Charlie Cakes Franchises",
    scimManaged: false,
  },
};

export const deleteOrganizationExamplePayload = {
  data: {
    success: true,
    id: "2",
    message: "Organization deleted successfully",
  },
};

export const listOrganizationUsersExamplePayload = {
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
        accountId:
          "qm:a713c8ea-1075-4e30-9d96-891a7d181739:5ad6d3581db05e2a66fa80b",
        name: "qm:a713c8ea-1075-4e30-9d96-891a7d181739:5ad6d3581db05e2a66fa80b",
        key: "qm:a713c8ea-1075-4e30-9d96-891a7d181739:5ad6d3581db05e2a66fa80b",
        emailAddress: "fred@example.com",
        displayName: "Fred F. User",
        active: true,
        timeZone: "Australia/Sydney",
      },
    ],
  },
};

export const addOrganizationUsersExamplePayload = {
  data: SUCCESS_RESPONSE,
};

export const removeOrganizationUsersExamplePayload = {
  data: SUCCESS_RESPONSE,
};

export const listServiceDeskOrganizationsExamplePayload = {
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
        id: "1",
        name: "Charlie Cakes Franchises",
        _links: {
          self: "https://your-domain.atlassian.net/rest/servicedeskapi/organization/1",
        },
      },
    ],
  },
};

export const addServiceDeskOrganizationExamplePayload = {
  data: SUCCESS_RESPONSE,
};

export const removeServiceDeskOrganizationExamplePayload = {
  data: SUCCESS_RESPONSE,
};

export const listOrganizationPropertiesExamplePayload = {
  data: {
    keys: [
      {
        self: "https://your-domain.atlassian.net/rest/servicedeskapi/organization/1/property/tier",
        key: "tier",
      },
    ],
  },
};

export const getOrganizationPropertyExamplePayload = {
  data: {
    key: "tier",
    value: {
      level: "enterprise",
      region: "us-east",
    },
  },
};

export const setOrganizationPropertyExamplePayload = {
  data: SUCCESS_RESPONSE,
};

export const deleteOrganizationPropertyExamplePayload = {
  data: {
    success: true,
    id: "tier",
    message: "Organization property deleted successfully",
  },
};

export const selectOrganizationExamplePayload = {
  result: [{ key: "1", label: "Charlie Cakes Franchises" }],
};
