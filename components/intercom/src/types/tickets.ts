export interface Ticket {
  type: "ticket";
  id: string;
  ticket_id: string;
  category: string;
  ticket_attributes: {
    _default_title_: string;
    _default_description_: string;
  };
  open: boolean;
}

export interface TicketType {
  type: "ticket_type";
  id: string;
  name: string;
  description: string;
  icon: string;
  workspace_id: string;
  archived: boolean;
  created_at: number;
  updated_at: number;
  is_internal: boolean;
  ticket_type_attributes: Record<string, unknown>;
  category: string;
}
