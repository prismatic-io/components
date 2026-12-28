const companyNoteAuthorSchema = {
  type: ["object", "null"],
  properties: {
    type: { type: "string" },
    id: { type: "string" },
    name: { type: "string" },
    email: { type: "string" },
    job_title: { type: "string" },
    away_mode_enabled: { type: "boolean" },
    away_mode_reassign: { type: "boolean" },
    away_status_reason_id: { type: ["integer", "null"] },
    has_inbox_seat: { type: "boolean" },
    team_ids: { type: "array", items: { type: "integer" } },
    avatar: { type: ["string", "null"], format: "uri" },
    team_priority_level: {
      type: ["object", "null"],
      properties: {
        primary_team_ids: {
          type: ["array", "null"],
          items: { type: "integer" },
        },
        secondary_team_ids: {
          type: ["array", "null"],
          items: { type: "integer" },
        },
      },
    },
    role: {
      type: ["object", "null"],
      properties: {
        type: { type: "string" },
        id: { type: "string" },
        name: { type: "string" },
      },
    },
  },
};

export const companySchema = {
  type: "object" as const,
  properties: {
    type: { type: "string", enum: ["company"] },
    id: { type: "string" },
    name: { type: "string" },
    app_id: { type: "string" },
    plan: {
      type: "object",
      properties: {
        type: { type: "string" },
        id: { type: "string" },
        name: { type: "string" },
      },
    },
    company_id: { type: "string" },
    remote_created_at: { type: "integer" },
    created_at: { type: "integer" },
    updated_at: { type: "integer" },
    last_request_at: { type: "integer" },
    size: { type: "integer" },
    website: { type: "string" },
    industry: { type: "string" },
    monthly_spend: { type: "integer" },
    session_count: { type: "integer" },
    user_count: { type: "integer" },
    custom_attributes: {
      type: "object",
      additionalProperties: { type: ["string", "number", "boolean", "null"] },
    },
    tags: {
      type: "object",
      properties: {
        type: { type: "string", enum: ["tag.list"] },
        tags: {
          type: "array",
          items: {
            type: "object",
            properties: {
              type: { type: "string" },
              id: { type: "string" },
              name: { type: "string" },
            },
          },
        },
      },
    },
    segments: {
      type: "object",
      properties: {
        type: { type: "string", enum: ["segment.list"] },
        segments: {
          type: "array",
          items: {
            type: "object",
            properties: {
              type: { type: "string", enum: ["segment"] },
              id: { type: "string" },
              name: { type: "string" },
              created_at: { type: "integer" },
              updated_at: { type: "integer" },
              person_type: { type: "string", enum: ["contact", "user"] },
              count: { type: ["integer", "null"] },
            },
          },
        },
      },
    },
    notes: {
      type: "object",
      properties: {
        type: { type: "string", enum: ["note.list"] },
        notes: {
          type: "array",
          items: {
            type: "object",
            properties: {
              type: { type: "string" },
              id: { type: "string" },
              created_at: { type: "integer" },
              company: {
                type: ["object", "null"],
                properties: {
                  type: { type: "string" },
                  id: { type: "string" },
                },
              },
              author: companyNoteAuthorSchema,
              body: { type: "string" },
            },
          },
        },
        data: {
          type: "array",
          items: {
            type: "object",
            properties: {
              type: { type: "string" },
              id: { type: "string" },
              url: { type: "string" },
              body: { type: "string" },
            },
          },
        },
        url: { type: "string" },
        total_count: { type: "integer" },
        has_more: { type: "boolean" },
      },
    },
  },
};

const companyPagesSchema = {
  type: ["object", "null"],
  properties: {
    type: { type: "string", enum: ["pages"] },
    page: { type: "integer" },
    next: {
      type: ["object", "string", "null"],
      properties: {
        per_page: { type: "integer" },
        starting_after: { type: ["string", "null"] },
      },
    },
    prev: { type: ["string", "null"], format: "uri" },
    per_page: { type: "integer" },
    total_pages: { type: "integer" },
  },
};

export const createCompanyOutputSchema = {
  type: "object" as const,
  properties: { ...companySchema.properties },
};

export const updateCompanyOutputSchema = {
  type: "object" as const,
  properties: { ...companySchema.properties },
};

export const getCompanyOutputSchema = {
  type: "object" as const,
  properties: { ...companySchema.properties },
};

export const deleteCompanyOutputSchema = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    object: { type: "string", enum: ["company"] },
    deleted: { type: "boolean" },
  },
};

export const listCompaniesOutputSchema = {
  type: "object" as const,
  properties: {
    data: { type: "array", items: companySchema },
    pages: companyPagesSchema,
  },
};
