export const sdUserDtoSchema = {
  type: "object" as const,
  properties: {
    _links: {
      type: "object",
      properties: {
        avatarUrls: {
          type: "object",
          additionalProperties: { type: "string" },
        },
        jiraRest: { type: "string", format: "uri" },
        self: { type: "string", format: "uri" },
      },
    },
    accountId: { type: "string" },
    active: { type: "boolean" },
    displayName: { type: "string" },
    emailAddress: { type: "string" },
    key: { type: "string" },
    name: { type: "string" },
    timeZone: { type: "string" },
  },
};

export const sdPagedDtoUserDtoSchema = {
  type: "object" as const,
  properties: {
    _expands: { type: "array", items: { type: "string" } },
    _links: {
      type: "object",
      properties: {
        base: { type: "string", format: "uri" },
        context: { type: "string" },
        next: { type: "string", format: "uri" },
        prev: { type: "string", format: "uri" },
        self: { type: "string", format: "uri" },
      },
    },
    isLastPage: { type: "boolean" },
    limit: { type: "integer" },
    size: { type: "integer" },
    start: { type: "integer" },
    values: { type: "array", items: sdUserDtoSchema },
  },
};

export const sdOrganizationDtoSchema = {
  type: "object" as const,
  properties: {
    _links: {
      type: "object",
      properties: {
        self: { type: "string", format: "uri" },
      },
    },
    created: {
      type: "object",
      properties: {
        epochMillis: { type: "integer" },
        friendly: { type: "string" },
        iso8601: { type: "string" },
        jira: { type: "string" },
      },
    },
    id: { type: "string" },
    name: { type: "string" },
    scimManaged: { type: "boolean" },
    uuid: { type: "string" },
  },
};

export const sdPagedDtoOrganizationDtoSchema = {
  type: "object" as const,
  properties: {
    _expands: { type: "array", items: { type: "string" } },
    _links: {
      type: "object",
      properties: {
        base: { type: "string", format: "uri" },
        context: { type: "string" },
        next: { type: "string", format: "uri" },
        prev: { type: "string", format: "uri" },
        self: { type: "string", format: "uri" },
      },
    },
    isLastPage: { type: "boolean" },
    limit: { type: "integer" },
    size: { type: "integer" },
    start: { type: "integer" },
    values: { type: "array", items: sdOrganizationDtoSchema },
  },
};

export const sdFieldMetadataSchema = {
  type: "object" as const,
  properties: {
    allowedValues: { type: "array", items: {} },
    autoCompleteUrl: { type: "string" },
    configuration: { type: "object", additionalProperties: true },
    defaultValue: {},
    hasDefaultValue: { type: "boolean" },
    key: { type: "string" },
    name: { type: "string" },
    operations: { type: "array", items: { type: "string" } },
    required: { type: "boolean" },
    schema: {
      type: "object",
      properties: {
        configuration: { type: "object", additionalProperties: true },
        custom: { type: "string" },
        customId: { type: "integer" },
        items: { type: "string" },
        system: { type: "string" },
        type: { type: "string" },
      },
      required: ["type"],
    },
  },
  required: ["key", "name", "operations", "required", "schema"],
};

export const sdAttachmentDtoSchema = {
  type: "object" as const,
  properties: {
    _links: {
      type: "object",
      properties: {
        content: { type: "string", format: "uri" },
        jiraRest: { type: "string", format: "uri" },
        self: { type: "string", format: "uri" },
        thumbnail: { type: "string", format: "uri" },
      },
    },
    author: {
      type: "object",
      properties: {
        _links: {
          type: "object",
          properties: {
            avatarUrls: {
              type: "object",
              additionalProperties: { type: "string" },
            },
            jiraRest: { type: "string", format: "uri" },
            self: { type: "string", format: "uri" },
          },
        },
        accountId: { type: "string" },
        active: { type: "boolean" },
        displayName: { type: "string" },
        emailAddress: { type: "string" },
        key: { type: "string" },
        name: { type: "string" },
        timeZone: { type: "string" },
      },
    },
    created: {
      type: "object",
      properties: {
        epochMillis: { type: "integer" },
        friendly: { type: "string" },
        iso8601: { type: "string" },
        jira: { type: "string" },
      },
    },
    filename: { type: "string" },
    mimeType: { type: "string" },
    size: { type: "integer" },
  },
};

