import type { TriggerPayload } from "@prismatic-io/spectral";

export const getDatasetExamplePayload = {
  data: {
    kind: "bigquery#dataset",
    etag: "sAf11CRbgfm4FrZ3ppsoWA==",
    id: "my-project:my_dataset",
    selfLink:
      "https://bigquery.googleapis.com/bigquery/v2/projects/my-project/datasets/my_dataset",
    datasetReference: {
      datasetId: "my_dataset",
      projectId: "my-project",
    },
    friendlyName: "My Dataset",
    access: [
      {
        role: "WRITER",
        specialGroup: "projectWriters",
      },
      {
        role: "OWNER",
        specialGroup: "projectOwners",
      },
      {
        role: "OWNER",
        userByEmail: "user@example.com",
      },
      {
        role: "READER",
        specialGroup: "projectReaders",
      },
    ],
    creationTime: "1689697288059",
    lastModifiedTime: "1689701740611",
    location: "US",
    type: "DEFAULT",
    maxTimeTravelHours: "168",
  },
};

export const createDatasetExamplePayload = getDatasetExamplePayload;
export const updateDatasetExamplePayload = getDatasetExamplePayload;

export const listDatasetsExamplePayload = {
  data: {
    kind: "bigquery#datasetList",
    etag: "+is6+MOneD1HzYu+ftAS8g==",
    datasets: [
      {
        kind: "bigquery#dataset",
        id: "my-project:my_dataset",
        datasetReference: {
          datasetId: "my_dataset",
          projectId: "my-project",
        },
        friendlyName: "My Dataset",
        location: "US",
        type: "DEFAULT",
      },
      {
        kind: "bigquery#dataset",
        id: "my-project:analytics_dataset",
        datasetReference: {
          datasetId: "analytics_dataset",
          projectId: "my-project",
        },
        location: "US",
        type: "DEFAULT",
      },
    ],
  },
};

export const deleteDatasetExamplePayload = {
  data: {},
};

export const getTableExamplePayload = {
  data: {
    kind: "bigquery#table",
    etag: "vmRA93b9OXWYg/tjI9yHtA==",
    id: "my-project:my_dataset.my_table",
    selfLink:
      "https://bigquery.googleapis.com/bigquery/v2/projects/my-project/datasets/my_dataset/tables/my_table",
    tableReference: {
      projectId: "my-project",
      datasetId: "my_dataset",
      tableId: "my_table",
    },
    schema: {
      fields: [
        {
          name: "id",
          type: "INTEGER",
          mode: "REQUIRED",
        },
        {
          name: "name",
          type: "STRING",
          mode: "NULLABLE",
        },
        {
          name: "created_at",
          type: "TIMESTAMP",
          mode: "NULLABLE",
        },
      ],
    },
    numBytes: "74",
    numLongTermBytes: "74",
    numRows: "2",
    creationTime: "1767900428786",
    lastModifiedTime: "1767906304976",
    type: "TABLE",
    location: "US",
    numTimeTravelPhysicalBytes: "0",
    numTotalLogicalBytes: "74",
    numActiveLogicalBytes: "0",
    numLongTermLogicalBytes: "74",
    numTotalPhysicalBytes: "1670",
    numActivePhysicalBytes: "0",
    numLongTermPhysicalBytes: "1670",
    numCurrentPhysicalBytes: "1670",
  },
};

export const createTableExamplePayload = getTableExamplePayload;
export const updateTableExamplePayload = getTableExamplePayload;
export const patchTableExamplePayload = getTableExamplePayload;

export const listTablesExamplePayload = {
  data: {
    kind: "bigquery#tableList",
    etag: "+uUM2yZ1qee1IEYr4GIm6g==",
    tables: [
      {
        kind: "bigquery#table",
        id: "my-project:my_dataset.my_table",
        tableReference: {
          projectId: "my-project",
          datasetId: "my_dataset",
          tableId: "my_table",
        },
        type: "TABLE",
        creationTime: "1767900428786",
      },
    ],
    totalItems: 1,
  },
};

export const deleteTableExamplePayload = {
  data: {},
};

