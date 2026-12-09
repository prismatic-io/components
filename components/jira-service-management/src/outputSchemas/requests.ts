import {
  sdApprovalDtoSchema,
  sdAttachmentDtoSchema,
  sdCommentDtoSchema,
  sdCustomerRequestDtoSchema,
  sdSlaInformationDtoSchema,
} from "./shared/serviceDeskModels";

export const listRequestsOutputSchema = {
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
    values: { type: "array", items: sdCustomerRequestDtoSchema },
  },
};

export const createRequestOutputSchema = sdCustomerRequestDtoSchema;

export const getRequestOutputSchema = sdCustomerRequestDtoSchema;

export const addAttachmentOutputSchema = {
  type: "object" as const,
  properties: {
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
    comment: {
      type: "object",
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
    },
  },
};

export const addCommentOutputSchema = sdCommentDtoSchema;

export const approveRequestOutputSchema = sdApprovalDtoSchema;

export const listApprovalsOutputSchema = {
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
    values: { type: "array", items: sdApprovalDtoSchema },
  },
};

export const listCommentsOutputSchema = {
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
    values: { type: "array", items: sdCommentDtoSchema },
  },
};

export const listSlaOutputSchema = {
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
    values: { type: "array", items: sdSlaInformationDtoSchema },
  },
};

export const listTransitionsOutputSchema = {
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
    values: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: { type: "string" },
          name: { type: "string" },
        },
      },
    },
  },
};
