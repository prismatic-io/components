const exampleStore = {
  id: "acme_store_001",
  list_id: "a6b5da1054",
  name: "Acme Online Store",
  platform: "Shopify",
  domain: "shop.example.com",
  is_syncing: false,
  email_address: "orders@example.com",
  currency_code: "USD",
  money_format: "$",
  primary_locale: "en",
  timezone: "America/New_York",
  phone: "+1 404-555-0142",
  address: {
    address1: "675 Ponce de Leon Ave NE",
    address2: "Suite 5000",
    city: "Atlanta",
    province: "Georgia",
    province_code: "GA",
    postal_code: "30308",
    country: "United States",
    country_code: "US",
    longitude: -84.365,
    latitude: 33.772,
  },
  connected_site: {
    site_foreign_id: "acme_store_001",
    site_script: {
      url: "https://chimpstatic.com/mcjs-connected/js/users/8d3a3db4d97663a9074efcc16/5e1f0a6c9b2d7e3f4a8c1b06d.js",
      fragment:
        '<script id="mcjs">!function(c,h,i,m,p){m=c.createElement(h),p=c.getElementsByTagName(h)[0],m.async=1,m.src=i,p.parentNode.insertBefore(m,p)}(document,"script","https://chimpstatic.com/mcjs-connected/js/users/8d3a3db4d97663a9074efcc16/5e1f0a6c9b2d7e3f4a8c1b06d.js");</script>',
    },
  },
  automations: {
    abandoned_cart: {
      is_supported: true,
      id: "1d4c7e9a2b",
      status: "sending",
    },
    abandoned_browse: {
      is_supported: true,
      id: "6b3f8a1e5c",
      status: "paused",
    },
  },
  list_is_active: true,
  created_at: "2024-04-02T13:45:19+00:00",
  updated_at: "2024-11-30T09:12:44+00:00",
  _links: [
    {
      rel: "self",
      href: "https://us1.api.mailchimp.com/3.0/ecommerce/stores/acme_store_001",
      method: "GET",
      targetSchema:
        "https://us1.api.mailchimp.com/schema/3.0/Definitions/Ecommerce/Stores/Response.json",
    },
  ],
};

export const getStoreExamplePayload = {
  data: exampleStore,
};

export const listStoresExamplePayload = {
  data: {
    stores: [exampleStore],
    total_items: 1,
    _links: [
      {
        rel: "self",
        href: "https://us1.api.mailchimp.com/3.0/ecommerce/stores",
        method: "GET",
        targetSchema:
          "https://us1.api.mailchimp.com/schema/3.0/Definitions/Ecommerce/Stores/CollectionResponse.json",
      },
    ],
  },
};

export const selectStoreExamplePayload = {
  result: [
    {
      label: "Acme Online Store",
      key: "acme_store_001",
    },
  ],
};