export const sdCommentDtoSchema = {
  type: "object" as const,
  properties: {
    _expands: { type: "array", items: { type: "string" } },
    _links: {
      type: "object",
      properties: {
        self: { type: "string", format: "uri" },
      },
    },
    attachments: {
      type: "object",
      properties: {
        _expands: { type: "array", items: { type: "string" } },
        _links: {
          type: "object",
          properties: {
            base: { type: "string", format: "uri" },
            context: { type: "string" },
            next: { type: "string", format: "uri" },
            prev: { type: "string", format: "uri" },
            self: { type: "string", format: "uri" },
          },
        },
        isLastPage: { type: "boolean" },
        limit: { type: "integer" },
        size: { type: "integer" },
        start: { type: "integer" },
        values: { type: "array", items: sdAttachmentDtoSchema },
      },
    },
    author: {
      type: "object",
      properties: {
        _links: {
          type: "object",
          properties: {
            avatarUrls: {
              type: "object",
              additionalProperties: { type: "string" },
            },
            jiraRest: { type: "string", format: "uri" },
            self: { type: "string", format: "uri" },
          },
        },
        accountId: { type: "string" },
        active: { type: "boolean" },
        displayName: { type: "string" },
        emailAddress: { type: "string" },
        key: { type: "string" },
        name: { type: "string" },
        timeZone: { type: "string" },
      },
    },
    body: { type: "string" },
    created: {
      type: "object",
      properties: {
        epochMillis: { type: "integer" },
        friendly: { type: "string" },
        iso8601: { type: "string" },
        jira: { type: "string" },
      },
    },
    id: { type: "string" },
    public: { type: "boolean" },
    renderedBody: {
      type: "object",
      properties: {
        html: { type: "string" },
      },
    },
  },
};

export const sdRequestTypeFieldDtoSchema = {
  type: "object" as const,
  properties: {
    defaultValues: {
      type: "array",
      items: {
        type: "object",
        properties: {
          children: { type: "array", items: { type: "object" } },
          label: { type: "string" },
          value: { type: "string" },
        },
      },
    },
    description: { type: "string" },
    fieldId: { type: "string" },
    jiraSchema: {
      type: "object",
      properties: {
        configuration: { type: "object", additionalProperties: true },
        custom: { type: "string" },
        customId: { type: "integer" },
        items: { type: "string" },
        system: { type: "string" },
        type: { type: "string" },
      },
      required: ["type"],
    },
    name: { type: "string" },
    presetValues: { type: "array", items: { type: "string" } },
    required: { type: "boolean" },
    validValues: {
      type: "array",
      items: {
        type: "object",
        properties: {
          children: { type: "array", items: { type: "object" } },
          label: { type: "string" },
          value: { type: "string" },
        },
      },
    },
    visible: { type: "boolean" },
  },
};

