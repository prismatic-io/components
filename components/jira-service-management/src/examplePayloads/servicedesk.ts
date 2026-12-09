export const listServiceDesksExamplePayload = {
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
        id: "10001",
        projectId: "11001",
        projectName: "IT Help Desk",
        projectKey: "ITH",
        _links: {
          self: "https://your-domain.atlassian.net/rest/servicedeskapi/servicedesk/10001",
        },
      },
    ],
  },
};

export const getServiceDeskExamplePayload = {
  data: {
    id: "10001",
    projectId: "11001",
    projectName: "IT Help Desk",
    projectKey: "ITH",
    _links: {
      self: "https://your-domain.atlassian.net/rest/servicedeskapi/servicedesk/10001",
    },
  },
};

export const selectServiceDeskExamplePayload = {
  result: [
    { key: "10001", label: "IT Help Desk" },
    { key: "10002", label: "Customer Service" },
  ],
};
