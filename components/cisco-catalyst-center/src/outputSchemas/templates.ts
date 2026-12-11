export const templateTagSchema = {
  type: "object" as const,
  properties: {
    id: {
      type: "string",
    },
    name: {
      type: "string",
    },
  },
  required: ["name"],
};

export const templateDeviceTypeSchema = {
  type: "object" as const,
  properties: {
    productFamily: {
      type: "string",
    },
    productSeries: {
      type: "string",
    },
    productType: {
      type: "string",
    },
  },
  required: ["productFamily"],
};

export const templateParameterRangeSchema = {
  type: "object" as const,
  properties: {
    id: {
      type: "string",
    },
    maxValue: {
      type: "integer",
    },
    minValue: {
      type: "integer",
    },
  },
  required: ["maxValue", "minValue"],
};

export const templateParameterSelectionSchema = {
  type: "object" as const,
  properties: {
    defaultSelectedValues: {
      type: "array",
      items: {
        type: "string",
      },
    },
    id: {
      type: "string",
    },
    selectionType: {
      type: "string",
      enum: ["SINGLE_SELECT", "MULTI_SELECT"],
    },
    selectionValues: {
      type: "object",
    },
  },
  required: ["selectionType", "selectionValues"],
};

export const templateParameterSchema = {
  type: "object" as const,
  properties: {
    binding: {
      type: "string",
    },
    customOrder: {
      type: "integer",
    },
    dataType: {
      type: "string",
      enum: ["STRING", "INTEGER", "IPADDRESS", "MACADDRESS", "SECTIONDIVIDER"],
    },
    defaultValue: {
      type: "string",
    },
    description: {
      type: "string",
    },
    displayName: {
      type: "string",
    },
    group: {
      type: "string",
    },
    id: {
      type: "string",
    },
    instructionText: {
      type: "string",
    },
    key: {
      type: "string",
    },
    notParam: {
      type: "boolean",
    },
    order: {
      type: "integer",
    },
    paramArray: {
      type: "boolean",
    },
    parameterName: {
      type: "string",
    },
    provider: {
      type: "string",
    },
    range: {
      type: "array",
      items: templateParameterRangeSchema,
    },
    required: {
      type: "boolean",
    },
    selection: templateParameterSelectionSchema,
  },
  required: ["dataType", "parameterName"],
};

export const getTemplateDetailsOutputSchema = {
  type: "object" as const,
  properties: {
    tags: {
      type: "array",
      items: templateTagSchema,
    },
    author: {
      type: "string",
    },
    composite: {
      type: "boolean",
    },
    containingTemplates: {
      type: "array",
      items: {
        type: "object",
        properties: {
          tags: {
            type: "array",
            items: templateTagSchema,
          },
          composite: {
            type: "boolean",
          },
          description: {
            type: "string",
          },
          deviceTypes: {
            type: "array",
            items: templateDeviceTypeSchema,
          },
          id: {
            type: "string",
          },
          language: {
            type: "string",
          },
          name: {
            type: "string",
          },
          projectName: {
            type: "string",
          },
          rollbackTemplateParams: {
            type: "array",
            items: templateParameterSchema,
          },
          templateContent: {
            type: "string",
          },
          templateParams: {
            type: "array",
            items: templateParameterSchema,
          },
          version: {
            type: "string",
          },
        },
        required: ["deviceTypes", "language", "name", "projectName"],
      },
    },
    createTime: {
      type: "integer",
    },
    customParamsOrder: {
      type: "boolean",
    },
    description: {
      type: "string",
    },
    deviceTypes: {
      type: "array",
      items: templateDeviceTypeSchema,
    },
    failurePolicy: {
      type: "string",
      enum: [
        "ABORT_ON_ERROR",
        "CONTINUE_ON_ERROR",
        "ROLLBACK_ON_ERROR",
        "ROLLBACK_TARGET_ON_ERROR",
        "ABORT_TARGET_ON_ERROR",
      ],
    },
    id: {
      type: "string",
    },
    language: {
      type: "string",
    },
    lastUpdateTime: {
      type: "integer",
    },
    latestVersionTime: {
      type: "integer",
    },
    name: {
      type: "string",
    },
    parentTemplateId: {
      type: "string",
    },
    projectId: {
      type: "string",
    },
    projectName: {
      type: "string",
    },
    rollbackTemplateContent: {
      type: "string",
    },
    rollbackTemplateParams: {
      type: "array",
      items: templateParameterSchema,
    },
    softwareType: {
      type: "string",
    },
    softwareVariant: {
      type: "string",
    },
    softwareVersion: {
      type: "string",
    },
    templateContent: {
      type: "string",
    },
    templateParams: {
      type: "array",
      items: templateParameterSchema,
    },
    validationErrors: {
      type: "object",
      properties: {
        rollbackTemplateErrors: {
          type: "object",
        },
        templateErrors: {
          type: "object",
        },
        templateId: {
          type: "string",
        },
        templateVersion: {
          type: "string",
        },
      },
    },
    version: {
      type: "string",
    },
  },
  required: ["deviceTypes", "language", "name", "projectName", "softwareType"],
};