export const sdSlaInformationDtoSchema = {
  type: "object" as const,
  properties: {
    _links: {
      type: "object",
      properties: {
        self: { type: "string", format: "uri" },
      },
    },
    completedCycles: {
      type: "array",
      items: {
        type: "object",
        properties: {
          breachTime: {
            type: "object",
            properties: {
              epochMillis: { type: "integer" },
              friendly: { type: "string" },
              iso8601: { type: "string" },
              jira: { type: "string" },
            },
          },
          breached: { type: "boolean" },
          elapsedTime: {
            type: "object",
            properties: {
              friendly: { type: "string" },
              millis: { type: "integer" },
            },
          },
          goalDuration: {
            type: "object",
            properties: {
              friendly: { type: "string" },
              millis: { type: "integer" },
            },
          },
          remainingTime: {
            type: "object",
            properties: {
              friendly: { type: "string" },
              millis: { type: "integer" },
            },
          },
          startTime: {
            type: "object",
            properties: {
              epochMillis: { type: "integer" },
              friendly: { type: "string" },
              iso8601: { type: "string" },
              jira: { type: "string" },
            },
          },
          stopTime: {
            type: "object",
            properties: {
              epochMillis: { type: "integer" },
              friendly: { type: "string" },
              iso8601: { type: "string" },
              jira: { type: "string" },
            },
          },
        },
      },
    },
    id: { type: "string" },
    name: { type: "string" },
    ongoingCycle: {
      type: "object",
      properties: {
        breachTime: {
          type: "object",
          properties: {
            epochMillis: { type: "integer" },
            friendly: { type: "string" },
            iso8601: { type: "string" },
            jira: { type: "string" },
          },
        },
        breached: { type: "boolean" },
        elapsedTime: {
          type: "object",
          properties: {
            friendly: { type: "string" },
            millis: { type: "integer" },
          },
        },
        goalDuration: {
          type: "object",
          properties: {
            friendly: { type: "string" },
            millis: { type: "integer" },
          },
        },
        paused: { type: "boolean" },
        remainingTime: {
          type: "object",
          properties: {
            friendly: { type: "string" },
            millis: { type: "integer" },
          },
        },
        startTime: {
          type: "object",
          properties: {
            epochMillis: { type: "integer" },
            friendly: { type: "string" },
            iso8601: { type: "string" },
            jira: { type: "string" },
          },
        },
        withinCalendarHours: { type: "boolean" },
      },
    },
    slaDisplayFormat: { type: "string" },
  },
};

