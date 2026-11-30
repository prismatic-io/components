export const listCampaignsExamplePayload = {
  data: {
    campaigns: [
      {
        id: "42694e9e57",
        web_id: 8723145,
        type: "regular",
        create_time: "2024-11-25T16:42:10+00:00",
        archive_url: "https://mailchi.mp/example/acme-november-newsletter",
        long_archive_url:
          "https://us1.campaign-archive.com/?u=8d3a3db4d97663a9074efcc16&id=42694e9e57",
        status: "sent",
        emails_sent: 1266,
        send_time: "2024-11-28T14:00:00+00:00",
        content_type: "template",
        needs_block_refresh: false,
        resendable: true,
        recipients: {
          list_id: "a6b5da1054",
          list_is_active: true,
          list_name: "Acme Newsletter",
          segment_text: "",
          recipient_count: 1266,
        },
        settings: {
          subject_line: "Your November Update from Acme",
          preview_text: "New products, holiday hours and more",
          title: "November Newsletter",
          from_name: "Acme Marketing",
          reply_to: "marketing@example.com",
          use_conversation: false,
          to_name: "*|FNAME|*",
          folder_id: "",
          authenticate: true,
          auto_footer: false,
          inline_css: false,
          auto_tweet: false,
          fb_comments: true,
          timewarp: false,
          template_id: 10045,
          drag_and_drop: true,
        },
        tracking: {
          opens: true,
          html_clicks: true,
          text_clicks: false,
          goal_tracking: false,
          ecomm360: true,
          google_analytics: "",
          clicktale: "",
        },
        report_summary: {
          opens: 742,
          unique_opens: 522,
          open_rate: 0.4123,
          clicks: 61,
          subscriber_clicks: 48,
          click_rate: 0.0379,
          ecommerce: {
            total_orders: 14,
            total_spent: 1689.5,
            total_revenue: 1689.5,
          },
        },
        delivery_status: {
          enabled: false,
        },
        _links: [
          {
            rel: "self",
            href: "https://us1.api.mailchimp.com/3.0/campaigns/42694e9e57",
            method: "GET",
            targetSchema:
              "https://us1.api.mailchimp.com/schema/3.0/Definitions/Campaigns/Response.json",
          },
        ],
      },
    ],
    total_items: 1,
    _links: [
      {
        rel: "self",
        href: "https://us1.api.mailchimp.com/3.0/campaigns",
        method: "GET",
        targetSchema:
          "https://us1.api.mailchimp.com/schema/3.0/Definitions/Campaigns/CollectionResponse.json",
      },
    ],
  },
};

export const sendCampaignExamplePayload = {
  data: "",
};

export const selectCampaignExamplePayload = {
  result: [
    {
      label: "November Newsletter",
      key: "42694e9e57",
    },
  ],
};
