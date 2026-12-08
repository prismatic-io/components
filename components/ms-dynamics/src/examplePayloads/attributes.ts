import { API_BASE } from "../constants";

const exampleAttribute = {
  "@odata.type": "#Microsoft.Dynamics.CRM.StringAttributeMetadata",
  MetadataId: "6d7e8f90-1234-4567-b890-123456789abc",
  LogicalName: "name",
  SchemaName: "Name",
  AttributeType: "String",
  AttributeTypeName: { Value: "StringType" },
  IsCustomAttribute: false,
  IsPrimaryId: false,
  IsPrimaryName: true,
  IsValidForRead: true,
  IsValidForCreate: true,
  IsValidForUpdate: true,
  RequiredLevel: { Value: "ApplicationRequired", CanBeChanged: true },
  DisplayName: {
    UserLocalizedLabel: { Label: "Account Name", LanguageCode: 1033 },
    LocalizedLabels: [{ Label: "Account Name", LanguageCode: 1033 }],
  },
  Description: {
    UserLocalizedLabel: { Label: "Type the company or business name.", LanguageCode: 1033 },
    LocalizedLabels: [],
  },
  MaxLength: 160,
};

export const queryAttributesExamplePayload = {
  data: {
    value: [
      exampleAttribute,
      {
        ...exampleAttribute,
        MetadataId: "7e8f9012-3456-4789-bcde-23456789abcd",
        LogicalName: "telephone1",
        SchemaName: "Telephone1",
        IsPrimaryName: false,
        DisplayName: {
          UserLocalizedLabel: { Label: "Main Phone", LanguageCode: 1033 },
          LocalizedLabels: [],
        },
        Description: {
          UserLocalizedLabel: { Label: "Type the main phone number.", LanguageCode: 1033 },
          LocalizedLabels: [],
        },
        MaxLength: 50,
      },
    ],
  },
};

export const getAttributeExamplePayload = {
  data: {
    "@odata.context": `${API_BASE}/$metadata#EntityDefinitions(3a4b5c6d-7e8f-4901-b234-56789abcdef0)/Attributes/$entity`,
    oDataContext: `${API_BASE}/$metadata#EntityDefinitions(3a4b5c6d-7e8f-4901-b234-56789abcdef0)/Attributes/$entity`,
    ...exampleAttribute,
  },
};

export const createAttributeExamplePayload = {
  data: "8f901234-5678-49ab-bcde-3456789abcde",
};

export const updateAttributeExamplePayload = {
  data: {
    success: true,
    id: exampleAttribute.MetadataId,
    message: "Attribute updated successfully",
  },
};

export const listAttributesActionExamplePayload = {
  data: {
    entityId: "3a4b5c6d-7e8f-4901-b234-56789abcdef0",
    attributes: [
      {
        logicalName: "accountid",
        displayName: "Account",
        attributeType: "Uniqueidentifier",
        description: "Unique identifier of the account.",
        isCustomAttribute: false,
        isPrimaryId: true,
        isPrimaryName: false,
        requiredLevel: "SystemRequired",
        isValidForRead: true,
        isValidForCreate: true,
        isValidForUpdate: false,
      },
      {
        logicalName: "name",
        displayName: "Account Name",
        attributeType: "String",
        description: "Type the company or business name.",
        isCustomAttribute: false,
        isPrimaryId: false,
        isPrimaryName: true,
        requiredLevel: "ApplicationRequired",
        isValidForRead: true,
        isValidForCreate: true,
        isValidForUpdate: true,
      },
      {
        logicalName: "telephone1",
        displayName: "Main Phone",
        attributeType: "String",
        description: "Type the main phone number.",
        isCustomAttribute: false,
        isPrimaryId: false,
        isPrimaryName: false,
        requiredLevel: "None",
        isValidForRead: true,
        isValidForCreate: true,
        isValidForUpdate: true,
      },
    ],
    totalCount: 3,
    customAttributesCount: 0,
    systemAttributesCount: 3,
    attributesByType: {
      Uniqueidentifier: 1,
      String: 2,
    },
    primaryIdAttribute: "accountid",
    primaryNameAttribute: "name",
  },
};

export const selectAttributeExamplePayload = {
  result: [
    { label: "Account Name", key: "a1b2c3d4-e5f6-7890-abcd-ef1234567890" },
    { label: "Email Address 1", key: "b2c3d4e5-f6a7-8901-bcde-f12345678901" },
  ],
};