export const sdCustomerRequestDtoSchema = {
  type: "object" as const,
  properties: {
    _expands: { type: "array", items: { type: "string" } },
    _links: {
      type: "object",
      properties: {
        agent: { type: "string", format: "uri" },
        jiraRest: { type: "string", format: "uri" },
        self: { type: "string", format: "uri" },
        web: { type: "string", format: "uri" },
      },
    },
    actions: {
      type: "object",
      properties: {
        addAttachment: {
          type: "object",
          properties: {
            allowed: { type: "boolean" },
          },
        },
        addComment: {
          type: "object",
          properties: {
            allowed: { type: "boolean" },
          },
        },
        addParticipant: {
          type: "object",
          properties: {
            allowed: { type: "boolean" },
          },
        },
        removeParticipant: {
          type: "object",
          properties: {
            allowed: { type: "boolean" },
          },
        },
      },
    },
    attachments: {
      type: "object",
      properties: {
        _expands: { type: "array", items: { type: "string" } },
        _links: {
          type: "object",
          properties: {
            base: { type: "string", format: "uri" },
            context: { type: "string" },
            next: { type: "string", format: "uri" },
            prev: { type: "string", format: "uri" },
            self: { type: "string", format: "uri" },
          },
        },
        isLastPage: { type: "boolean" },
        limit: { type: "integer" },
        size: { type: "integer" },
        start: { type: "integer" },
        values: { type: "array", items: sdAttachmentDtoSchema },
      },
    },
    comments: {
      type: "object",
      properties: {
        _expands: { type: "array", items: { type: "string" } },
        _links: {
          type: "object",
          properties: {
            base: { type: "string", format: "uri" },
            context: { type: "string" },
            next: { type: "string", format: "uri" },
            prev: { type: "string", format: "uri" },
            self: { type: "string", format: "uri" },
          },
        },
        isLastPage: { type: "boolean" },
        limit: { type: "integer" },
        size: { type: "integer" },
        start: { type: "integer" },
        values: { type: "array", items: sdCommentDtoSchema },
      },
    },
    createdDate: {
      type: "object",
      properties: {
        epochMillis: { type: "integer" },
        friendly: { type: "string" },
        iso8601: { type: "string" },
        jira: { type: "string" },
      },
    },
    currentStatus: {
      type: "object",
      properties: {
        status: { type: "string" },
        statusCategory: {
          type: "string",
          enum: ["UNDEFINED", "NEW", "INDETERMINATE", "DONE"],
        },
        statusDate: {
          type: "object",
          properties: {
            epochMillis: { type: "integer" },
            friendly: { type: "string" },
            iso8601: { type: "string" },
            jira: { type: "string" },
          },
        },
      },
    },
    issueId: { type: "string" },
    issueKey: { type: "string" },
    participants: {
      type: "object",
      properties: {
        _expands: { type: "array", items: { type: "string" } },
        _links: {
          type: "object",
          properties: {
            base: { type: "string", format: "uri" },
            context: { type: "string" },
            next: { type: "string", format: "uri" },
            prev: { type: "string", format: "uri" },
            self: { type: "string", format: "uri" },
          },
        },
        isLastPage: { type: "boolean" },
        limit: { type: "integer" },
        size: { type: "integer" },
        start: { type: "integer" },
        values: { type: "array", items: sdUserDtoSchema },
      },
    },
    reporter: {
      type: "object",
      properties: {
        _links: {
          type: "object",
          properties: {
            avatarUrls: {
              type: "object",
              additionalProperties: { type: "string" },
            },
            jiraRest: { type: "string", format: "uri" },
            self: { type: "string", format: "uri" },
          },
        },
        accountId: { type: "string" },
        active: { type: "boolean" },
        displayName: { type: "string" },
        emailAddress: { type: "string" },
        key: { type: "string" },
        name: { type: "string" },
        timeZone: { type: "string" },
      },
    },
    requestFieldValues: {
      type: "array",
      items: {
        type: "object",
        properties: {
          fieldId: { type: "string" },
          label: { type: "string" },
          renderedValue: { type: "object" },
          value: {},
        },
      },
    },
    requestType: {
      type: "object",
      properties: {
        _expands: { type: "array", items: { type: "string" } },
        _links: {
          type: "object",
          properties: {
            self: { type: "string", format: "uri" },
          },
        },
        canCreateRequest: { type: "boolean" },
        description: { type: "string" },
        fields: {
          type: "object",
          properties: {
            canAddRequestParticipants: { type: "boolean" },
            canRaiseOnBehalfOf: { type: "boolean" },
            requestTypeFields: {
              type: "array",
              items: sdRequestTypeFieldDtoSchema,
            },
          },
        },
        groupIds: { type: "array", items: { type: "string" } },
        helpText: { type: "string" },
        icon: {
          type: "object",
          properties: {
            _links: {
              type: "object",
              properties: {
                iconUrls: {
                  type: "object",
                  additionalProperties: { type: "string", format: "uri" },
                },
              },
            },
            id: { type: "string" },
          },
        },
        id: { type: "string" },
        issueTypeId: { type: "string" },
        name: { type: "string" },
        portalId: { type: "string" },
        practice: { type: "string" },
        restrictionStatus: { type: "string", enum: ["OPEN", "RESTRICTED"] },
        serviceDeskId: { type: "string" },
      },
    },
    requestTypeId: { type: "string" },
    serviceDesk: {
      type: "object",
      properties: {
        _links: {
          type: "object",
          properties: {
            self: { type: "string", format: "uri" },
          },
        },
        id: { type: "string" },
        projectId: { type: "string" },
        projectKey: { type: "string" },
        projectName: { type: "string" },
        projectTypeKey: { type: "string" },
      },
    },
    serviceDeskId: { type: "string" },
    sla: {
      type: "object",
      properties: {
        _expands: { type: "array", items: { type: "string" } },
        _links: {
          type: "object",
          properties: {
            base: { type: "string", format: "uri" },
            context: { type: "string" },
            next: { type: "string", format: "uri" },
            prev: { type: "string", format: "uri" },
            self: { type: "string", format: "uri" },
          },
        },
        isLastPage: { type: "boolean" },
        limit: { type: "integer" },
        size: { type: "integer" },
        start: { type: "integer" },
        values: { type: "array", items: sdSlaInformationDtoSchema },
      },
    },
    status: {
      type: "object",
      properties: {
        _expands: { type: "array", items: { type: "string" } },
        _links: {
          type: "object",
          properties: {
            base: { type: "string", format: "uri" },
            context: { type: "string" },
            next: { type: "string", format: "uri" },
            prev: { type: "string", format: "uri" },
            self: { type: "string", format: "uri" },
          },
        },
        isLastPage: { type: "boolean" },
        limit: { type: "integer" },
        size: { type: "integer" },
        start: { type: "integer" },
        values: {
          type: "array",
          items: {
            type: "object",
            properties: {
              status: { type: "string" },
              statusCategory: {
                type: "string",
                enum: ["UNDEFINED", "NEW", "INDETERMINATE", "DONE"],
              },
              statusDate: {
                type: "object",
                properties: {
                  epochMillis: { type: "integer" },
                  friendly: { type: "string" },
                  iso8601: { type: "string" },
                  jira: { type: "string" },
                },
              },
            },
          },
        },
      },
    },
    summary: { type: "string" },
  },
};

