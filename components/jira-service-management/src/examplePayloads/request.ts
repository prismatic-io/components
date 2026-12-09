import type { TriggerPayload } from "@prismatic-io/spectral";
import { SUCCESS_RESPONSE } from "../constants";

export const listRequestsExamplePayload = {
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
        issueId: "107001",
        issueKey: "HELPDESK-1",
        summary: "Request JSD help via REST",
        requestTypeId: "25",
        serviceDeskId: "10",
        createdDate: {
          epochMillis: 1444290120000,
          friendly: "Monday 14:42 PM",
          iso8601: "2015-10-08T14:42:00+0700",
          jira: "2015-10-08T14:42:00.000+0700",
        },
        currentStatus: {
          status: "Waiting for Support",
          statusCategory: "NEW",
        },
      },
    ],
  },
};

export const createRequestExamplePayload = {
  data: {
    issueId: "107001",
    issueKey: "HELPDESK-1",
    summary: "Request JSD help via REST",
    requestTypeId: "25",
    serviceDeskId: "10",
    createdDate: {
      epochMillis: 1444290120000,
      friendly: "Monday 14:42 PM",
      iso8601: "2015-10-08T14:42:00+0700",
    },
    reporter: {
      accountId:
        "qm:a713c8ea-1075-4e30-9d96-891a7d181739:5ad6d3581db05e2a66fa80b",
      displayName: "Fred F. User",
      emailAddress: "fred@example.com",
    },
    currentStatus: {
      status: "Waiting for Support",
      statusCategory: "NEW",
    },
  },
};

export const getRequestExamplePayload = {
  data: {
    issueId: "107001",
    issueKey: "HELPDESK-1",
    summary: "Request JSD help via REST",
    requestTypeId: "25",
    serviceDeskId: "10",
    createdDate: {
      epochMillis: 1444290120000,
      friendly: "Monday 14:42 PM",
      iso8601: "2015-10-08T14:42:00+0700",
      jira: "2015-10-08T14:42:00.000+0700",
    },
    reporter: {
      accountId:
        "qm:a713c8ea-1075-4e30-9d96-891a7d181739:5ad6d3581db05e2a66fa80b",
      displayName: "Fred F. User",
      emailAddress: "fred@example.com",
      active: true,
      timeZone: "Australia/Sydney",
    },
    currentStatus: {
      status: "Waiting for Support",
      statusCategory: "NEW",
    },
    _links: {
      jiraRest: "https://your-domain.atlassian.net/rest/api/2/issue/107001",
      web: "https://your-domain.atlassian.net/servicedesk/customer/portal/10/HELPDESK-1",
      self: "https://your-domain.atlassian.net/rest/servicedeskapi/request/107001",
    },
  },
};

export const addCommentExamplePayload = {
  data: {
    _expands: ["attachment", "renderedBody"],
    id: "1000",
    body: "Hello there",
    public: true,
    author: {
      accountId:
        "qm:a713c8ea-1075-4e30-9d96-891a7d181739:5ad6d3581db05e2a66fa80b",
      emailAddress: "fred@example.com",
      displayName: "Fred F. User",
      active: true,
      timeZone: "Australia/Sydney",
    },
    created: {
      epochMillis: 1444360920000,
      friendly: "Today 10:22 AM",
      iso8601: "2015-10-09T10:22:00+0700",
      jira: "2015-10-09T10:22:00.000+0700",
    },
    _links: {
      self: "https://your-domain.atlassian.net/rest/servicedeskapi/request/2000/comment/1000",
    },
  },
};

export const listCommentsExamplePayload = {
  data: {
    _expands: [],
    size: 1,
    start: 0,
    limit: 50,
    isLastPage: true,
    _links: {
      base: "https://your-domain.atlassian.net/rest/servicedeskapi",
    },
    values: [
      {
        _expands: ["attachment", "renderedBody"],
        id: "1000",
        body: "Hello there",
        public: true,
        author: {
          accountId:
            "qm:a713c8ea-1075-4e30-9d96-891a7d181739:5ad6d3581db05e2a66fa80b",
          displayName: "Fred F. User",
          emailAddress: "fred@example.com",
          active: true,
          timeZone: "Australia/Sydney",
        },
        created: {
          epochMillis: 1444360920000,
          friendly: "Today 10:22 AM",
          iso8601: "2015-10-09T10:22:00+0700",
        },
        _links: {
          self: "https://your-domain.atlassian.net/rest/servicedeskapi/request/2000/comment/1000",
        },
      },
    ],
  },
};

