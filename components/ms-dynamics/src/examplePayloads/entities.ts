import type { TriggerPayload } from "@prismatic-io/spectral";
import { API_BASE } from "../constants";

const accountEntityContext = `${API_BASE}/$metadata#accounts/$entity`;

const exampleAccountRow = {
  "@odata.etag": 'W/"123456789"',
  accountid: "f1a2b3c4-d5e6-4789-a012-3456789abcde",
  name: "Contoso Ltd.",
  accountnumber: "ACC-0001",
  telephone1: "+1-555-010-2025",
  emailaddress1: "info@contoso.example.com",
  websiteurl: "https://contoso.example.com",
  revenue: 5_250_000,
  numberofemployees: 120,
  industrycode: 7,
  statecode: 0,
  statuscode: 1,
  createdon: "2026-04-01T14:22:11Z",
  modifiedon: "2026-04-01T14:22:11Z",
  _createdby_value: "9b2f3c4d-1e2f-4a5b-8c9d-0e1f2a3b4c5d",
  _modifiedby_value: "9b2f3c4d-1e2f-4a5b-8c9d-0e1f2a3b4c5d",
  _ownerid_value: "9b2f3c4d-1e2f-4a5b-8c9d-0e1f2a3b4c5d",
  _owningbusinessunit_value: "0a1b2c3d-4e5f-6789-abcd-ef0123456789",
};

const exampleAccount = {
  "@odata.context": accountEntityContext,
  ...exampleAccountRow,
};

const exampleAccountRecord = {
  ...exampleAccount,
  oDataContext: accountEntityContext,
};

export const listEntitiesExamplePayload = {
  data: {
    entities: [
      { name: "accounts", kind: "EntitySet", url: "accounts" },
      { name: "contacts", kind: "EntitySet", url: "contacts" },
      { name: "leads", kind: "EntitySet", url: "leads" },
      { name: "opportunities", kind: "EntitySet", url: "opportunities" },
    ],
    totalCount: 4,
    nextLink: `${API_BASE}/?$skiptoken=cookie%3D%253ccookie%2520pagenumber%253d%25222%2522`,
    hasMore: true,
  },
};

export const queryEntitiesExamplePayload = {
  data: {
    "@odata.context": `${API_BASE}/$metadata#accounts`,
    oDataContext: `${API_BASE}/$metadata#accounts`,
    value: [
      exampleAccountRow,
      {
        ...exampleAccountRow,
        accountid: "a2b3c4d5-e6f7-4890-b123-4567890bcdef",
        name: "Fabrikam, Inc.",
        accountnumber: "ACC-0002",
        emailaddress1: "info@fabrikam.example.com",
        websiteurl: "https://fabrikam.example.com",
        revenue: 12_750_000,
        numberofemployees: 340,
        createdon: "2026-04-03T09:14:55Z",
        modifiedon: "2026-04-22T11:08:42Z",
      },
    ],
    "@odata.nextLink": `${API_BASE}/accounts?$skiptoken=%3Ccookie%20pagenumber%3D%222%22%2F%3E`,
    oDataNextLink: `${API_BASE}/accounts?$skiptoken=%3Ccookie%20pagenumber%3D%222%22%2F%3E`,
  },
};

export const getEntityExamplePayload = {
  data: exampleAccountRecord,
};

export const createEntityExamplePayload = {
  data: {
    ...exampleAccountRecord,
    createdon: "2026-05-08T10:00:00Z",
    modifiedon: "2026-05-08T10:00:00Z",
  },
};

export const updateEntityExamplePayload = {
  data: {
    ...exampleAccountRecord,
    name: "Contoso Ltd. (Updated)",
    telephone1: "+1-555-010-9999",
    modifiedon: "2026-05-08T11:30:00Z",
  },
};

export const deleteEntityExamplePayload = {
  data: {
    success: true,
    id: exampleAccountRow.accountid,
    message: "Entity deleted successfully",
  },
};

