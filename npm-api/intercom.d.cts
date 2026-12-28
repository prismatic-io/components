type UppercaseMethod = 'GET' | 'DELETE' | 'HEAD' | 'OPTIONS' | 'POST' | 'PUT' | 'PATCH' | 'PURGE' | 'LINK' | 'UNLINK' | 'QUERY';
type Method = (UppercaseMethod | Lowercase<UppercaseMethod>) & {};
type ResponseType = 'arraybuffer' | 'blob' | 'document' | 'json' | 'text' | 'stream' | 'formdata';
interface Pages {
  type: string;
  page: number;
  per_page: number;
  next: {
    starting_after: string | undefined;
  } | null;
  total_pages: number;
}
interface ListPages extends Omit<Pages, "next"> {
  next: Pages["next"] | string;
}
interface CustomAttributes {
  [key: string]: unknown;
}
interface Segments {
  type: string;
  segments: unknown[];
}
interface Tags {
  type: string;
  tags: unknown[];
}
interface Company {
  type: string;
  company_id: string;
  id: string;
  app_id: string;
  name: string;
  remote_created_at: number;
  created_at: number;
  updated_at: number;
  monthly_spend: number;
  session_count: number;
  user_count: number;
  tags: Tags;
  segments: Segments;
  plan: CustomAttributes;
  custom_attributes: CustomAttributes;
}
interface Avatar {
  type: string;
  image_url: string;
}
interface CompaniesDatum {
  type: string;
  id: string;
  url: string;
}
interface Companies {
  url: string;
  total_count: number;
  has_more: boolean;
  data?: CompaniesDatum[];
}
interface Location {
  type: string;
  country: string | null;
  region: string | null;
  city: string | null;
}
interface SocialProfilesDatum {
  type: string;
  name: string;
  url: string;
}
interface SocialProfiles {
  data: SocialProfilesDatum[];
}
interface Contact {
  type: string;
  id: string;
  external_id: string | null;
  workspace_id: string;
  role: "user" | "lead";
  email: string | null;
  phone: string | null;
  name: string | null;
  owner_id: number | string | null;
  has_hard_bounced: boolean;
  marked_email_as_spam: boolean;
  unsubscribed_from_emails: boolean;
  created_at: number;
  updated_at: number;
  signed_up_at: number | null;
  last_seen_at: number | null;
  last_replied_at: number | null;
  last_contacted_at: number | null;
  last_email_opened_at: number | null;
  last_email_clicked_at: number | null;
  language_override: string | null;
  browser: string | null;
  browser_version: string | null;
  browser_language: string | null;
  os: string | null;
  android_app_name: string | null;
  android_app_version: string | null;
  android_device: string | null;
  android_os_version: string | null;
  android_sdk_version: string | null;
  android_last_seen_at: number | null;
  ios_app_name: string | null;
  ios_app_version: string | null;
  ios_device: string | null;
  ios_os_version: string | null;
  ios_sdk_version: string | null;
  ios_last_seen_at: number | null;
  custom_attributes: CustomAttributes;
  avatar: Avatar | string | null;
  tags: Companies;
  notes: Companies;
  companies: Companies;
  location: Location;
  social_profiles: SocialProfiles;
  email_domain?: string | null;
  formatted_phone?: string | null;
}
declare const _default: import("@prismatic-io/spectral").CallableComponent<{
  key: "intercom";
  public: true;
  documentationUrl: "https://prismatic.io/docs/components/intercom/";
  display: {
    label: string;
    description: string;
    category: "Application Connectors";
    iconPath: string;
  };
  hooks: {
    error: (error: unknown) => unknown;
  };
  actions: {
    rawRequest: import("@prismatic-io/spectral").ActionDefinition<{
      url: {
        label: string;
        placeholder: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
        clean: (value: unknown) => string;
      };
      method: {
        label: string;
        type: "string";
        required: true;
        model: {
          label: Method;
          value: Method;
        }[];
        comments: string;
        clean: (value: unknown) => string;
      };
      data: {
        label: string;
        placeholder: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
      };
      formData: {
        label: string;
        placeholder: string;
        type: "string";
        collection: "keyvaluelist";
        required: false;
        comments: string;
        example: string;
      };
      fileData: {
        label: string;
        placeholder: string;
        type: "string";
        collection: "keyvaluelist";
        required: false;
        comments: string;
        example: string;
      };
      fileDataFileNames: {
        label: string;
        placeholder: string;
        type: "string";
        collection: "keyvaluelist";
        required: false;
        comments: string;
        clean: (values: any) => Record<string, string> | undefined;
      };
      queryParams: {
        label: string;
        placeholder: string;
        type: "string";
        collection: "keyvaluelist";
        required: false;
        comments: string;
      };
      headers: {
        label: string;
        placeholder: string;
        type: "string";
        collection: "keyvaluelist";
        required: false;
        comments: string;
        example: string;
      };
      responseType: {
        label: string;
        placeholder: string;
        type: "string";
        default: string;
        required: true;
        comments: string;
        model: {
          label: ResponseType;
          value: ResponseType;
        }[];
        clean: (value: unknown) => ResponseType;
      };
      timeout: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      retryDelayMS: {
        label: string;
        placeholder: string;
        type: "string";
        required: false;
        comments: string;
        default: string;
        clean: (value: unknown) => number;
      };
      retryAllErrors: {
        label: string;
        type: "boolean";
        default: string;
        required: false;
        comments: string;
        clean: (value: unknown) => boolean;
      };
      maxRetries: {
        label: string;
        placeholder: string;
        type: "string";
        required: false;
        comments: string;
        default: string;
        clean: (value: unknown) => number;
      };
      useExponentialBackoff: {
        label: string;
        type: "boolean";
        default: string;
        required: false;
        comments: string;
        clean: (value: unknown) => boolean;
      };
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
    createTicket: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
      ticketTypeId: {
        label: string;
        type: "string";
        comments: string;
        example: string;
        placeholder: string;
        required: true;
        dataSource: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      contactId: {
        label: string;
        type: "string";
        comments: string;
        example: string;
        placeholder: string;
        required: true;
        dataSource: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      companyId: {
        label: string;
        type: "string";
        comments: string;
        example: string;
        placeholder: string;
        required: false;
        dataSource: string;
        clean: (value: unknown) => string | undefined;
      };
      ticketAttributes: {
        label: string;
        language: "json";
        type: "code";
        comments: string;
        placeholder: string;
        required: false;
        example: string;
        clean: (value: unknown) => object | undefined;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
    getTicket: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
      ticketId: {
        label: string;
        comments: string;
        required: boolean;
        example: string;
        placeholder: string;
        dataSource: string;
        clean: (value: unknown, defaultValue?: string) => string;
        type: "string";
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
    listTicketTypes: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
    createTag: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
      name: {
        label: string;
        type: "string";
        required: true;
        clean: (value: unknown, defaultValue?: string) => string;
        comments: string;
        placeholder: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
    listTags: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
    updateTag: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
      id: {
        label: string;
        type: "string";
        required: true;
        dataSource: string;
        clean: (value: unknown, defaultValue?: string) => string;
        comments: string;
        placeholder: string;
      };
      name: {
        label: string;
        type: "string";
        required: true;
        clean: (value: unknown, defaultValue?: string) => string;
        comments: string;
        placeholder: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
    deleteTag: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
      id: {
        label: string;
        type: "string";
        required: true;
        dataSource: string;
        clean: (value: unknown, defaultValue?: string) => string;
        comments: string;
        placeholder: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
    listCompanies: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
      fetchAll: {
        label: string;
        type: "boolean";
        comments: string;
        required: false;
        clean: (value: unknown, defaultValue?: boolean) => boolean;
      };
      pagination: {
        label: string;
        comments: string;
        inputs: {
          page: {
            label: string;
            type: "string";
            comments: string;
            required: false;
            example: string;
            placeholder: string;
            clean: (value: unknown) => string | undefined;
          };
          perPage: {
            label: string;
            type: "string";
            comments: string;
            required: false;
            example: string;
            placeholder: string;
            clean: (value: unknown) => string | undefined;
          };
          startingAfter: {
            label: string;
            type: "string";
            required: false;
            clean: (value: unknown) => string | undefined;
            comments: string;
            placeholder: string;
          };
        };
      } & {
        type: "structuredObject";
      };
      order: {
        label: string;
        type: "string";
        comments: string;
        required: false;
        model: {
          value: string;
          label: string;
        }[];
        default: string;
        clean: (value: unknown) => string | undefined;
      };
      companyName: {
        required: boolean;
        clean: (value: unknown) => string | undefined;
        comments: string;
        label: string;
        type: "string";
        placeholder: string;
      };
      companyId: {
        comments: string;
        label: string;
        type: "string";
        example: string;
        placeholder: string;
        required: false;
        dataSource: string;
        clean: (value: unknown) => string | undefined;
      };
      tagId: {
        required: boolean;
        clean: (value: unknown) => string | undefined;
        comments: string;
        label: string;
        type: "string";
        dataSource: string;
        placeholder: string;
      };
      segmentId: {
        label: string;
        type: "string";
        required: false;
        clean: (value: unknown) => string | undefined;
        comments: string;
        placeholder: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: {
        data: Company[];
        pages: ListPages | null;
      };
    }>;
    createCompany: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
      company_id: {
        label: string;
        type: "string";
        required: true;
        clean: (value: unknown, defaultValue?: string) => string;
        dataSource: string;
        comments: string;
        placeholder: string;
      };
      remote_created_at: {
        label: string;
        type: "string";
        required: true;
        clean: (value: unknown, defaultValue?: string) => string;
        comments: string;
        placeholder: string;
      };
      name: {
        label: string;
        type: "string";
        required: true;
        clean: (value: unknown, defaultValue?: string) => string;
        comments: string;
        placeholder: string;
      };
      companyDetails: {
        label: string;
        comments: string;
        inputs: {
          monthly_spend: {
            label: string;
            type: "string";
            required: false;
            clean: (value: unknown) => number | undefined;
            comments: string;
            placeholder: string;
          };
          plan: {
            label: string;
            type: "string";
            required: false;
            clean: (value: unknown) => string | undefined;
            comments: string;
            placeholder: string;
          };
          size: {
            label: string;
            type: "string";
            required: false;
            clean: (value: unknown) => number | undefined;
            comments: string;
            placeholder: string;
          };
          website: {
            label: string;
            type: "string";
            required: false;
            clean: (value: unknown) => string | undefined;
            comments: string;
            placeholder: string;
          };
          industry: {
            label: string;
            type: "string";
            required: false;
            clean: (value: unknown) => string | undefined;
            comments: string;
            placeholder: string;
          };
        };
      } & {
        type: "structuredObject";
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
    updateCompany: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
      company_id: {
        label: string;
        type: "string";
        required: true;
        clean: (value: unknown, defaultValue?: string) => string;
        dataSource: string;
        comments: string;
        placeholder: string;
      };
      remote_created_at: {
        required: boolean;
        clean: (value: unknown) => string | undefined;
        label: string;
        type: "string";
        comments: string;
        placeholder: string;
      };
      name: {
        required: boolean;
        comments: string;
        label: string;
        type: "string";
        clean: (value: unknown) => string | undefined;
        placeholder: string;
      };
      companyDetails: {
        label: string;
        comments: string;
        inputs: {
          monthly_spend: {
            label: string;
            type: "string";
            required: false;
            clean: (value: unknown) => number | undefined;
            comments: string;
            placeholder: string;
          };
          plan: {
            label: string;
            type: "string";
            required: false;
            clean: (value: unknown) => string | undefined;
            comments: string;
            placeholder: string;
          };
          size: {
            label: string;
            type: "string";
            required: false;
            clean: (value: unknown) => number | undefined;
            comments: string;
            placeholder: string;
          };
          website: {
            label: string;
            type: "string";
            required: false;
            clean: (value: unknown) => string | undefined;
            comments: string;
            placeholder: string;
          };
          industry: {
            label: string;
            type: "string";
            required: false;
            clean: (value: unknown) => string | undefined;
            comments: string;
            placeholder: string;
          };
        };
      } & {
        type: "structuredObject";
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
    deleteCompany: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
      id: {
        label: string;
        type: "string";
        required: true;
        clean: (value: unknown, defaultValue?: string) => string;
        dataSource: string;
        comments: string;
        placeholder: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
    getCompany: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
      id: {
        label: string;
        type: "string";
        required: true;
        clean: (value: unknown, defaultValue?: string) => string;
        dataSource: string;
        comments: string;
        placeholder: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
    listContacts: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
      fetchAll: {
        label: string;
        type: "boolean";
        comments: string;
        required: false;
        clean: (value: unknown, defaultValue?: boolean) => boolean;
      };
      pagination: {
        label: string;
        comments: string;
        inputs: {
          page: {
            label: string;
            type: "string";
            comments: string;
            required: false;
            example: string;
            placeholder: string;
            clean: (value: unknown) => string | undefined;
          };
          perPage: {
            label: string;
            type: "string";
            comments: string;
            required: false;
            example: string;
            placeholder: string;
            clean: (value: unknown) => string | undefined;
          };
          startingAfter: {
            label: string;
            type: "string";
            required: false;
            clean: (value: unknown) => string | undefined;
            comments: string;
            placeholder: string;
          };
        };
      } & {
        type: "structuredObject";
      };
      order: {
        label: string;
        type: "string";
        comments: string;
        required: false;
        model: {
          value: string;
          label: string;
        }[];
        default: string;
        clean: (value: unknown) => string | undefined;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: {
        data: Contact[];
        pages: ListPages | null;
      };
    }>;
    createContact: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
      role: {
        label: string;
        type: "string";
        required: true;
        model: {
          label: string;
          value: string;
        }[];
        clean: (value: unknown, defaultValue?: string) => string;
        comments: string;
      };
      email: {
        label: string;
        type: "string";
        required: true;
        clean: (value: unknown, defaultValue?: string) => string;
        comments: string;
        placeholder: string;
      };
      external_id: {
        label: string;
        type: "string";
        required: false;
        clean: (value: unknown) => string | undefined;
        comments: string;
        placeholder: string;
      };
      phone: {
        label: string;
        type: "string";
        required: false;
        clean: (value: unknown) => string | undefined;
        comments: string;
        placeholder: string;
      };
      name: {
        label: string;
        type: "string";
        required: false;
        clean: (value: unknown) => string | undefined;
        comments: string;
        placeholder: string;
      };
      additionalFields: {
        label: string;
        comments: string;
        inputs: {
          avatar: {
            label: string;
            type: "string";
            required: false;
            clean: (value: unknown) => string | undefined;
            comments: string;
            placeholder: string;
          };
          signed_up_at: {
            label: string;
            type: "string";
            required: false;
            clean: (value: unknown) => string | undefined;
            comments: string;
            placeholder: string;
          };
          last_seen_at: {
            label: string;
            type: "string";
            required: false;
            clean: (value: unknown) => string | undefined;
            comments: string;
            placeholder: string;
          };
          unsubscribed_from_emails: {
            label: string;
            type: "boolean";
            required: false;
            clean: (value: unknown) => boolean | undefined;
            comments: string;
          };
        };
      } & {
        type: "structuredObject";
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
    updateContact: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
      id: {
        required: boolean;
        clean: (value: unknown, defaultValue?: string) => string;
        label: string;
        dataSource: string;
        type: "string";
        comments: string;
        placeholder: string;
      };
      role: {
        label: string;
        type: "string";
        required: true;
        model: {
          label: string;
          value: string;
        }[];
        clean: (value: unknown, defaultValue?: string) => string;
        comments: string;
      };
      email: {
        label: string;
        type: "string";
        required: true;
        clean: (value: unknown, defaultValue?: string) => string;
        comments: string;
        placeholder: string;
      };
      external_id: {
        label: string;
        type: "string";
        required: false;
        clean: (value: unknown) => string | undefined;
        comments: string;
        placeholder: string;
      };
      phone: {
        label: string;
        type: "string";
        required: false;
        clean: (value: unknown) => string | undefined;
        comments: string;
        placeholder: string;
      };
      name: {
        label: string;
        type: "string";
        required: false;
        clean: (value: unknown) => string | undefined;
        comments: string;
        placeholder: string;
      };
      additionalFields: {
        label: string;
        comments: string;
        inputs: {
          avatar: {
            label: string;
            type: "string";
            required: false;
            clean: (value: unknown) => string | undefined;
            comments: string;
            placeholder: string;
          };
          signed_up_at: {
            label: string;
            type: "string";
            required: false;
            clean: (value: unknown) => string | undefined;
            comments: string;
            placeholder: string;
          };
          last_seen_at: {
            label: string;
            type: "string";
            required: false;
            clean: (value: unknown) => string | undefined;
            comments: string;
            placeholder: string;
          };
          unsubscribed_from_emails: {
            label: string;
            type: "boolean";
            required: false;
            clean: (value: unknown) => boolean | undefined;
            comments: string;
          };
        };
      } & {
        type: "structuredObject";
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
    deleteContact: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
      id: {
        required: boolean;
        clean: (value: unknown, defaultValue?: string) => string;
        label: string;
        dataSource: string;
        type: "string";
        comments: string;
        placeholder: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
    archiveContact: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
      id: {
        required: boolean;
        clean: (value: unknown, defaultValue?: string) => string;
        label: string;
        dataSource: string;
        type: "string";
        comments: string;
        placeholder: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
    unarchiveContact: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
      id: {
        required: boolean;
        clean: (value: unknown, defaultValue?: string) => string;
        label: string;
        dataSource: string;
        type: "string";
        comments: string;
        placeholder: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
    searchContacts: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
      role: {
        required: boolean;
        clean: (value: unknown) => string | undefined;
        label: string;
        type: "string";
        model: {
          label: string;
          value: string;
        }[];
        comments: string;
      };
      name: {
        required: boolean;
        label: string;
        type: "string";
        clean: (value: unknown) => string | undefined;
        comments: string;
        placeholder: string;
      };
      email: {
        required: boolean;
        clean: (value: unknown) => string | undefined;
        label: string;
        type: "string";
        comments: string;
        placeholder: string;
      };
      jsonQuery: {
        label: string;
        required: false;
        type: "code";
        language: "json";
        clean: (value: unknown) => object | undefined;
        comments: string;
        placeholder: string;
      };
      startingAfter: {
        label: string;
        type: "string";
        required: false;
        clean: (value: unknown) => string | undefined;
        comments: string;
        placeholder: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
    attachTag: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
      id: {
        required: boolean;
        clean: (value: unknown, defaultValue?: string) => string;
        label: string;
        dataSource: string;
        type: "string";
        comments: string;
        placeholder: string;
      };
      tagId: {
        label: string;
        type: "string";
        required: true;
        clean: (value: unknown, defaultValue?: string) => string;
        comments: string;
        placeholder: string;
        dataSource: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
    detachTag: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
      id: {
        required: boolean;
        clean: (value: unknown, defaultValue?: string) => string;
        label: string;
        dataSource: string;
        type: "string";
        comments: string;
        placeholder: string;
      };
      tagId: {
        label: string;
        type: "string";
        required: true;
        clean: (value: unknown, defaultValue?: string) => string;
        comments: string;
        placeholder: string;
        dataSource: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
    attachCompany: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
      id: {
        required: boolean;
        clean: (value: unknown, defaultValue?: string) => string;
        label: string;
        dataSource: string;
        type: "string";
        comments: string;
        placeholder: string;
      };
      companyId: {
        label: string;
        type: "string";
        required: true;
        clean: (value: unknown, defaultValue?: string) => string;
        dataSource: string;
        comments: string;
        placeholder: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
    detachCompany: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
      id: {
        required: boolean;
        clean: (value: unknown, defaultValue?: string) => string;
        label: string;
        dataSource: string;
        type: "string";
        comments: string;
        placeholder: string;
      };
      companyId: {
        label: string;
        type: "string";
        required: true;
        clean: (value: unknown, defaultValue?: string) => string;
        dataSource: string;
        comments: string;
        placeholder: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
    getContact: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
      id: {
        required: boolean;
        clean: (value: unknown, defaultValue?: string) => string;
        label: string;
        dataSource: string;
        type: "string";
        comments: string;
        placeholder: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
  };
  triggers: {
    pollChangesTrigger: import("@prismatic-io/spectral").PollingTriggerDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
      resourceType: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        model: {
          label: "Contacts" | "Companies";
          value: string;
        }[];
        clean: (value: unknown, defaultValue?: string) => string;
      };
      showNewRecords: {
        label: string;
        type: "boolean";
        required: true;
        default: string;
        comments: string;
        clean: (value: unknown, defaultValue?: boolean) => boolean;
      };
      showUpdatedRecords: {
        label: string;
        type: "boolean";
        required: true;
        default: string;
        comments: string;
        clean: (value: unknown, defaultValue?: boolean) => boolean;
      };
      lookBackDate: {
        label: string;
        placeholder: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
        clean: (value: unknown) => string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, import("@prismatic-io/spectral").TriggerPayload<Record<string, unknown>>, boolean, {
      payload: import("@prismatic-io/spectral").TriggerPayload;
      polledNoChanges: boolean;
    }, import("@prismatic-io/spectral").Inputs>;
  };
  connections: (import("@prismatic-io/spectral").KeyedConnection<{
    key: "intercom";
    display: {
      label: string;
      description: string;
    };
    oauth2Type: import("@prismatic-io/spectral").OAuth2Type.AuthorizationCode;
    inputs: {
      authorizeUrl: {
        label: string;
        type: "string";
        required: true;
        shown: false;
        default: string;
        comments: string;
      };
      tokenUrl: {
        label: string;
        type: "string";
        required: true;
        shown: false;
        default: string;
        comments: string;
      };
      scopes: {
        label: string;
        type: "string";
        required: false;
        shown: false;
        default: string;
        comments: string;
      };
      clientId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
      };
      clientSecret: {
        label: string;
        type: "password";
        required: true;
        comments: string;
      };
      apiVersion: {
        readonly label: "API Version";
        readonly placeholder: "Enter API version";
        readonly type: "string";
        readonly required: false;
        readonly shown: true;
        readonly comments: "The Intercom API version to send with every request, such as 2.15. Leave blank to use the version selected for the app in the Intercom Developer Hub. See the [API changelog](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/api-changelog) for the available versions.";
        readonly example: "2.15";
      };
      region: {
        readonly label: "Region";
        readonly type: "string";
        readonly required: false;
        readonly shown: true;
        readonly comments: "The region where the Intercom workspace is hosted. Leave as United States unless the workspace is hosted in Europe or Australia. See the [API reference](https://developers.intercom.com/docs/references/rest-api/api.intercom.io) for the regional servers. The authorization page uses the United States host, so for a workspace in Europe or Australia, sign in with an email and password rather than Google.";
        readonly default: "us";
        readonly model: readonly [{
          readonly label: "United States";
          readonly value: "us";
        }, {
          readonly label: "Europe";
          readonly value: "eu";
        }, {
          readonly label: "Australia";
          readonly value: "au";
        }];
      };
    };
  }, "intercom"> | import("@prismatic-io/spectral").KeyedConnection<{
    key: "intercomAccesssToken";
    display: {
      label: string;
      description: string;
    };
    inputs: {
      accessToken: {
        label: string;
        type: "password";
        required: true;
        comments: string;
      };
      apiVersion: {
        readonly label: "API Version";
        readonly placeholder: "Enter API version";
        readonly type: "string";
        readonly required: false;
        readonly shown: true;
        readonly comments: "The Intercom API version to send with every request, such as 2.15. Leave blank to use the version selected for the app in the Intercom Developer Hub. See the [API changelog](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/api-changelog) for the available versions.";
        readonly example: "2.15";
      };
      region: {
        readonly label: "Region";
        readonly type: "string";
        readonly required: false;
        readonly shown: true;
        readonly comments: "The region where the Intercom workspace is hosted. Leave as United States unless the workspace is hosted in Europe or Australia. See the [API reference](https://developers.intercom.com/docs/references/rest-api/api.intercom.io) for the regional servers.";
        readonly default: "us";
        readonly model: readonly [{
          readonly label: "United States";
          readonly value: "us";
        }, {
          readonly label: "Europe";
          readonly value: "eu";
        }, {
          readonly label: "Australia";
          readonly value: "au";
        }];
      };
    };
  }, "intercomAccesssToken">)[];
  dataSources: {
    selectCompany: import("@prismatic-io/spectral").DataSourceDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, "picklist">;
    selectContact: import("@prismatic-io/spectral").DataSourceDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, "picklist">;
    selectTag: import("@prismatic-io/spectral").DataSourceDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, "picklist">;
    selectTicket: import("@prismatic-io/spectral").DataSourceDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, "picklist">;
    selectTicketType: import("@prismatic-io/spectral").DataSourceDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, "picklist">;
  };
}>;
export = _default;