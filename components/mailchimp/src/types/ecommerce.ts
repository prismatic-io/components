export interface MailchimpCart {
  id: string;
  customer: {
    id: string;
    email_address: string;
  };
  checkout_url: string;
}

export interface MailchimpCustomer {
  id: string;
  email_address: string;
}

export interface MailchimpOrder {
  id: string;
  customer: {
    id: string;
    email_address: string;
  };
  order_total: number;
}

export interface MailchimpOrderLineItem {
  id: string;
  product_title: string;
  product_variant_title: string;
}

export interface MailchimpCartLineItem {
  id: string;
  product_title: string;
  product_variant_title: string;
}

export interface MailchimpProduct {
  id: string;
  title: string;
}

export interface MailchimpStore {
  id: string;
  name: string;
}