export const getJobExamplePayload = {
  data: {
    kind: "bigquery#job",
    etag: "Mv9Qlq+2SqgJ6coZwQInrg==",
    id: "my-project:US.job_abc123def456",
    selfLink:
      "https://bigquery.googleapis.com/bigquery/v2/projects/my-project/jobs/job_abc123def456?location=US",
    user_email: "user@example.com",
    configuration: {
      query: {
        query: "SELECT 1 as test_col, 'hello' as greeting",
        destinationTable: {
          projectId: "my-project",
          datasetId: "_anonymous",
          tableId: "anon_result_table",
        },
        writeDisposition: "WRITE_TRUNCATE",
        priority: "INTERACTIVE",
        useLegacySql: false,
      },
      jobType: "QUERY",
    },
    jobReference: {
      projectId: "my-project",
      jobId: "job_abc123def456",
      location: "US",
    },
    statistics: {
      creationTime: "1796770722728",
      startTime: "1796770722791",
      endTime: "1796770722920",
      totalBytesProcessed: "0",
      query: {
        totalBytesProcessed: "0",
        totalBytesBilled: "0",
        billingTier: 0,
        totalSlotMs: "4",
        cacheHit: false,
        statementType: "SELECT",
      },
      totalSlotMs: "4",
      finalExecutionDurationMs: "6",
    },
    status: {
      state: "DONE",
    },
    principal_subject: "user:user@example.com",
    jobCreationReason: {
      code: "REQUESTED",
    },
  },
};

export const createJobExamplePayload = getJobExamplePayload;

export const queryJobExamplePayload = {
  data: {
    kind: "bigquery#queryResponse",
    schema: {
      fields: [
        {
          name: "test_col",
          type: "INTEGER",
          mode: "NULLABLE",
        },
        {
          name: "greeting",
          type: "STRING",
          mode: "NULLABLE",
        },
      ],
    },
    jobReference: {
      projectId: "my-project",
      jobId: "job_abc123def456",
      location: "US",
    },
    totalRows: "1",
    rows: [
      {
        f: [{ v: "1" }, { v: "hello" }],
      },
    ],
    totalBytesProcessed: "0",
    jobComplete: true,
    cacheHit: false,
    queryId: "job_abc123def456",
    jobCreationReason: {
      code: "REQUESTED",
    },
    totalBytesBilled: "0",
    totalSlotMs: "4",
    location: "US",
    creationTime: "1796770722728",
    startTime: "1796770722791",
    endTime: "1796770722920",
    pageRowCount: "1",
    statementType: "SELECT",
  },
};

export const getQueryJobResultExamplePayload = {
  data: {
    kind: "bigquery#getQueryResultsResponse",
    etag: "HBo6vlmLtxGhYhfpIZRl+A==",
    schema: {
      fields: [
        {
          name: "test_col",
          type: "INTEGER",
          mode: "NULLABLE",
        },
        {
          name: "greeting",
          type: "STRING",
          mode: "NULLABLE",
        },
      ],
    },
    jobReference: {
      projectId: "my-project",
      jobId: "job_abc123def456",
      location: "US",
    },
    totalRows: "1",
    rows: [
      {
        f: [{ v: "1" }, { v: "hello" }],
      },
    ],
    totalBytesProcessed: "0",
    jobComplete: true,
    cacheHit: false,
  },
};

export const listJobsExamplePayload = {
  data: {
    kind: "bigquery#jobList",
    etag: "tAZvk1k2f2GY8yHaQF7how==",
    jobs: [
      {
        kind: "bigquery#job",
        id: "my-project:US.job_abc123def456",
        jobReference: {
          projectId: "my-project",
          jobId: "job_abc123def456",
          location: "US",
        },
        state: "DONE",
        configuration: {
          query: {
            query: "SELECT * FROM my_dataset.my_table LIMIT 10",
            destinationTable: {
              projectId: "my-project",
              datasetId: "my_dataset",
              tableId: "anon_table",
            },
          },
          jobType: "QUERY",
        },
        status: {
          state: "DONE",
        },
        statistics: {
          creationTime: "1796770722728",
          startTime: "1796770722791",
          endTime: "1796770722920",
          totalBytesProcessed: "0",
        },
        user_email: "user@example.com",
      },
    ],
  },
};

