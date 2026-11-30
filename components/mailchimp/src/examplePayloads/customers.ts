const exampleCustomer = {
  id: "cust_10482",
  email_address: "jane.cooper@example.com",
  opt_in_status: true,
  company: "Cooper Design Studio",
  first_name: "Jane",
  last_name: "Cooper",
  orders_count: 3,
  total_spent: 247.85,
  address: {
    address1: "1420 Peachtree St NW",
    address2: "Apt 12B",
    city: "Atlanta",
    province: "Georgia",
    province_code: "GA",
    postal_code: "30309",
    country: "United States",
    country_code: "US",
  },
  created_at: "2024-06-11T17:05:40+00:00",
  updated_at: "2024-11-29T21:18:03+00:00",
  _links: [
    {
      rel: "self",
      href: "https://us1.api.mailchimp.com/3.0/ecommerce/stores/acme_store_001/customers/cust_10482",
      method: "GET",
      targetSchema:
        "https://us1.api.mailchimp.com/schema/3.0/Definitions/Ecommerce/Stores/Customers/Response.json",
    },
  ],
};

export const getCustomerInfoExamplePayload = {
  data: exampleCustomer,
};

export const addCustomerExamplePayload = {
  data: {
    ...exampleCustomer,
    orders_count: 0,
    total_spent: 0,
    created_at: "2024-12-05T14:30:00+00:00",
    updated_at: "2024-12-05T14:30:00+00:00",
  },
};

export const updateCustomerExamplePayload = {
  data: {
    ...exampleCustomer,
    company: "Cooper & Hill Design",
    updated_at: "2024-12-05T16:20:00+00:00",
  },
};

export const listCustomersExamplePayload = {
  data: {
    store_id: "acme_store_001",
    customers: [exampleCustomer],
    total_items: 1,
    _links: [
      {
        rel: "self",
        href: "https://us1.api.mailchimp.com/3.0/ecommerce/stores/acme_store_001/customers",
        method: "GET",
        targetSchema:
          "https://us1.api.mailchimp.com/schema/3.0/Definitions/Ecommerce/Stores/Customers/CollectionResponse.json",
      },
    ],
  },
};

export const deleteCustomerExamplePayload = {
  data: {
    success: true,
    id: "cust_10482",
    message: "Customer deleted successfully",
  },
};

export const selectCustomerExamplePayload = {
  result: [
    {
      label: "jane.cooper@example.com",
      key: "cust_10482",
    },
  ],
};