export const templateProjectSchema = {
  type: "object" as const,
  properties: {
    tags: {
      type: "array",
      items: templateTagSchema,
    },
    createTime: {
      type: "integer",
    },
    description: {
      type: "string",
    },
    id: {
      type: "string",
    },
    lastUpdateTime: {
      type: "integer",
    },
    name: {
      type: "string",
    },
    templates: {
      type: "array",
      items: {
        type: "object",
      },
    },
  },
  required: ["name"],
};

export const listTemplateProjectsOutputSchema = {
  type: "array" as const,
  items: templateProjectSchema,
};

export const templateSummarySchema = {
  type: "object" as const,
  properties: {
    composite: {
      type: "boolean",
    },
    name: {
      type: "string",
    },
    projectId: {
      type: "string",
    },
    projectName: {
      type: "string",
    },
    templateId: {
      type: "string",
    },
    versionsInfo: {
      type: "array",
      items: {
        type: "object",
        properties: {
          author: {
            type: "string",
          },
          description: {
            type: "string",
          },
          id: {
            type: "string",
          },
          version: {
            type: "string",
          },
          versionComment: {
            type: "string",
          },
          versionTime: {
            type: "integer",
          },
        },
      },
    },
  },
  required: [],
};

export const listTemplatesOutputSchema = {
  type: "array" as const,
  items: templateSummarySchema,
};

export const templateDeploymentSchema = {
  type: "object" as const,
  properties: {
    deploymentId: {
      type: "string",
    },
    deploymentName: {
      type: "string",
    },
    devices: {
      type: "array",
      items: {
        type: "object",
        properties: {
          detailedStatusMessage: {
            type: "string",
          },
          deviceId: {
            type: "string",
          },
          duration: {
            type: "string",
          },
          endTime: {
            type: "string",
          },
          identifier: {
            type: "string",
          },
          ipAddress: {
            type: "string",
          },
          name: {
            type: "string",
          },
          startTime: {
            type: "string",
          },
          status: {
            type: "string",
          },
          targetType: {
            type: "string",
            enum: [
              "MANAGED_DEVICE_IP",
              "MANAGED_DEVICE_UUID",
              "PRE_PROVISIONED_SERIAL",
              "PRE_PROVISIONED_MAC",
              "DEFAULT",
              "MANAGED_DEVICE_HOSTNAME",
            ],
          },
        },
      },
    },
    duration: {
      type: "string",
    },
    endTime: {
      type: "string",
    },
    projectName: {
      type: "string",
    },
    startTime: {
      type: "string",
    },
    status: {
      type: "string",
    },
    statusMessage: {
      type: "string",
    },
    templateName: {
      type: "string",
    },
    templateVersion: {
      type: "string",
    },
  },
  required: [],
};

export const deployTemplateOutputSchema = templateDeploymentSchema;

export const getTemplateDeploymentStatusOutputSchema = templateDeploymentSchema;
