export interface WebhookEvents {
  subscribe: boolean;
  unsubscribe: boolean;
  profile: boolean;
  cleaned: boolean;
  upemail: boolean;
  campaign: boolean;
}

export interface WebhookSources {
  user: boolean;
  admin: boolean;
  api: boolean;
}

export interface MailchimpWebhook {
  id: string;
  url: string;
  events: WebhookEvents;
  sources: WebhookSources;
  list_id: string;
}

export interface MailchimpWebhookPayload {
  type:
    | "subscribe"
    | "unsubscribe"
    | "profile"
    | "cleaned"
    | "upemail"
    | "campaign";
  fired_at: string;
  data: {
    id?: string;
    email?: string;
    email_type?: string;
    ip_opt?: string;
    ip_signup?: string;
    list_id?: string;
    merges?: Record<string, string>;
    reason?: string;
    new_email?: string;
    old_email?: string;
    subject?: string;
    status?: string;
  };
}
