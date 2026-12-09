export const getAssetObjectExamplePayload = {
  data: {
    workspaceId: "f1668d0c-828c-470c-b7d1-8c4f48cd345a",
    globalId: "f1668d0c-828c-470c-b7d1-8c4f48cd345a:425",
    id: "425",
    label: "web-prod-01",
    objectKey: "ITAM-425",
    avatar: {
      workspaceId: "f1668d0c-828c-470c-b7d1-8c4f48cd345a",
      globalId: "f1668d0c-828c-470c-b7d1-8c4f48cd345a:avatar-425",
      url16: "https://your-domain.atlassian.net/.../avatar/16",
      url48: "https://your-domain.atlassian.net/.../avatar/48",
      url72: "https://your-domain.atlassian.net/.../avatar/72",
      url144: "https://your-domain.atlassian.net/.../avatar/144",
      url288: "https://your-domain.atlassian.net/.../avatar/288",
      objectId: "425",
    },
    objectType: {
      workspaceId: "f1668d0c-828c-470c-b7d1-8c4f48cd345a",
      globalId: "f1668d0c-828c-470c-b7d1-8c4f48cd345a:23",
      id: "23",
      name: "Computer",
      type: 0,
      icon: {
        id: "1",
        name: "Computer",
        url16: "https://.../icon/16",
        url48: "https://.../icon/48",
      },
      position: 0,
      created: "2026-04-01T00:00:00.000Z",
      updated: "2026-05-04T11:55:00.000Z",
      objectCount: 87,
      objectSchemaId: "1",
      inherited: false,
      abstractObjectType: false,
      parentObjectTypeInherited: false,
    },
    created: "2026-05-04T08:00:00.000Z",
    updated: "2026-05-04T11:55:00.000Z",
    hasAvatar: false,
    timestamp: 1746355200000,
    attributes: [
      {
        workspaceId: "f1668d0c-828c-470c-b7d1-8c4f48cd345a",
        globalId: "f1668d0c-828c-470c-b7d1-8c4f48cd345a:9000",
        id: "9000",
        objectTypeAttributeId: "135",
        objectAttributeValues: [
          {
            value: "web-prod-01",
            displayValue: "web-prod-01",
            searchValue: "web-prod-01",
            referencedType: false,
          },
        ],
        objectId: "425",
      },
    ],
    _links: {
      self: "https://your-domain.atlassian.net/jira/servicedesk/assets/object/ITAM-425",
    },
  },
};

export const createAssetObjectExamplePayload = getAssetObjectExamplePayload;

export const updateAssetObjectExamplePayload = getAssetObjectExamplePayload;

export const deleteAssetObjectExamplePayload = {
  data: {
    success: true,
    id: "425",
    message: "Asset object deleted successfully",
  },
};

export const searchAssetObjectsExamplePayload = {
  data: {
    startAt: 0,
    maxResults: 25,
    total: 1,
    values: [getAssetObjectExamplePayload.data],
    objectTypeAttributes: [
      {
        workspaceId: "f1668d0c-828c-470c-b7d1-8c4f48cd345a",
        globalId: "f1668d0c-828c-470c-b7d1-8c4f48cd345a:135",
        id: "135",
        name: "Name",
        type: 0,
        defaultType: { id: 0, name: "Text" },
        editable: true,
        system: false,
        sortable: true,
        summable: false,
        minimumCardinality: 1,
        maximumCardinality: 1,
        removable: true,
        hidden: false,
        includeChildObjectTypes: false,
        uniqueAttribute: true,
        regexValidation: "",
        label: true,
        indexed: true,
        position: 0,
      },
    ],
    last: true,
    isLast: true,
  },
};

export const listAssetSchemasExamplePayload = {
  data: {
    startAt: 0,
    maxResults: 50,
    total: 1,
    isLast: true,
    values: [
      {
        workspaceId: "f1668d0c-828c-470c-b7d1-8c4f48cd345a",
        globalId: "f1668d0c-828c-470c-b7d1-8c4f48cd345a:1",
        id: "1",
        name: "ITSM",
        objectSchemaKey: "ITSM",
        status: "Ok",
        description: "IT service management assets",
        created: "2026-04-01T00:00:00.000Z",
        updated: "2026-05-01T00:00:00.000Z",
        objectCount: 425,
        objectTypeCount: 18,
        canManage: true,
        idAsInt: 1,
      },
    ],
  },
};

export const getAssetSchemaExamplePayload = {
  data: listAssetSchemasExamplePayload.data.values[0],
};

export const listSchemaObjectTypesExamplePayload = {
  data: [
    {
      workspaceId: "f1668d0c-828c-470c-b7d1-8c4f48cd345a",
      globalId: "f1668d0c-828c-470c-b7d1-8c4f48cd345a:23",
      id: "23",
      name: "Computer",
      type: 0,
      icon: {
        id: "1",
        name: "Computer",
        url16: "https://.../icon/16",
        url48: "https://.../icon/48",
      },
      position: 0,
      created: "2026-04-01T00:00:00.000Z",
      updated: "2026-04-01T00:00:00.000Z",
      objectCount: 87,
      objectSchemaId: "1",
      inherited: false,
      abstractObjectType: false,
      parentObjectTypeInherited: false,
    },
    {
      workspaceId: "f1668d0c-828c-470c-b7d1-8c4f48cd345a",
      globalId: "f1668d0c-828c-470c-b7d1-8c4f48cd345a:24",
      id: "24",
      name: "Server",
      type: 0,
      icon: {
        id: "2",
        name: "Server",
        url16: "https://.../icon/16",
        url48: "https://.../icon/48",
      },
      position: 1,
      created: "2026-04-01T00:00:00.000Z",
      updated: "2026-04-01T00:00:00.000Z",
      objectCount: 42,
      objectSchemaId: "1",
      inherited: false,
      abstractObjectType: false,
      parentObjectTypeInherited: false,
    },
  ],
};

export const selectAssetSchemaExamplePayload = {
  result: [
    { key: "1", label: "ITSM" },
    { key: "2", label: "People & Roles" },
  ],
};

export const selectAssetObjectTypeExamplePayload = {
  result: [
    { key: "23", label: "Computer" },
    { key: "24", label: "Server" },
  ],
};
