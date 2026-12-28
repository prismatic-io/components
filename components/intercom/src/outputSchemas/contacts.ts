import { companySchema } from "./companies";
import { tagSchema } from "./tags";

const nullableString = { type: ["string", "null"] };
const nullableInteger = { type: ["integer", "null"] };

const addressableListSchema = {
  type: "object",
  properties: {
    data: {
      type: "array",
      items: {
        type: "object",
        properties: {
          type: { type: "string" },
          id: { type: "string" },
          url: { type: "string" },
        },
      },
    },
    url: { type: "string" },
    total_count: { type: "integer" },
    has_more: { type: "boolean" },
  },
};

const subscriptionTypesSchema = {
  type: "object",
  properties: {
    type: { type: "string", enum: ["list"] },
    ...addressableListSchema.properties,
  },
};

export const contactSchema = {
  type: "object" as const,
  properties: {
    type: { type: "string" },
    id: { type: "string" },
    external_id: nullableString,
    workspace_id: { type: "string" },
    role: { type: "string" },
    email: { type: "string" },
    email_domain: { type: "string" },
    email_verified: { type: "boolean" },
    phone: nullableString,
    formatted_phone: nullableString,
    whatsapp_number: nullableString,
    name: nullableString,
    owner_id: { type: ["integer", "string", "null"] },
    has_hard_bounced: { type: "boolean" },
    marked_email_as_spam: { type: "boolean" },
    unsubscribed_from_emails: { type: "boolean" },
    created_at: { type: "integer" },
    updated_at: { type: "integer" },
    signed_up_at: nullableInteger,
    last_seen_at: nullableInteger,
    last_replied_at: nullableInteger,
    last_contacted_at: nullableInteger,
    last_email_opened_at: nullableInteger,
    last_email_clicked_at: nullableInteger,
    language_override: nullableString,
    browser: nullableString,
    browser_version: nullableString,
    browser_language: nullableString,
    os: nullableString,
    android_app_name: nullableString,
    android_app_version: nullableString,
    android_device: nullableString,
    android_os_version: nullableString,
    android_sdk_version: nullableString,
    android_last_seen_at: nullableInteger,
    ios_app_name: nullableString,
    ios_app_version: nullableString,
    ios_device: nullableString,
    ios_os_version: nullableString,
    ios_sdk_version: nullableString,
    ios_last_seen_at: nullableInteger,
    custom_attributes: { type: "object" },
    avatar: {
      type: ["object", "string", "null"],
      properties: {
        type: { type: "string" },
        image_url: { type: ["string", "null"], format: "uri" },
      },
    },
    tags: {
      type: ["object", "null"],
      properties: { ...addressableListSchema.properties },
    },
    notes: addressableListSchema,
    companies: {
      type: "object",
      properties: {
        type: { type: "string", enum: ["list"] },
        data: {
          type: "array",
          items: {
            type: "object",
            properties: {
              id: { type: "string" },
              type: { type: "string", enum: ["company"] },
              url: { type: "string" },
            },
          },
        },
        url: { type: "string" },
        total_count: { type: "integer" },
        has_more: { type: "boolean" },
      },
    },
    location: {
      type: "object",
      properties: {
        type: nullableString,
        country: nullableString,
        region: nullableString,
        city: nullableString,
        country_code: nullableString,
        continent_code: nullableString,
      },
    },
    social_profiles: {
      type: "object",
      properties: {
        data: {
          type: "array",
          items: {
            type: "object",
            properties: {
              type: { type: "string" },
              name: { type: "string" },
              url: { type: "string", format: "uri" },
            },
          },
        },
      },
    },
    opted_out_subscription_types: subscriptionTypesSchema,
    opted_in_subscription_types: subscriptionTypesSchema,
    utm_campaign: nullableString,
    utm_content: nullableString,
    utm_medium: nullableString,
    utm_source: nullableString,
    utm_term: nullableString,
    referrer: nullableString,
    sms_consent: { type: "boolean" },
    unsubscribed_from_sms: { type: "boolean" },
    enabled_push_messaging: { type: ["boolean", "null"] },
    merge_history: {
      type: ["array", "null"],
      items: {
        type: "object",
        properties: {
          type: { type: "string" },
          source_contact_id: { type: "string" },
          source_contact_role: { type: "string", enum: ["lead", "user"] },
          merged_at: nullableInteger,
        },
      },
    },
  },
};

const contactPagesSchema = {
  type: ["object", "null"],
  properties: {
    type: { type: "string", enum: ["pages"] },
    page: { type: "integer" },
    next: {
      type: ["object", "null"],
      properties: {
        page: { type: "integer" },
        per_page: { type: "integer" },
        starting_after: nullableString,
      },
    },
    per_page: { type: "integer" },
    total_pages: { type: "integer" },
  },
};

const contactReferenceSchema = {
  type: "object" as const,
  properties: {
    type: { type: "string", enum: ["contact"] },
    id: { type: "string" },
    external_id: nullableString,
    email: nullableString,
  },
};

export const createContactOutputSchema = {
  type: "object" as const,
  properties: { ...contactSchema.properties },
};

export const updateContactOutputSchema = {
  type: "object" as const,
  properties: { ...contactSchema.properties },
};

export const getContactOutputSchema = {
  type: "object" as const,
  properties: { ...contactSchema.properties },
};

export const deleteContactOutputSchema = {
  type: "object" as const,
  properties: {
    ...contactReferenceSchema.properties,
    deleted: { type: "boolean" },
  },
};

export const archiveContactOutputSchema = {
  type: "object" as const,
  properties: {
    ...contactReferenceSchema.properties,
    archived: { type: "boolean" },
  },
};

export const unarchiveContactOutputSchema = {
  type: "object" as const,
  properties: {
    ...contactReferenceSchema.properties,
    archived: { type: "boolean" },
  },
};

export const listContactsOutputSchema = {
  type: "object" as const,
  properties: {
    data: { type: "array", items: contactSchema },
    pages: contactPagesSchema,
  },
};

export const searchContactsOutputSchema = {
  type: "object" as const,
  properties: {
    type: { type: "string", enum: ["list"] },
    data: { type: "array", items: contactSchema },
    total_count: { type: "integer" },
    pages: contactPagesSchema,
  },
};

export const attachCompanyOutputSchema = {
  type: "object" as const,
  properties: { ...companySchema.properties },
};

export const detachCompanyOutputSchema = {
  type: "object" as const,
  properties: { ...companySchema.properties },
};

export const attachTagOutputSchema = {
  type: "object" as const,
  properties: { ...tagSchema.properties },
};

export const detachTagOutputSchema = {
  type: "object" as const,
  properties: { ...tagSchema.properties },
};
