import type { CustomAttributes } from "./common";

export interface Avatar {
  type: string;
  image_url: string;
}

interface CompaniesDatum {
  type: string;
  id: string;
  url: string;
}

export interface Companies {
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

export interface Contact {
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
