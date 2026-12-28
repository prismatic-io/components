import type { CustomAttributes } from "./common";

interface Segments {
  type: string;
  segments: unknown[];
}

export interface Tags {
  type: string;
  tags: unknown[];
}

export interface Company {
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
