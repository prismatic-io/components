const exampleMember = {
  id: "e74de54e97b0ed9812eb0c7e6f0cf49b",
  email_address: "jane.cooper@example.com",
  unique_email_id: "3f1c9a7b2e",
  contact_id: "c2a91f5d7e3b48a6f0d4e81b9c6a2f57",
  full_name: "Jane Cooper",
  web_id: 538274915,
  email_type: "html",
  status: "subscribed",
  consents_to_one_to_one_messaging: true,
  merge_fields: {
    FNAME: "Jane",
    LNAME: "Cooper",
    ADDRESS: "",
    PHONE: "+1 404-555-0187",
    BIRTHDAY: "04/22",
  },
  interests: {
    "9143cf3bd1": true,
    "3a2b8c7d6e": false,
  },
  stats: {
    avg_open_rate: 0.75,
    avg_click_rate: 0.25,
  },
  ip_opt: "198.51.100.24",
  timestamp_opt: "2024-06-11T17:03:22+00:00",
  member_rating: 4,
  last_changed: "2024-11-30T10:15:43+00:00",
  language: "en",
  vip: false,
  email_client: "Gmail",
  location: {
    latitude: 33.749,
    longitude: -84.388,
    gmtoff: -5,
    dstoff: -4,
    country_code: "US",
    timezone: "America/New_York",
    region: "GA",
  },
  source: "Admin Add",
  tags_count: 1,
  tags: [
    {
      id: 2048313,
      name: "Customer",
    },
  ],
  list_id: "a6b5da1054",
  _links: [
    {
      rel: "self",
      href: "https://us1.api.mailchimp.com/3.0/lists/a6b5da1054/members/e74de54e97b0ed9812eb0c7e6f0cf49b",
      method: "GET",
      targetSchema:
        "https://us1.api.mailchimp.com/schema/3.0/Definitions/Lists/Members/Response.json",
    },
  ],
};

export const getMemberExamplePayload = {
  data: exampleMember,
};

export const addMemberExamplePayload = {
  data: {
    ...exampleMember,
    stats: {
      avg_open_rate: 0,
      avg_click_rate: 0,
    },
    timestamp_opt: "2024-12-05T14:30:00+00:00",
    last_changed: "2024-12-05T14:30:00+00:00",
    member_rating: 2,
    email_client: "",
    source: "API - Generic",
    tags_count: 0,
    tags: [],
  },
};

export const updateMemberExamplePayload = {
  data: {
    ...exampleMember,
    full_name: "Jane Cooper-Hill",
    merge_fields: {
      ...exampleMember.merge_fields,
      LNAME: "Cooper-Hill",
    },
    last_changed: "2024-12-05T16:20:00+00:00",
  },
};

export const listMembersExamplePayload = {
  data: {
    members: [
      exampleMember,
      {
        ...exampleMember,
        id: "f9d8961f1da6b6555fd9953ce31c4109",
        email_address: "marcus.lee@example.com",
        unique_email_id: "8d4e2b6a1c",
        contact_id: "7b3e0c92a5f64d18e2c7a9b05f3d1e46",
        full_name: "Marcus Lee",
        web_id: 538274988,
        status: "unsubscribed",
        merge_fields: {
          FNAME: "Marcus",
          LNAME: "Lee",
          ADDRESS: "",
          PHONE: "",
          BIRTHDAY: "",
        },
        unsubscribe_reason: "N/A (Unsubscribed by admin)",
        member_rating: 2,
        tags_count: 0,
        tags: [],
        _links: [
          {
            rel: "self",
            href: "https://us1.api.mailchimp.com/3.0/lists/a6b5da1054/members/f9d8961f1da6b6555fd9953ce31c4109",
            method: "GET",
            targetSchema:
              "https://us1.api.mailchimp.com/schema/3.0/Definitions/Lists/Members/Response.json",
          },
        ],
      },
    ],
    list_id: "a6b5da1054",
    total_items: 2,
    _links: [
      {
        rel: "self",
        href: "https://us1.api.mailchimp.com/3.0/lists/a6b5da1054/members",
        method: "GET",
        targetSchema:
          "https://us1.api.mailchimp.com/schema/3.0/Definitions/Lists/Members/CollectionResponse.json",
      },
    ],
  },
};

export const selectMemberExamplePayload = {
  result: [
    {
      label: "John Doe (john.doe@example.com)",
      key: "b0a7d3c2f1e4a9b6c8d5e7f0a1b2c3d4",
    },
  ],
};

export const archiveMemberExamplePayload = {
  data: {
    success: true,
    id: "e74de54e97b0ed9812eb0c7e6f0cf49b",
    message: "Member archived successfully",
  },
};

export const deleteMemberExamplePayload = {
  data: {
    success: true,
    id: "e74de54e97b0ed9812eb0c7e6f0cf49b",
    message: "Member permanently deleted successfully",
  },
};
