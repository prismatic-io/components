export const ORG_BASE_URL = "https://my-org.crm.dynamics.com";
export const DATAVERSE_API_VERSION = "9.2";
export const API_BASE = `${ORG_BASE_URL}/api/data/v${DATAVERSE_API_VERSION}`;
export const URL_CHECK_TIMEOUT_MS = 10000;
export const EXAMPLE_BATCH_RECORD_ID = "11111111-2222-4333-8444-555555555555";
export const BATCH_SIZE = 50;
export const ODATA_ETAG_ANNOTATION = "@odata.etag";
export const LOOK_BACK_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
export const FETCH_XML_PAGING_COOKIE_ANNOTATION = "Microsoft.Dynamics.CRM.fetchxmlpagingcookie";
export const FETCH_XML_MORE_RECORDS_ANNOTATION = "Microsoft.Dynamics.CRM.morerecords";

export const attributeBodyExample = {
  AttributeType: "Money",
  AttributeTypeName: {
    Value: "MoneyType",
  },
  Description: {
    "@odata.type": "Microsoft.Dynamics.CRM.Label",
    LocalizedLabels: [
      {
        "@odata.type": "Microsoft.Dynamics.CRM.LocalizedLabel",
        Label: "Enter the balance amount",
        LanguageCode: 1033,
      },
    ],
  },
  DisplayName: {
    "@odata.type": "Microsoft.Dynamics.CRM.Label",
    LocalizedLabels: [
      {
        "@odata.type": "Microsoft.Dynamics.CRM.LocalizedLabel",
        Label: "Balance",
        LanguageCode: 1033,
      },
    ],
  },
  RequiredLevel: {
    Value: "None",
    CanBeChanged: true,
    ManagedPropertyLogicalName: "canmodifyrequirementlevelsettings",
  },
  SchemaName: "new_Balance",
  "@odata.type": "Microsoft.Dynamics.CRM.MoneyAttributeMetadata",
  PrecisionSource: 2,
};

export const batchActionsExample = [
  {
    collection: "msevtmgt_events",
    action: "update",
    key: "00000000-0000-0000-0000-000000000002",
    returnRepresentation: true,
    data: {
      msevtmgt_name: "Test Event 2",
      msevtmgt_eventtype: "100000002",
    },
  },
];

export const batchActionsDefault = [
  {
    collection: "msevtmgt_events",
    action: "create",
    returnRepresentation: true,
    data: {
      msevtmgt_name: "Test Event 1",
      msevtmgt_eventtype: "100000002",
    },
  },
  {
    collection: "msevtmgt_events",
    action: "update",
    key: "00000000-0000-0000-0000-000000000002",
    returnRepresentation: true,
    data: {
      msevtmgt_name: "Test Event 2",
      msevtmgt_eventtype: "100000002",
    },
  },
  {
    collection: "msevtmgt_events",
    action: "delete",
    key: "00000000-0000-0000-0000-000000000002",
  },
];