export const upsertEntityExamplePayload = {
  data: {
    ...exampleAccountRecord,
    createdon: "2026-05-08T10:00:00Z",
    modifiedon: "2026-05-08T10:00:00Z",
  },
};

export const batchEntityActionsExamplePayload = {
  data: [
    {
      ...exampleAccount,
      accountid: "11111111-2222-4333-8444-555555555555",
      name: "Batch Created Account",
      createdon: "2026-05-08T12:00:00Z",
      modifiedon: "2026-05-08T12:00:00Z",
    },
    {
      ...exampleAccount,
      accountid: "22222222-3333-4444-8555-666666666666",
      name: "Batch Updated Account",
      modifiedon: "2026-05-08T12:00:01Z",
    },
    true,
  ],
};

export const listEntitiesActionExamplePayload = {
  data: {
    entities: [
      {
        entityId: "3a4b5c6d-7e8f-4901-b234-56789abcdef0",
        logicalName: "account",
        schemaName: "Account",
        displayName: "Account",
        pluralDisplayName: "Accounts",
        isCustomEntity: false,
        isChildEntity: false,
      },
      {
        entityId: "4b5c6d7e-8f90-4123-b345-6789abcdef01",
        logicalName: "contact",
        schemaName: "Contact",
        displayName: "Contact",
        pluralDisplayName: "Contacts",
        isCustomEntity: false,
        isChildEntity: false,
      },
      {
        entityId: "5c6d7e8f-9012-4345-b456-789abcdef012",
        logicalName: "new_invoice",
        schemaName: "new_Invoice",
        displayName: "Invoice",
        pluralDisplayName: "Invoices",
        isCustomEntity: true,
        isChildEntity: false,
      },
    ],
    totalCount: 3,
    customEntitiesCount: 1,
    systemEntitiesCount: 2,
  },
};

export const getEntitiesMetaDataExamplePayload = {
  data: [
    {
      object: { key: "3a4b5c6d-7e8f-4901-b234-56789abcdef0", label: "Account" },
      defaultSelected: true,
      fields: [
        { key: "accountid", label: "Account" },
        { key: "name", label: "Account Name" },
        { key: "telephone1", label: "Main Phone" },
        { key: "emailaddress1", label: "Email" },
      ],
    },
    {
      object: { key: "4b5c6d7e-8f90-4123-b345-6789abcdef01", label: "Contact" },
      defaultSelected: false,
      fields: [
        { key: "contactid", label: "Contact" },
        { key: "fullname", label: "Full Name" },
        { key: "emailaddress1", label: "Email" },
      ],
    },
  ],
};

export const getEntityMetaDataExamplePayload = {
  data: {
    result: {
      "@odata.context": `${API_BASE}/$metadata#EntityDefinitions/$entity`,
      oDataContext: `${API_BASE}/$metadata#EntityDefinitions/$entity`,
      MetadataId: "3a4b5c6d-7e8f-4901-b234-56789abcdef0",
      LogicalName: "account",
      SchemaName: "Account",
      EntitySetName: "accounts",
      PrimaryIdAttribute: "accountid",
      PrimaryNameAttribute: "name",
      OwnershipType: "UserOwned",
      IsCustomEntity: false,
      IsChildEntity: false,
      IsActivity: false,
      IsBusinessProcessEnabled: true,
      IsValidForAdvancedFind: true,
      IsValidForQueue: {
        Value: false,
        CanBeChanged: true,
        ManagedPropertyLogicalName: "canmodifyqueuesettings",
      },
      DisplayName: {
        UserLocalizedLabel: { Label: "Account", LanguageCode: 1033 },
        LocalizedLabels: [{ Label: "Account", LanguageCode: 1033 }],
      },
      DisplayCollectionName: {
        UserLocalizedLabel: { Label: "Accounts", LanguageCode: 1033 },
        LocalizedLabels: [{ Label: "Accounts", LanguageCode: 1033 }],
      },
      Description: {
        UserLocalizedLabel: {
          Label: "Business that represents a customer or potential customer.",
          LanguageCode: 1033,
        },
        LocalizedLabels: [],
      },
    },
  },
};