export const cancelJobExamplePayload = {
  data: {
    kind: "bigquery#jobCancelResponse",
    job: {
      kind: "bigquery#job",
      id: "my-project:US.job_abc123def456",
      jobReference: {
        projectId: "my-project",
        jobId: "job_abc123def456",
        location: "US",
      },
      status: {
        state: "DONE",
        errorResult: {
          reason: "stopped",
          message: "Job execution was cancelled",
        },
      },
    },
  },
};

export const deleteJobExamplePayload = {
  data: {},
};

export const tableDataInsertAllExamplePayload = {
  data: {
    kind: "bigquery#tableDataInsertAllResponse",
  },
};

export const getModelExamplePayload = {
  data: {
    kind: "bigquery#model",
    modelReference: {
      projectId: "my-project",
      datasetId: "my_dataset",
      modelId: "my_model",
    },
    modelType: "LOGISTIC_REGRESSION",
    creationTime: "1609459200000",
    lastModifiedTime: "1640995200000",
    etag: "abc123def456",
    location: "US",
    friendlyName: "My ML Model",
    description: "Logistic regression model for user classification",
  },
};

export const updateModelExamplePayload = getModelExamplePayload;

export const listModelsExamplePayload = {
  data: {
    models: [
      {
        kind: "bigquery#model",
        etag: "abc123def456",
        modelReference: {
          projectId: "my-project",
          datasetId: "my_dataset",
          modelId: "my_model",
        },
        modelType: "LOGISTIC_REGRESSION",
        creationTime: "1609459200000",
        lastModifiedTime: "1640995200000",
        location: "US",
        friendlyName: "My ML Model",
        description: "Logistic regression model for user classification",
      },
    ],
  },
};

export const deleteModelExamplePayload = {
  data: {},
};

export const getRoutineExamplePayload = {
  data: {
    kind: "bigquery#routine",
    etag: "abc123def456",
    routineReference: {
      projectId: "my-project",
      datasetId: "my_dataset",
      routineId: "my_routine",
    },
    routineType: "SCALAR_FUNCTION",
    creationTime: "1609459200000",
    lastModifiedTime: "1640995200000",
    language: "SQL",
    arguments: [
      {
        name: "input_value",
        dataType: {
          typeKind: "INT64",
        },
      },
    ],
    returnType: {
      typeKind: "FLOAT64",
    },
    definitionBody: "input_value * 2.5",
    description: "Multiplies input by 2.5",
  },
};

export const createRoutineExamplePayload = getRoutineExamplePayload;
export const updateRoutineExamplePayload = getRoutineExamplePayload;

export const listRoutinesExamplePayload = {
  data: {
    routines: [
      {
        kind: "bigquery#routine",
        etag: "abc123def456",
        routineReference: {
          projectId: "my-project",
          datasetId: "my_dataset",
          routineId: "my_routine",
        },
        routineType: "SCALAR_FUNCTION",
        creationTime: "1609459200000",
        lastModifiedTime: "1640995200000",
        language: "SQL",
      },
    ],
  },
};

export const deleteRoutineExamplePayload = {
  data: {},
};

export const listProjectsExamplePayload = {
  data: {
    kind: "bigquery#projectList",
    etag: "d4oHCKeK8BBCYQ2TXQW1sQ==",
    projects: [
      {
        kind: "bigquery#project",
        id: "my-project",
        numericId: "123456789012",
        projectReference: {
          projectId: "my-project",
        },
        friendlyName: "My Project",
      },
      {
        kind: "bigquery#project",
        id: "analytics-project",
        numericId: "234567890123",
        projectReference: {
          projectId: "analytics-project",
        },
        friendlyName: "Analytics Project",
      },
    ],
    totalItems: 2,
  },
};

export const getServiceAccountExamplePayload = {
  data: {
    kind: "bigquery#getServiceAccountResponse",
    email: "bq-123456789012@bigquery-encryption.iam.gserviceaccount.com",
  },
};

