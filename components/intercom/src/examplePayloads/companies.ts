export const createCompanyExamplePayload = {
  data: {
    type: "company",
    id: "531ee472cce572a6ec000006",
    app_id: "this_is_an_id128_that_should_be_at_least_",
    name: "Blue Sun",
    plan: {
      type: "plan",
      id: "269315",
      name: "Pro",
    },
    company_id: "6",
    remote_created_at: 1394531169,
    created_at: 1394533506,
    updated_at: 1396874658,
    size: 85,
    website: "http://www.example.com",
    industry: "Manufacturing",
    monthly_spend: 49,
    session_count: 26,
    user_count: 10,
    custom_attributes: {
      paid_subscriber: true,
      team_mates: 0,
    },
    tags: {
      type: "tag.list",
      tags: [],
    },
    segments: {
      type: "segment.list",
      segments: [],
    },
  },
};

export const updateCompanyExamplePayload = createCompanyExamplePayload;

export const getCompanyExamplePayload = {
  data: {
    type: "company",
    company_id: "1",
    id: "667d60808a68186f43bafd31",
    app_id: "this_is_an_id128_that_should_be_at_least_",
    name: "company1",
    remote_created_at: 1719492736,
    created_at: 1719492736,
    updated_at: 1719492736,
    monthly_spend: 0,
    session_count: 0,
    user_count: 1,
    tags: {
      type: "tag.list",
      tags: [],
    },
    segments: {
      type: "segment.list",
      segments: [],
    },
    plan: {},
    custom_attributes: {},
  },
};

export const deleteCompanyExamplePayload = {
  data: {
    id: "5ba682d23d7cf92bef87bfd4",
    object: "company",
    deleted: true,
  },
};

export const listCompaniesExamplePayload = {
  data: {
    data: [
      {
        type: "company",
        company_id: "remote_companies_scroll_2",
        id: "6657add06abd0167d9419cc3",
        app_id: "this_is_an_id158_that_should_be_at_least_",
        name: "IntercomQATest1",
        remote_created_at: 1717022160,
        created_at: 1717022160,
        updated_at: 1717022160,
        monthly_spend: 0,
        session_count: 0,
        user_count: 4,
        tags: {
          type: "tag.list",
          tags: [],
        },
        segments: {
          type: "segment.list",
          segments: [],
        },
        plan: {},
        custom_attributes: {},
      },
    ],
    pages: {
      type: "pages",
      next: null,
      page: 1,
      per_page: 15,
      total_pages: 1,
    },
  },
};

export const selectCompanyExamplePayload = {
  result: [
    {
      label: "IntercomQATest1",
      key: "6657add06abd0167d9419cc3",
    },
  ],
};
