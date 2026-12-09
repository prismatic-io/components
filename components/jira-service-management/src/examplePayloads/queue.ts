export const listQueuesExamplePayload = {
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
        id: "10",
        name: "Unassigned issues",
        jql: 'project = SD AND assignee is EMPTY AND resolution = Unresolved ORDER BY "Time to resolution" ASC',
        fields: [
          "issuetype",
          "issuekey",
          "summary",
          "created",
          "reporter",
          "duedate",
        ],
        issueCount: 10,
        _links: {
          self: "https://your-domain.atlassian.net/rest/servicedeskapi/servicedesk/1/queue/10",
        },
      },
    ],
  },
};

export const listQueueIssuesExamplePayload = {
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
        fields: {
          summary: "My keyboard is broken",
          issuetype: {
            avatarId: 10002,
            description: "For general IT problems and questions",
            iconUrl:
              "https://your-domain.atlassian.net/servicedesk/issue-type-icons?icon=it-help",
            id: "13",
            name: "IT Help",
            self: "https://your-domain.atlassian.net/rest/api/2/issuetype/13",
            subtask: false,
          },
          duedate: "2015-11-11T14:17:13.000+0700",
          created: "2015-11-09T14:17:13.000+0700",
          reporter: {
            accountId:
              "qm:a713c8ea-1075-4e30-9d96-891a7d181739:5ad6d3581db05e2a66fa80b",
            name: "qm:a713c8ea-1075-4e30-9d96-891a7d181739:5ad6d3581db05e2a66fa80b",
            emailAddress: "fred@example.com",
            displayName: "Fred F. User",
            active: true,
            timeZone: "Australia/Sydney",
          },
        },
        id: "10001",
        key: "SD-1",
        self: "https://your-domain.atlassian.net/rest/servicedeskapi/rest/api/2/issue/10001",
      },
    ],
  },
};

export const selectQueueExamplePayload = {
  result: [{ key: "10", label: "Unassigned issues" }],
};
