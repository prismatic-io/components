export interface Queue {
  id: string;
  name: string;
  issueCount: number;
  fields?: string[];
  _links?: Record<string, unknown>;
}

export interface Issue {
  id: string;
  key: string;
  fields?: Record<string, unknown>;
}
