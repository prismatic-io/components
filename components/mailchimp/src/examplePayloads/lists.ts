const exampleList = {
  id: "a6b5da1054",
  web_id: 104829,
  name: "Acme Newsletter",
  contact: {
    company: "Acme Corporation",
    address1: "675 Ponce de Leon Ave NE",
    address2: "Suite 5000",
    city: "Atlanta",
    state: "GA",
    zip: "30308",
    country: "US",
    phone: "+1 404-555-0142",
  },
  permission_reminder:
    "You are receiving this email because you opted in via our website.",
  use_archive_bar: true,
  campaign_defaults: {
    from_name: "Acme Marketing",
    from_email: "marketing@example.com",
    subject: "News from Acme",
    language: "en",
  },
  notify_on_subscribe: "",
  notify_on_unsubscribe: "",
  date_created: "2024-03-14T15:22:41+00:00",
  list_rating: 3,
  email_type_option: false,
  subscribe_url_short: "http://eepurl.com/iKq3Xz",
  subscribe_url_long:
    "https://acme.us1.list-manage.com/subscribe?u=8d3a3db4d97663a9074efcc16&id=a6b5da1054",
  beamer_address: "us1-4c5b8e2f7d-9a1e3c6b0f@inbound.mailchimp.com",
  visibility: "pub",
  double_optin: false,
  has_welcome: false,
  marketing_permissions: false,
  modules: [],
  stats: {
    member_count: 1284,
    total_contacts: 1342,
    unsubscribe_count: 37,
    cleaned_count: 21,
    member_count_since_send: 18,
    unsubscribe_count_since_send: 2,
    cleaned_count_since_send: 0,
    campaign_count: 26,
    campaign_last_sent: "2024-11-28T14:00:00+00:00",
    merge_field_count: 5,
    avg_sub_rate: 42,
    avg_unsub_rate: 1,
    target_sub_rate: 4,
    open_rate: 41.27,
    click_rate: 3.84,
    last_sub_date: "2024-12-04T19:12:07+00:00",
    last_unsub_date: "2024-12-02T08:41:55+00:00",
  },
  _links: [
    {
      rel: "self",
      href: "https://us1.api.mailchimp.com/3.0/lists/a6b5da1054",
      method: "GET",
      targetSchema:
        "https://us1.api.mailchimp.com/schema/3.0/Definitions/Lists/Response.json",
    },
  ],
};

export const getListExamplePayload = {
  data: exampleList,
};

export const addListExamplePayload = {
  data: {
    ...exampleList,
    date_created: "2024-12-05T14:30:00+00:00",
    list_rating: 0,
    stats: {
      member_count: 0,
      total_contacts: 0,
      unsubscribe_count: 0,
      cleaned_count: 0,
      member_count_since_send: 0,
      unsubscribe_count_since_send: 0,
      cleaned_count_since_send: 0,
      campaign_count: 0,
      merge_field_count: 5,
      avg_sub_rate: 0,
      avg_unsub_rate: 0,
      target_sub_rate: 0,
      open_rate: 0,
      click_rate: 0,
    },
  },
};

export const updateListExamplePayload = {
  data: {
    ...exampleList,
    name: "Acme Customer Newsletter",
    permission_reminder:
      "You are receiving this email because you are an Acme customer.",
  },
};

export const getListsInfoExamplePayload = {
  data: {
    lists: [exampleList],
    total_items: 1,
    constraints: {
      may_create: true,
      max_instances: -1,
      current_total_instances: 1,
    },
    _links: [
      {
        rel: "self",
        href: "https://us1.api.mailchimp.com/3.0/lists",
        method: "GET",
        targetSchema:
          "https://us1.api.mailchimp.com/schema/3.0/Definitions/Lists/CollectionResponse.json",
      },
    ],
  },
};

export const deleteListExamplePayload = {
  data: {
    success: true,
    id: "a6b5da1054",
    message: "List deleted successfully",
  },
};

export const selectListExamplePayload = {
  result: [
    {
      label: "Acme Newsletter",
      key: "a6b5da1054",
    },
  ],
};