export const sdApprovalDtoSchema = {
  type: "object" as const,
  properties: {
    _links: {
      type: "object",
      properties: {
        self: { type: "string", format: "uri" },
      },
    },
    approvers: {
      type: "array",
      items: {
        type: "object",
        properties: {
          approver: {
            type: "object",
            properties: {
              _links: {
                type: "object",
                properties: {
                  avatarUrls: {
                    type: "object",
                    additionalProperties: { type: "string" },
                  },
                  jiraRest: { type: "string", format: "uri" },
                  self: { type: "string", format: "uri" },
                },
              },
              accountId: { type: "string" },
              active: { type: "boolean" },
              displayName: { type: "string" },
              emailAddress: { type: "string" },
              key: { type: "string" },
              name: { type: "string" },
              timeZone: { type: "string" },
            },
          },
          approverDecision: {
            type: "string",
            enum: ["approved", "declined", "pending"],
          },
        },
      },
    },
    canAnswerApproval: { type: "boolean" },
    completedDate: {
      type: "object",
      properties: {
        epochMillis: { type: "integer" },
        friendly: { type: "string" },
        iso8601: { type: "string" },
        jira: { type: "string" },
      },
    },
    createdDate: {
      type: "object",
      properties: {
        epochMillis: { type: "integer" },
        friendly: { type: "string" },
        iso8601: { type: "string" },
        jira: { type: "string" },
      },
    },
    finalDecision: {
      type: "string",
      enum: ["approved", "declined", "pending"],
    },
    id: { type: "string" },
    name: { type: "string" },
  },
};

export const sdRequestTypeDtoSchema = {
  type: "object" as const,
  properties: {
    _expands: { type: "array", items: { type: "string" } },
    _links: {
      type: "object",
      properties: {
        self: { type: "string", format: "uri" },
      },
    },
    canCreateRequest: { type: "boolean" },
    description: { type: "string" },
    fields: {
      type: "object",
      properties: {
        canAddRequestParticipants: { type: "boolean" },
        canRaiseOnBehalfOf: { type: "boolean" },
        requestTypeFields: {
          type: "array",
          items: sdRequestTypeFieldDtoSchema,
        },
      },
    },
    groupIds: { type: "array", items: { type: "string" } },
    helpText: { type: "string" },
    icon: {
      type: "object",
      properties: {
        _links: {
          type: "object",
          properties: {
            iconUrls: {
              type: "object",
              additionalProperties: { type: "string", format: "uri" },
            },
          },
        },
        id: { type: "string" },
      },
    },
    id: { type: "string" },
    issueTypeId: { type: "string" },
    name: { type: "string" },
    portalId: { type: "string" },
    practice: { type: "string" },
    restrictionStatus: { type: "string", enum: ["OPEN", "RESTRICTED"] },
    serviceDeskId: { type: "string" },
  },
};

export const sdServiceDeskDtoSchema = {
  type: "object" as const,
  properties: {
    _links: {
      type: "object",
      properties: {
        self: { type: "string", format: "uri" },
      },
    },
    id: { type: "string" },
    projectId: { type: "string" },
    projectKey: { type: "string" },
    projectName: { type: "string" },
    projectTypeKey: { type: "string" },
  },
};
