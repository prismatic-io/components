export const listRequestTypesExamplePayload = {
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
        _expands: [],
        id: "11001",
        _links: {
          self: "https://your-domain.atlassian.net/rest/servicedeskapi/servicedesk/28/requesttype/11001",
        },
        name: "Get IT Help",
        description: "Get IT Help",
        helpText:
          "Please tell us clearly the problem you have within 100 words.",
        issueTypeId: "12345",
        serviceDeskId: "28",
        portalId: "2",
        groupIds: ["12"],
        icon: {
          id: "12345",
          _links: {
            iconUrls: {
              "48x48":
                "https://your-domain.atlassian.net/rest/servicedeskapi/servicedesk/28/requesttype/11001/icon",
              "24x24":
                "https://your-domain.atlassian.net/rest/servicedeskapi/servicedesk/28/requesttype/11001/icon",
              "16x16":
                "https://your-domain.atlassian.net/rest/servicedeskapi/servicedesk/28/requesttype/11001/icon",
              "32x32":
                "https://your-domain.atlassian.net/rest/servicedeskapi/servicedesk/28/requesttype/11001/icon",
            },
          },
        },
      },
    ],
  },
};

export const getRequestTypeExamplePayload = {
  data: {
    _expands: [],
    id: "11001",
    _links: {
      self: "https://your-domain.atlassian.net/rest/servicedeskapi/servicedesk/28/requesttype/11001",
    },
    name: "Get IT Help",
    description: "Get IT Help",
    helpText: "Please tell us clearly the problem you have within 100 words.",
    issueTypeId: "12345",
    serviceDeskId: "28",
    portalId: "2",
    groupIds: ["12"],
    icon: {
      id: "12345",
      _links: {
        iconUrls: {
          "48x48":
            "https://your-domain.atlassian.net/rest/servicedeskapi/servicedesk/28/requesttype/11001/icon",
          "24x24":
            "https://your-domain.atlassian.net/rest/servicedeskapi/servicedesk/28/requesttype/11001/icon",
          "16x16":
            "https://your-domain.atlassian.net/rest/servicedeskapi/servicedesk/28/requesttype/11001/icon",
          "32x32":
            "https://your-domain.atlassian.net/rest/servicedeskapi/servicedesk/28/requesttype/11001/icon",
        },
      },
    },
  },
};

export const selectRequestTypeExamplePayload = {
  result: [{ key: "11001", label: "Get IT Help" }],
};
