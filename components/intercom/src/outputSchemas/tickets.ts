const ticketCategory = {
  type: "string",
  enum: ["Customer", "Back-office", "Tracker"],
};

const ticketStateCategory = {
  type: "string",
  enum: ["submitted", "in_progress", "waiting_on_customer", "resolved"],
};

const ticketStateProperties = {
  type: { type: "string" },
  id: { type: "string" },
  category: ticketStateCategory,
  internal_label: { type: "string" },
  external_label: { type: "string" },
};

const ticketTypeAttributeSchema = {
  type: ["object", "null"],
  properties: {
    type: { type: "string" },
    id: { type: "string" },
    workspace_id: { type: "string" },
    name: { type: "string" },
    description: { type: "string" },
    data_type: { type: "string" },
    input_options: { type: ["object", "null"] },
    order: { type: "integer" },
    required_to_create: { type: "boolean" },
    required_to_create_for_contacts: { type: "boolean" },
    visible_on_create: { type: "boolean" },
    visible_to_contacts: { type: "boolean" },
    default: { type: "boolean" },
    ticket_type_id: { type: "integer" },
    archived: { type: "boolean" },
    created_at: { type: "integer" },
    updated_at: { type: "integer" },
  },
};

const ticketTypeSchema = {
  type: ["object", "null"],
  properties: {
    type: { type: "string" },
    id: { type: "string" },
    category: ticketCategory,
    name: { type: "string" },
    description: { type: "string" },
    icon: { type: "string" },
    workspace_id: { type: "string" },
    ticket_type_attributes: {
      type: "object",
      properties: {
        type: { type: "string" },
        ticket_type_attributes: {
          type: "array",
          items: ticketTypeAttributeSchema,
        },
        data: { type: "array", items: ticketTypeAttributeSchema },
      },
    },
    ticket_states: {
      type: "object",
      properties: {
        type: { type: "string" },
        data: {
          type: "array",
          items: {
            type: ["object", "null"],
            properties: ticketStateProperties,
          },
        },
      },
    },
    archived: { type: "boolean" },
    is_internal: { type: "boolean" },
    created_at: { type: "integer" },
    updated_at: { type: "integer" },
  },
};

const fileAttributeSchema = {
  type: "object",
  properties: {
    type: { type: "string" },
    name: { type: "string" },
    url: { type: "string" },
    content_type: { type: "string" },
    filesize: { type: "integer" },
    width: { type: "integer" },
    height: { type: "integer" },
  },
};

const ticketPartSchema = {
  type: "object",
  properties: {
    type: { type: "string" },
    id: { type: "string" },
    part_type: { type: "string" },
    body: { type: ["string", "null"] },
    previous_ticket_state: ticketStateCategory,
    ticket_state: ticketStateCategory,
    created_at: { type: "integer" },
    updated_at: { type: "integer" },
    assigned_to: {
      type: "object",
      properties: {
        type: { type: "string" },
        id: { type: ["string", "null"] },
      },
    },
    admin_assignee_id: { type: ["integer", "null"] },
    team_assignee_id: { type: ["integer", "null"] },
    author: {
      type: "object",
      properties: {
        type: { type: "string", enum: ["admin", "bot", "team", "user"] },
        id: { type: "string" },
        name: { type: ["string", "null"] },
        email: { type: "string", format: "email" },
      },
    },
    attachments: { type: "array", items: fileAttributeSchema },
    external_id: { type: ["string", "null"] },
    redacted: { type: "boolean" },
    app_package_code: { type: "string" },
    translations: {
      type: ["object", "null"],
      properties: {
        original: { type: "string" },
      },
      additionalProperties: { type: "string" },
    },
    updated_attribute_data: {
      type: ["object", "null"],
      properties: {
        attribute: {
          type: "object",
          properties: {
            type: { type: "string", enum: ["attribute"] },
            id: { type: "string" },
            label: { type: "string" },
          },
          required: ["type", "id", "label"],
        },
        value: {
          type: "object",
          properties: {
            type: { type: "string", enum: ["value"] },
            id: {
              type: ["string", "array", "null"],
              items: { type: "integer" },
            },
            label: {
              type: ["string", "array"],
              items: { type: "string" },
            },
          },
          required: ["type", "id", "label"],
        },
      },
      required: ["attribute", "value"],
    },
  },
};

const ticketSchema = {
  type: "object" as const,
  properties: {
    type: { type: "string", enum: ["ticket"] },
    id: { type: "string" },
    ticket_id: { type: "string" },
    category: ticketCategory,
    channel: { type: ["string", "null"] },
    ticket_attributes: {
      type: "object",
      additionalProperties: {
        anyOf: [
          { type: ["string", "null"] },
          { type: "number" },
          { type: "boolean" },
          { type: "array", items: fileAttributeSchema },
          fileAttributeSchema,
        ],
      },
    },
    ticket_state: {
      type: ["string", "object", "null"],
      properties: ticketStateProperties,
    },
    ticket_state_internal_label: { type: "string" },
    ticket_state_external_label: { type: "string" },
    ticket_type: ticketTypeSchema,
    contacts: {
      type: "object",
      properties: {
        type: { type: "string", enum: ["contact.list"] },
        contacts: {
          type: "array",
          items: {
            type: "object",
            properties: {
              type: { type: "string", enum: ["contact"] },
              id: { type: "string" },
              external_id: { type: ["string", "null"] },
              email: { type: ["string", "null"] },
            },
          },
        },
      },
    },
    admin_assignee_id: { type: ["string", "integer", "null"] },
    team_assignee_id: { type: ["string", "integer", "null"] },
    created_at: { type: "integer" },
    updated_at: { type: "integer" },
    open: { type: "boolean" },
    snoozed_until: { type: "integer" },
    linked_objects: {
      type: "object",
      properties: {
        type: { type: "string", enum: ["list"] },
        total_count: { type: "integer" },
        has_more: { type: "boolean" },
        data: {
          type: "array",
          items: {
            type: "object",
            properties: {
              type: { type: "string", enum: ["ticket", "conversation"] },
              id: { type: "string" },
              category: {
                type: ["string", "null"],
                enum: ["Customer", "Back-office", "Tracker", null],
              },
            },
          },
        },
      },
    },
    ticket_parts: {
      type: "object",
      properties: {
        type: { type: "string", enum: ["ticket_part.list"] },
        ticket_parts: { type: "array", items: ticketPartSchema },
        total_count: { type: "integer" },
      },
    },
    is_shared: { type: "boolean" },
    company_id: { type: ["string", "null"] },
    previous_ticket_state_id: { type: ["string", "null"] },
  },
};

export const createTicketOutputSchema = {
  type: "object" as const,
  properties: { ...ticketSchema.properties },
};

export const getTicketOutputSchema = {
  type: "object" as const,
  properties: { ...ticketSchema.properties },
};

export const listTicketTypesOutputSchema = {
  type: "object" as const,
  properties: {
    type: { type: "string" },
    ticket_types: { type: "array", items: ticketTypeSchema },
    data: { type: "array", items: ticketTypeSchema },
  },
};