export const getPolicyExamplePayload = {
  data: {
    version: 1,
    etag: "abc123def456",
    bindings: [
      {
        role: "roles/bigquery.dataViewer",
        members: ["user:alice@example.com", "group:analytics-team@example.com"],
      },
      {
        role: "roles/bigquery.dataEditor",
        members: ["user:bob@example.com"],
      },
    ],
  },
};

export const setPolicyExamplePayload = getPolicyExamplePayload;

export const rawRequestExamplePayload = {
  data: {
    kind: "bigquery#queryResponse",
    jobComplete: true,
    totalRows: "0",
  },
};

export const pubsubNotificationExamplePayload = {
  payload: {
    headers: {
      "content-type": "application/json",
    },
    queryParameters: {},
    rawBody: {
      data: '{"message":{"data":"eyJraW5kIjoiYmlncXVlcnkjam9iIiwiaWQiOiJteS1wcm9qZWN0OlVTLmpvYl9hYmMxMjMifQ==","messageId":"1234567890","publishTime":"2026-01-01T00:00:00Z"},"subscription":"projects/my-project/subscriptions/bigquery-events"}',
      contentType: "application/json",
    },
    body: {
      data: {
        message: {
          data: "eyJraW5kIjoiYmlncXVlcnkjam9iIiwiaWQiOiJteS1wcm9qZWN0OlVTLmpvYl9hYmMxMjMifQ==",
          messageId: "1234567890",
          publishTime: "2026-01-01T00:00:00Z",
        },
        subscription: "projects/my-project/subscriptions/bigquery-events",
      },
    },
    pathFragment: "",
    webhookUrls: {
      "Webhook Flow": "https://hooks.example.com/trigger/EXAMPLE",
    },
    webhookApiKeys: {
      "Webhook Flow": ["example-api-key"],
    },
    invokeUrl: "https://hooks.example.com/trigger/EXAMPLE",
    executionId: "SW5zdGFuY2VFeGVjdXRpb246MTIzNDU=",
    customer: {
      id: "Q3VzdG9tZXI6MTIzNDU=",
      externalId: "example-customer-external-id",
      name: "Example Customer",
    },
    instance: {
      id: "SW5zdGFuY2U6MTIzNDU=",
      name: "Example Instance",
    },
    user: {
      id: "VXNlcjoxMjM0NQ==",
      externalId: "example-user-external-id",
      name: "Example User",
      email: "user@example.com",
    },
  } as unknown as TriggerPayload,
};

export const pollChangesExamplePayload = {
  payload: {
    headers: {},
    queryParameters: {},
    rawBody: {
      data: "",
      contentType: "application/json",
    },
    body: {
      data: {
        created: [
          {
            kind: "bigquery#job",
            id: "my-project:US.job_abc123def456",
            jobReference: {
              projectId: "my-project",
              jobId: "job_abc123def456",
              location: "US",
            },
            status: {
              state: "DONE",
            },
            statistics: {
              creationTime: "1640995200000",
              startTime: "1640995205000",
              endTime: "1640995210000",
            },
            user_email: "user@example.com",
          },
        ],
      },
    },
    pathFragment: "",
    webhookUrls: {
      "Polling Flow": "https://hooks.example.com/trigger/EXAMPLE",
    },
    webhookApiKeys: {
      "Polling Flow": ["example-api-key"],
    },
    invokeUrl: "https://hooks.example.com/trigger/EXAMPLE",
    executionId: "SW5zdGFuY2VFeGVjdXRpb246MTIzNDU=",
    customer: {
      id: "Q3VzdG9tZXI6MTIzNDU=",
      externalId: "example-customer-external-id",
      name: "Example Customer",
    },
    instance: {
      id: "SW5zdGFuY2U6MTIzNDU=",
      name: "Example Instance",
    },
    user: {
      id: "VXNlcjoxMjM0NQ==",
      externalId: "example-user-external-id",
      name: "Example User",
      email: "user@example.com",
    },
  } as unknown as TriggerPayload,
  polledNoChanges: false,
};