export const selectEntityExamplePayload = {
  result: [
    { label: "Account", key: "70816501-edb9-4740-a16c-6a5efbc05d84" },
    { label: "Contact", key: "c4e9a276-67a4-4c2a-9f4e-3e4f6b8d1c2a" },
  ],
};

export const selectEntityTypeExamplePayload = {
  result: [
    { label: "Account (Account)", key: "account" },
    { label: "Contact (Contact)", key: "contact" },
  ],
};

export const getEntitiesMetaDataDataSourceExamplePayload = {
  result: [
    {
      object: { key: "70816501-edb9-4740-a16c-6a5efbc05d84", label: "Account" },
      defaultSelected: true,
      fields: [
        { key: "accountid", label: "Account" },
        { key: "name", label: "Account Name" },
        { key: "emailaddress1", label: "Email" },
      ],
    },
  ],
};

const dynamicsBodyData = {
  SchemaName: "AccountCreate",
  OperationType: 0,
  MessageName: "Create",
  PrimaryEntityName: "account",
  PrimaryEntityId: exampleAccount.accountid,
  RequestId: "f0e9d8c7-b6a5-4321-9876-543210fedcba",
  UserId: "9b2f3c4d-1e2f-4a5b-8c9d-0e1f2a3b4c5d",
  InitiatingUserId: "9b2f3c4d-1e2f-4a5b-8c9d-0e1f2a3b4c5d",
  CorrelationId: "12345678-1234-4abc-9def-1234567890ab",
  InputParameters: [
    {
      key: "Target",
      value: {
        __type: "Entity:http://schemas.microsoft.com/xrm/2011/Contracts",
        LogicalName: "account",
        Id: exampleAccount.accountid,
        Attributes: [
          { key: "name", value: exampleAccount.name },
          { key: "telephone1", value: exampleAccount.telephone1 },
          { key: "emailaddress1", value: exampleAccount.emailaddress1 },
        ],
      },
    },
  ],
  OutputParameters: [],
};

const dynamicsInputParameters = dynamicsBodyData.InputParameters;

export const pollChangesTriggerExamplePayload = {
  payload: {
    headers: {},
    queryParameters: {},
    rawBody: { data: null },
    body: {
      data: {
        created: [
          {
            "@odata.etag": 'W/"345678901"',
            accountid: "b3c4d5e6-f7a8-4901-c234-5678901cdef0",
            name: "Adventure Works Cycles",
            accountnumber: "ACC-0003",
            telephone1: "+1-555-010-3030",
            emailaddress1: "info@adventureworks.example.com",
            createdon: "2026-05-22T14:30:00Z",
            modifiedon: "2026-05-22T14:30:00Z",
            _createdby_value: "9b2f3c4d-1e2f-4a5b-8c9d-0e1f2a3b4c5d",
            _modifiedby_value: "9b2f3c4d-1e2f-4a5b-8c9d-0e1f2a3b4c5d",
            _ownerid_value: "9b2f3c4d-1e2f-4a5b-8c9d-0e1f2a3b4c5d",
          },
        ],
        updated: [
          {
            ...exampleAccount,
            name: "Contoso Ltd. (Updated)",
            telephone1: "+1-555-010-9999",
            modifiedon: "2026-05-22T14:35:00Z",
          },
        ],
      },
    },
    pathFragment: "",
    webhookUrls: {},
    webhookApiKeys: {},
    invokeUrl: "",
    executionId: "RXhhbXBsZUV4ZWN1dGlvblJlc3VsdElk",
    customer: { id: "testCustomerId", name: "Test Customer", externalId: "testExternalId" },
    instance: { id: "testInstanceId", name: "Test Instance" },
    user: {
      id: "testUserId",
      email: "user@example.com",
      name: "Test User",
      externalId: "testUserExternalId",
    },
    integration: {
      id: "testIntegrationId",
      name: "Test Integration",
      versionSequenceId: "1",
      externalVersion: "",
    },
    flow: { id: "testFlowId", name: "Test Flow", stableId: "testFlowStableId" },
    startedAt: "2024-01-15T00:00:00.000Z",
    globalDebug: false,
  } as unknown as TriggerPayload,
  polledNoChanges: false,
};

