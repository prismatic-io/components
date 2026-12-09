import { sdFieldMetadataSchema } from "./shared/serviceDeskModels";

export const listQueuesOutputSchema = {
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
          _links: {
            type: "object",
            properties: {
              self: { type: "string", format: "uri" },
            },
          },
          fields: { type: "array", items: { type: "string" } },
          id: { type: "string" },
          issueCount: { type: "integer" },
          jql: { type: "string" },
          name: { type: "string" },
        },
      },
    },
  },
};

export const listQueueIssuesOutputSchema = {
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
          changelog: {
            type: "object",
            properties: {
              histories: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    author: {
                      type: "object",
                      properties: {
                        accountId: { type: "string" },
                        accountType: { type: "string" },
                        active: { type: "boolean" },
                        avatarUrls: {
                          type: "object",
                          properties: {
                            "16x16": { type: "string", format: "uri" },
                            "24x24": { type: "string", format: "uri" },
                            "32x32": { type: "string", format: "uri" },
                            "48x48": { type: "string", format: "uri" },
                          },
                        },
                        displayName: { type: "string" },
                        emailAddress: { type: "string" },
                        key: { type: "string" },
                        name: { type: "string" },
                        self: { type: "string" },
                        timeZone: { type: "string" },
                      },
                    },
                    created: { type: "string", format: "date-time" },
                    historyMetadata: {
                      type: "object",
                      properties: {
                        activityDescription: { type: "string" },
                        activityDescriptionKey: { type: "string" },
                        actor: {
                          type: "object",
                          properties: {
                            avatarUrl: { type: "string" },
                            displayName: { type: "string" },
                            displayNameKey: { type: "string" },
                            id: { type: "string" },
                            type: { type: "string" },
                            url: { type: "string" },
                          },
                        },
                        cause: {
                          type: "object",
                          properties: {
                            avatarUrl: { type: "string" },
                            displayName: { type: "string" },
                            displayNameKey: { type: "string" },
                            id: { type: "string" },
                            type: { type: "string" },
                            url: { type: "string" },
                          },
                        },
                        description: { type: "string" },
                        descriptionKey: { type: "string" },
                        emailDescription: { type: "string" },
                        emailDescriptionKey: { type: "string" },
                        extraData: {
                          type: "object",
                          additionalProperties: { type: "string" },
                        },
                        generator: {
                          type: "object",
                          properties: {
                            avatarUrl: { type: "string" },
                            displayName: { type: "string" },
                            displayNameKey: { type: "string" },
                            id: { type: "string" },
                            type: { type: "string" },
                            url: { type: "string" },
                          },
                        },
                        type: { type: "string" },
                      },
                    },
                    id: { type: "string" },
                    items: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          field: { type: "string" },
                          fieldId: { type: "string" },
                          fieldtype: { type: "string" },
                          from: { type: "string" },
                          fromString: { type: "string" },
                          to: { type: "string" },
                          toString: { type: "string" },
                        },
                      },
                    },
                  },
                },
              },
              maxResults: { type: "integer" },
              startAt: { type: "integer" },
              total: { type: "integer" },
            },
          },
          editmeta: {
            type: "object",
            properties: {
              fields: {
                type: "object",
                additionalProperties: sdFieldMetadataSchema,
              },
            },
          },
          expand: { type: "string" },
          fields: { type: "object", additionalProperties: true },
          fieldsToInclude: {
            type: "object",
            properties: {
              actuallyIncluded: { type: "array", items: { type: "string" } },
              excluded: { type: "array", items: { type: "string" } },
              included: { type: "array", items: { type: "string" } },
            },
          },
          id: { type: "string" },
          key: { type: "string" },
          names: {
            type: "object",
            additionalProperties: { type: "string" },
          },
          operations: {
            type: "object",
            properties: {
              linkGroups: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    groups: { type: "array", items: { type: "object" } },
                    header: {
                      type: "object",
                      properties: {
                        href: { type: "string" },
                        iconClass: { type: "string" },
                        id: { type: "string" },
                        label: { type: "string" },
                        styleClass: { type: "string" },
                        title: { type: "string" },
                        weight: { type: "integer" },
                      },
                    },
                    id: { type: "string" },
                    links: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          href: { type: "string" },
                          iconClass: { type: "string" },
                          id: { type: "string" },
                          label: { type: "string" },
                          styleClass: { type: "string" },
                          title: { type: "string" },
                          weight: { type: "integer" },
                        },
                      },
                    },
                    styleClass: { type: "string" },
                    weight: { type: "integer" },
                  },
                },
              },
            },
          },
          properties: { type: "object", additionalProperties: true },
          renderedFields: { type: "object", additionalProperties: true },
          schema: {
            type: "object",
            additionalProperties: {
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
          self: { type: "string", format: "uri" },
          transitions: {
            type: "array",
            items: {
              type: "object",
              properties: {
                expand: { type: "string" },
                fields: {
                  type: "object",
                  additionalProperties: sdFieldMetadataSchema,
                },
                hasScreen: { type: "boolean" },
                id: { type: "string" },
                isAvailable: { type: "boolean" },
                isConditional: { type: "boolean" },
                isGlobal: { type: "boolean" },
                isInitial: { type: "boolean" },
                looped: { type: "boolean" },
                name: { type: "string" },
                to: {
                  type: "object",
                  properties: {
                    description: { type: "string" },
                    iconUrl: { type: "string" },
                    id: { type: "string" },
                    name: { type: "string" },
                    scope: {
                      type: "object",
                      properties: {
                        project: {
                          type: "object",
                          properties: {
                            avatarUrls: {
                              type: "object",
                              properties: {
                                "16x16": { type: "string", format: "uri" },
                                "24x24": { type: "string", format: "uri" },
                                "32x32": { type: "string", format: "uri" },
                                "48x48": { type: "string", format: "uri" },
                              },
                            },
                            id: { type: "string" },
                            key: { type: "string" },
                            name: { type: "string" },
                            projectCategory: {
                              type: "object",
                              properties: {
                                description: { type: "string" },
                                id: { type: "string" },
                                name: { type: "string" },
                                self: { type: "string" },
                              },
                            },
                            projectTypeKey: {
                              type: "string",
                              enum: [
                                "software",
                                "service_desk",
                                "business",
                                "product_discovery",
                              ],
                            },
                            self: { type: "string" },
                            simplified: { type: "boolean" },
                          },
                        },
                        type: {
                          type: "string",
                          enum: ["PROJECT", "TEMPLATE"],
                        },
                      },
                    },
                    self: { type: "string" },
                    statusCategory: {
                      type: "object",
                      properties: {
                        colorName: { type: "string" },
                        id: { type: "integer" },
                        key: { type: "string" },
                        name: { type: "string" },
                        self: { type: "string" },
                      },
                    },
                  },
                },
              },
              additionalProperties: true,
            },
          },
          versionedRepresentations: {
            type: "object",
            additionalProperties: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
    },
  },
};
