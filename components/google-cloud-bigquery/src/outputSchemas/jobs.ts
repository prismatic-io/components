const jobReferenceSchema = {
  type: "object" as const,
  properties: {
    projectId: { type: "string" },
    jobId: { type: "string" },
    location: { type: "string" },
  },
};

const jobStatusSchema = {
  type: "object" as const,
  properties: {
    errorResult: {
      type: "object" as const,
      properties: {
        reason: { type: "string" },
        location: { type: "string" },
        debugInfo: { type: "string" },
        message: { type: "string" },
      },
    },
    errors: {
      type: "array",
      items: {
        type: "object" as const,
        properties: {
          reason: { type: "string" },
          location: { type: "string" },
          debugInfo: { type: "string" },
          message: { type: "string" },
        },
      },
    },
    state: { type: "string" },
  },
};

const tableSchemaSchema = {
  type: "object" as const,
  properties: {
    fields: {
      type: "array",
      items: {
        type: "object" as const,
        properties: {
          name: { type: "string" },
          type: { type: "string" },
          mode: { type: "string" },
          description: { type: "string" },
          fields: { type: "array" },
        },
      },
    },
  },
};

export const jobOutputSchema = {
  type: "object" as const,
  properties: {
    kind: { type: "string" },
    etag: { type: "string" },
    id: { type: "string" },
    selfLink: { type: "string" },
    jobReference: jobReferenceSchema,
    configuration: { type: "object" },
    status: jobStatusSchema,
    statistics: { type: "object" },
    user_email: { type: "string" },
    principal_subject: { type: "string" },
    jobCreationReason: {
      type: "object" as const,
      properties: {
        code: { type: "string" },
      },
    },
  },
  required: ["kind", "etag", "id", "jobReference"],
};

export const cancelJobOutputSchema = {
  type: "object" as const,
  properties: {
    kind: { type: "string" },
    job: jobOutputSchema,
  },
  required: ["kind"],
};

export const listJobsOutputSchema = {
  type: "object" as const,
  properties: {
    kind: { type: "string" },
    etag: { type: "string" },
    nextPageToken: { type: "string" },
    jobs: {
      type: "array",
      items: {
        type: "object" as const,
        properties: {
          kind: { type: "string" },
          id: { type: "string" },
          jobReference: jobReferenceSchema,
          state: { type: "string" },
          configuration: { type: "object" },
          status: jobStatusSchema,
          statistics: { type: "object" },
          user_email: { type: "string" },
          principal_subject: { type: "string" },
          errorResult: {
            type: "object" as const,
            properties: {
              reason: { type: "string" },
              location: { type: "string" },
              debugInfo: { type: "string" },
              message: { type: "string" },
            },
          },
        },
      },
    },
  },
};

export const deleteJobOutputSchema = {
  type: "object" as const,
};

export const queryJobOutputSchema = {
  type: "object" as const,
  properties: {
    kind: { type: "string" },
    schema: tableSchemaSchema,
    jobReference: jobReferenceSchema,
    totalRows: { type: "string" },
    pageToken: { type: "string" },
    rows: {
      type: "array",
      items: {
        type: "object" as const,
        properties: {
          f: {
            type: "array",
            items: {
              type: "object" as const,
              properties: {
                v: {},
              },
            },
          },
        },
      },
    },
    totalBytesProcessed: { type: "string" },
    jobComplete: { type: "boolean" },
    cacheHit: { type: "boolean" },
    errors: {
      type: "array",
      items: {
        type: "object" as const,
        properties: {
          reason: { type: "string" },
          location: { type: "string" },
          debugInfo: { type: "string" },
          message: { type: "string" },
        },
      },
    },
    numDmlAffectedRows: { type: "string" },
    sessionInfo: {
      type: "object" as const,
      properties: {
        sessionId: { type: "string" },
      },
    },
    dmlStats: {
      type: "object" as const,
      properties: {
        insertedRowCount: { type: "string" },
        updatedRowCount: { type: "string" },
        deletedRowCount: { type: "string" },
      },
    },
    queryId: { type: "string" },
    jobCreationReason: {
      type: "object" as const,
      properties: {
        code: { type: "string" },
      },
    },
    totalBytesBilled: { type: "string" },
    totalSlotMs: { type: "string" },
    location: { type: "string" },
    creationTime: { type: "string" },
    startTime: { type: "string" },
    endTime: { type: "string" },
    pageRowCount: { type: "string" },
    statementType: { type: "string" },
  },
  required: ["kind", "jobReference", "jobComplete"],
};

export const getQueryJobResultOutputSchema = {
  type: "object" as const,
  properties: {
    kind: { type: "string" },
    etag: { type: "string" },
    schema: tableSchemaSchema,
    jobReference: jobReferenceSchema,
    totalRows: { type: "string" },
    pageToken: { type: "string" },
    rows: {
      type: "array",
      items: {
        type: "object" as const,
        properties: {
          f: {
            type: "array",
            items: {
              type: "object" as const,
              properties: {
                v: {},
              },
            },
          },
        },
      },
    },
    totalBytesProcessed: { type: "string" },
    jobComplete: { type: "boolean" },
    cacheHit: { type: "boolean" },
    errors: {
      type: "array",
      items: {
        type: "object" as const,
        properties: {
          reason: { type: "string" },
          location: { type: "string" },
          debugInfo: { type: "string" },
          message: { type: "string" },
        },
      },
    },
    numDmlAffectedRows: { type: "string" },
  },
  required: ["kind", "etag", "jobReference", "jobComplete"],
};