export const dynamicsWebhookTriggerExamplePayload = {
  payload: {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "x-request-id": "f0e9d8c7-b6a5-4321-9876-543210fedcba",
      "x-ms-dynamics-organization": "my-org",
      "x-ms-dynamics-entity-name": "account",
      "x-ms-dynamics-request-name": "Create",
      "x-ms-correlation-request-id": "12345678-1234-4abc-9def-1234567890ab",
    },
    queryParameters: {},
    rawBody: {
      data: JSON.stringify(dynamicsBodyData),
      contentType: "application/json; charset=utf-8",
    },
    body: {
      data: JSON.stringify(dynamicsBodyData),
      contentType: "application/json; charset=utf-8",
    },
    pathFragment: "",
    webhookUrls: {
      "URL Validation / Heartbeat": "https://hooks.example.com/trigger/abc123==",
      Event: "https://hooks.example.com/trigger/abc123==",
    },
    webhookApiKeys: {
      "URL Validation / Heartbeat": [],
      Event: [],
    },
    invokeUrl: "https://hooks.example.com/trigger/abc123==",
    executionId: "RXhlY3V0aW9uOmFiYzEyMy00NTY3LTg5YWItY2RlZjAxMjM0NTY3",
    customer: {
      id: "Q3VzdG9tZXI6MTIzNDU2NzgtMTIzNC00NTY3LTg5YWItY2RlZjAxMjM0NTY3",
      name: "Example Customer",
      externalId: "ext-cust-001",
    },
    instance: {
      id: "SW5zdGFuY2U6MTIzNDU2NzgtMTIzNC00NTY3LTg5YWItY2RlZjAxMjM0NTY3",
      name: "Microsoft Dynamics 365 - Production",
    },
    user: {
      id: "VXNlcjoxMjM0NTY3OC0xMjM0LTQ1NjctODlhYi1jZGVmMDEyMzQ1Njc=",
      email: "user@example.com",
      name: "Example User",
      externalId: "ext-user-001",
    },
    integration: {
      id: "SW50ZWdyYXRpb246MTIzNDU2NzgtMTIzNC00NTY3LTg5YWItY2RlZjAxMjM0NTY3",
      name: "Microsoft Dynamics 365 - Webhook Integration",
      versionSequenceId: "VmVyc2lvbjoxMjM0NTY3OC0xMjM0LTQ1Njc=",
      externalVersion: "1.0.0",
    },
    flow: {
      id: "Rmxvdzo4NzY1NDMyMS0xMjM0LTQ1NjctODlhYi1jZGVmMDEyMzQ1Njc=",
      name: "Account Created Webhook",
      stableId: "8f3c2a1b-4d5e-4f6a-9b7c-0d1e2f3a4b5c",
    },
    startedAt: "2026-05-08T10:00:00Z",
    globalDebug: false,
    bodyData: dynamicsBodyData,
    requestId: "f0e9d8c7-b6a5-4321-9876-543210fedcba",
    organization: "my-org",
    entityName: "account",
    inputParameters: dynamicsInputParameters,
    initiatingUserId: "9b2f3c4d-1e2f-4a5b-8c9d-0e1f2a3b4c5d",
    messageName: "Create",
  } as unknown as TriggerPayload,
  response: { statusCode: 200, contentType: "text/plain" },
  branch: "Event",
};