export const addAttachmentExamplePayload = {
  data: {
    comment: {
      _expands: ["attachment", "renderedBody"],
      id: "1000",
      body: "Please find the screenshot attached.",
      public: true,
      author: {
        accountId:
          "qm:a713c8ea-1075-4e30-9d96-891a7d181739:5ad6d3581db05e2a66fa80b",
        displayName: "Fred F. User",
        emailAddress: "fred@example.com",
      },
      created: {
        epochMillis: 1444360920000,
        friendly: "Today 10:22 AM",
        iso8601: "2015-10-09T10:22:00+0700",
      },
      _links: {
        self: "https://your-domain.atlassian.net/rest/servicedeskapi/request/2000/comment/1000",
      },
    },
    attachments: {
      _expands: [],
      size: 1,
      start: 0,
      limit: 50,
      isLastPage: true,
      values: [
        {
          filename: "screenshot.png",
          author: {
            accountId:
              "qm:a713c8ea-1075-4e30-9d96-891a7d181739:5ad6d3581db05e2a66fa80b",
            displayName: "Fred F. User",
          },
          created: {
            epochMillis: 1444360920000,
            friendly: "Today 10:22 AM",
            iso8601: "2015-10-09T10:22:00+0700",
          },
          size: 23123,
          mimeType: "image/png",
          _links: {
            content:
              "https://your-domain.atlassian.net/servicedesk/customershim/secure/attachment/10000/screenshot.png",
            thumbnail:
              "https://your-domain.atlassian.net/servicedesk/customershim/secure/thumbnail/10000/_thumb_10000.png",
          },
        },
      ],
    },
  },
};

export const uploadTemporaryFileExamplePayload = {
  data: {
    temporaryAttachmentId: "temp8186986881700442965",
    fileName: "atlassian.png",
  },
};

export const listApprovalsExamplePayload = {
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
        name: "Please approve this request",
        finalDecision: "pending",
        canAnswerApproval: true,
        approvers: [
          {
            approver: {
              accountId:
                "qm:a713c8ea-1075-4e30-9d96-891a7d181739:5ad6d3581db05e2a66fa80b",
              displayName: "Fred F. User",
              emailAddress: "fred@example.com",
            },
            approverDecision: "pending",
          },
        ],
        createdDate: {
          epochMillis: 1475046060000,
          iso8601: "2016-09-28T14:01:00+0700",
        },
      },
    ],
  },
};

export const approveRequestExamplePayload = {
  data: {
    id: "1",
    name: "Please approve this request",
    finalDecision: "approved",
    canAnswerApproval: false,
    approvers: [
      {
        approver: {
          accountId:
            "qm:a713c8ea-1075-4e30-9d96-891a7d181739:5ad6d3581db05e2a66fa80b",
          displayName: "Fred F. User",
          emailAddress: "fred@example.com",
        },
        approverDecision: "approved",
      },
    ],
    completedDate: {
      epochMillis: 1475134200000,
      iso8601: "2016-09-29T14:30:00+0700",
    },
  },
};

export const listSlaExamplePayload = {
  data: {
    _expands: [],
    size: 1,
    start: 0,
    limit: 50,
    isLastPage: true,
    _links: {
      base: "https://your-domain.atlassian.net/rest/servicedeskapi",
    },
    values: [
      {
        id: "1",
        name: "Time to first response",
        completedCycles: [],
        ongoingCycle: {
          startTime: {
            epochMillis: 1444290120000,
            iso8601: "2015-10-08T14:42:00+0700",
          },
          breached: false,
          goalDuration: { millis: 28800000 },
          elapsedTime: { millis: 3600000 },
        },
      },
    ],
  },
};

export const listTransitionsExamplePayload = {
  data: {
    _expands: [],
    size: 2,
    start: 0,
    limit: 50,
    isLastPage: true,
    _links: {
      base: "https://your-domain.atlassian.net/rest/servicedeskapi",
    },
    values: [
      { id: "5", name: "In Progress" },
      { id: "31", name: "Resolved" },
    ],
  },
};

export const transitionRequestExamplePayload = {
  data: SUCCESS_RESPONSE,
};

export const selectRequestExamplePayload = {
  result: [{ key: "107001", label: "HELPDESK-1 — Request JSD help via REST" }],
};

export const selectTransitionExamplePayload = {
  result: [
    { key: "5", label: "In Progress" },
    { key: "31", label: "Resolved" },
  ],
};

export const selectApprovalExamplePayload = {
  result: [{ key: "1", label: "Please approve this request" }],
};

export const onNewRequestExamplePayload: {
  payload: TriggerPayload;
  polledNoChanges?: boolean;
} = {
  payload: {
    headers: {},
    queryParameters: {},
    rawBody: { data: undefined, contentType: undefined },
    body: {
      data: [
        {
          issueId: "107001",
          issueKey: "HELPDESK-1",
          summary: "Request JSD help via REST",
          requestTypeId: "25",
          serviceDeskId: "10",
          createdDate: {
            epochMillis: 1444290120000,
            friendly: "Monday 14:42 PM",
            iso8601: "2015-10-08T14:42:00+0700",
            jira: "2015-10-08T14:42:00.000+0700",
          },
          currentStatus: {
            status: "Waiting for Support",
            statusCategory: "NEW",
          },
          reporter: {
            accountId:
              "qm:a713c8ea-1075-4e30-9d96-891a7d181739:5ad6d3581db05e2a66fa80b",
            displayName: "Fred F. User",
            emailAddress: "fred@example.com",
          },
        },
      ],
    },
    pathFragment: "",
    webhookUrls: {},
    webhookApiKeys: {},
    invokeUrl: "",
    executionId: "",
    customer: { id: "", name: "", externalId: "" },
    instance: { id: "", name: "" },
    user: { id: "", name: "", email: "", externalId: "" },
    integration: {
      id: "",
      name: "",
      versionSequenceId: "",
      externalVersion: "",
    },
    flow: { id: "", name: "", stableId: "" },
    startedAt: "2026-05-12T00:00:00.000Z",
    globalDebug: false,
  },
  polledNoChanges: false,
};
