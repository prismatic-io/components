import { resourceLinksSchema } from "./shared";

export const campaignSchema = {
  type: "object" as const,
  properties: {
    _links: resourceLinksSchema,
    ab_split_opts: {
      type: "object",
      properties: {
        from_name_a: {
          type: "string",
        },
        from_name_b: {
          type: "string",
        },
        pick_winner: {
          type: "string",
          enum: ["opens", "clicks", "manual"],
        },
        reply_email_a: {
          type: "string",
        },
        reply_email_b: {
          type: "string",
        },
        send_time_a: {
          type: "string",
          format: "date-time",
        },
        send_time_b: {
          type: "string",
          format: "date-time",
        },
        send_time_winner: {
          type: "string",
        },
        split_size: {
          type: "integer",
        },
        split_test: {
          type: "string",
          enum: ["subject", "from_name", "schedule"],
        },
        subject_a: {
          type: "string",
        },
        subject_b: {
          type: "string",
        },
        wait_time: {
          type: "integer",
        },
        wait_units: {
          type: "string",
          enum: ["hours", "days"],
        },
      },
    },
    archive_url: {
      type: "string",
    },
    content_type: {
      type: "string",
      enum: ["template", "html", "url", "multichannel"],
    },
    create_time: {
      type: "string",
      format: "date-time",
    },
    delivery_status: {
      type: "object",
      properties: {
        can_cancel: {
          type: "boolean",
        },
        emails_canceled: {
          type: "integer",
        },
        emails_sent: {
          type: "integer",
        },
        enabled: {
          type: "boolean",
        },
        status: {
          type: "string",
          enum: ["delivering", "delivered", "canceling", "canceled"],
        },
      },
    },
    emails_sent: {
      type: "integer",
    },
    id: {
      type: "string",
    },
    long_archive_url: {
      type: "string",
    },
    needs_block_refresh: {
      type: "boolean",
    },
    parent_campaign_id: {
      type: "string",
    },
    recipients: {
      type: "object",
      properties: {
        list_id: {
          type: "string",
        },
        list_is_active: {
          type: "boolean",
        },
        list_name: {
          type: "string",
        },
        recipient_count: {
          type: "integer",
        },
        segment_opts: {
          type: "object",
          properties: {
            conditions: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  condition_type: {
                    type: "string",
                    enum: [
                      "Aim",
                      "Automation",
                      "CampaignPoll",
                      "Conversation",
                      "Date",
                      "EmailClient",
                      "Language",
                      "MemberRating",
                      "SignupSource",
                      "SurveyMonkey",
                      "VIP",
                      "Interests",
                      "EcommCategory",
                      "EcommNumber",
                      "EcommPurchased",
                      "EcommSpent",
                      "EcommStore",
                      "GoalActivity",
                      "GoalTimestamp",
                      "FuzzySegment",
                      "StaticSegment",
                      "IPGeoCountryState",
                      "IPGeoIn",
                      "IPGeoInZip",
                      "IPGeoUnknown",
                      "IPGeoZip",
                      "SocialAge",
                      "SocialGender",
                      "SocialInfluence",
                      "SocialNetworkMember",
                      "SocialNetworkFollow",
                      "AddressMerge",
                      "ZipMerge",
                      "BirthdayMerge",
                      "DateMerge",
                      "SelectMerge",
                      "TextMerge",
                      "EmailAddress",
                      "PredictedGender",
                      "PredictedAge",
                      "NewSubscribers",
                    ],
                  },
                  field: {
                    type: "string",
                  },
                  op: {
                    type: "string",
                    enum: [
                      "open",
                      "click",
                      "sent",
                      "noopen",
                      "noclick",
                      "nosent",
                      "started",
                      "completed",
                      "not_started",
                      "not_completed",
                      "member",
                      "notmember",
                      "greater",
                      "less",
                      "is",
                      "not",
                      "blank",
                      "blank_not",
                      "within",
                      "notwithin",
                      "client_is",
                      "client_not",
                      "source_is",
                      "source_not",
                      "interestcontains",
                      "interestcontainsall",
                      "interestnotcontains",
                      "contains",
                      "notcontain",
                      "starts",
                      "ends",
                      "goal_not",
                      "goal_notcontain",
                      "fuzzy_is",
                      "fuzzy_not",
                      "static_is",
                      "static_not",
                      "ipgeocountry",
                      "ipgeonotcountry",
                      "ipgeostate",
                      "ipgeonotstate",
                      "ipgeoin",
                      "ipgeonotin",
                      "ipgeoinzip",
                      "ipgeounknown",
                      "ipgeoiszip",
                      "ipgeonotzip",
                      "follow",
                      "notfollow",
                      "geoin",
                      "date_within",
                    ],
                  },
                  value: {
                    type: ["string", "number", "array"],
                    items: {
                      type: "string",
                    },
                  },
                  extra: {
                    type: ["string", "integer"],
                  },
                  addr: {
                    type: "string",
                  },
                  lat: {
                    type: "string",
                  },
                  lng: {
                    type: "string",
                  },
                },
              },
            },
            match: {
              type: "string",
              enum: ["any", "all"],
            },
            prebuilt_segment_id: {
              type: "string",
            },
            saved_segment_id: {
              type: "integer",
            },
          },
        },
        segment_text: {
          type: "string",
        },
      },
    },
    report_summary: {
      type: "object",
      properties: {
        click_rate: {
          type: "number",
        },
        clicks: {
          type: "integer",
        },
        ecommerce: {
          type: "object",
          properties: {
            total_orders: {
              type: "integer",
            },
            total_revenue: {
              type: "number",
            },
            total_spent: {
              type: "number",
            },
          },
        },
        open_rate: {
          type: "number",
        },
        opens: {
          type: "integer",
        },
        subscriber_clicks: {
          type: "integer",
        },
        unique_opens: {
          type: "integer",
        },
      },
    },
    resend_shortcut_eligibility: {
      type: "object",
      properties: {
        to_new_subscribers: {
          type: "object",
          properties: {
            is_eligible: {
              type: "boolean",
            },
            reason: {
              type: "string",
            },
          },
        },
        to_non_clickers: {
          type: "object",
          properties: {
            is_eligible: {
              type: "boolean",
            },
            reason: {
              type: "string",
            },
          },
        },
        to_non_openers: {
          type: "object",
          properties: {
            is_eligible: {
              type: "boolean",
            },
            reason: {
              type: "string",
            },
          },
        },
        to_non_purchasers: {
          type: "object",
          properties: {
            is_eligible: {
              type: "boolean",
            },
            reason: {
              type: "string",
            },
          },
        },
      },
    },
    resend_shortcut_usage: {
      type: "object",
      properties: {
        original_campaign: {
          type: "object",
          properties: {
            id: {
              type: "string",
            },
            shortcut_type: {
              type: "string",
              enum: [
                "non_openers",
                "new_subscribers",
                "non_clickers",
                "non_purchasers",
              ],
            },
            title: {
              type: "string",
            },
            web_id: {
              type: "integer",
            },
          },
        },
        shortcut_campaigns: {
          type: "array",
          items: {
            type: "object",
            properties: {
              id: {
                type: "string",
              },
              send_time: {
                type: "string",
                format: "date-time",
              },
              shortcut_type: {
                type: "string",
                enum: [
                  "non_openers",
                  "new_subscribers",
                  "non_clickers",
                  "non_purchasers",
                ],
              },
              status: {
                type: "string",
                enum: [
                  "save",
                  "paused",
                  "schedule",
                  "sending",
                  "sent",
                  "canceled",
                  "canceling",
                  "archived",
                ],
              },
              web_id: {
                type: "integer",
              },
            },
          },
        },
      },
    },
    resendable: {
      type: "boolean",
    },
    rss_opts: {
      type: "object",
      properties: {
        constrain_rss_img: {
          type: "boolean",
        },
        feed_url: {
          type: "string",
          format: "uri",
        },
        frequency: {
          type: "string",
          enum: ["daily", "weekly", "monthly"],
        },
        last_sent: {
          type: "string",
          format: "date-time",
        },
        schedule: {
          type: "object",
          properties: {
            daily_send: {
              type: "object",
              properties: {
                friday: {
                  type: "boolean",
                },
                monday: {
                  type: "boolean",
                },
                saturday: {
                  type: "boolean",
                },
                sunday: {
                  type: "boolean",
                },
                thursday: {
                  type: "boolean",
                },
                tuesday: {
                  type: "boolean",
                },
                wednesday: {
                  type: "boolean",
                },
              },
            },
            hour: {
              type: "integer",
            },
            monthly_send_date: {
              type: "number",
            },
            weekly_send_day: {
              type: "string",
              enum: [
                "sunday",
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday",
                "saturday",
              ],
            },
          },
        },
      },
    },
    send_time: {
      type: "string",
      format: "date-time",
    },
    settings: {
      type: "object",
      properties: {
        authenticate: {
          type: "boolean",
        },
        auto_fb_post: {
          type: "array",
          items: {
            type: "string",
          },
        },
        auto_footer: {
          type: "boolean",
        },
        auto_tweet: {
          type: "boolean",
        },
        drag_and_drop: {
          type: "boolean",
        },
        fb_comments: {
          type: "boolean",
        },
        folder_id: {
          type: "string",
        },
        from_name: {
          type: "string",
        },
        inline_css: {
          type: "boolean",
        },
        preview_text: {
          type: "string",
        },
        reply_to: {
          type: "string",
        },
        subject_line: {
          type: "string",
        },
        template_id: {
          type: "integer",
        },
        timewarp: {
          type: "boolean",
        },
        title: {
          type: "string",
        },
        to_name: {
          type: "string",
        },
        use_conversation: {
          type: "boolean",
        },
      },
    },
    social_card: {
      type: "object",
      properties: {
        description: {
          type: "string",
        },
        image_url: {
          type: "string",
        },
        title: {
          type: "string",
        },
      },
    },
    status: {
      type: "string",
      enum: [
        "save",
        "paused",
        "schedule",
        "sending",
        "sent",
        "canceled",
        "canceling",
        "archived",
      ],
    },
    tracking: {
      type: "object",
      properties: {
        capsule: {
          type: "object",
          properties: {
            notes: {
              type: "boolean",
            },
          },
        },
        clicktale: {
          type: "string",
        },
        ecomm360: {
          type: "boolean",
        },
        goal_tracking: {
          type: "boolean",
        },
        google_analytics: {
          type: "string",
        },
        html_clicks: {
          type: "boolean",
        },
        opens: {
          type: "boolean",
        },
        salesforce: {
          type: "object",
          properties: {
            campaign: {
              type: "boolean",
            },
            notes: {
              type: "boolean",
            },
          },
        },
        text_clicks: {
          type: "boolean",
        },
      },
    },
    type: {
      type: "string",
      enum: ["regular", "plaintext", "absplit", "rss", "variate"],
    },
    variate_settings: {
      type: "object",
      properties: {
        combinations: {
          type: "array",
          items: {
            type: "object",
            properties: {
              content_description: {
                type: "integer",
              },
              from_name: {
                type: "integer",
              },
              id: {
                type: "string",
              },
              recipients: {
                type: "integer",
              },
              reply_to: {
                type: "integer",
              },
              send_time: {
                type: "integer",
              },
              subject_line: {
                type: "integer",
              },
            },
          },
        },
        contents: {
          type: "array",
          items: {
            type: "string",
          },
        },
        from_names: {
          type: "array",
          items: {
            type: "string",
          },
        },
        reply_to_addresses: {
          type: "array",
          items: {
            type: "string",
          },
        },
        send_times: {
          type: "array",
          items: {
            type: "string",
            format: "date-time",
          },
        },
        subject_lines: {
          type: "array",
          items: {
            type: "string",
          },
        },
        test_size: {
          type: "integer",
        },
        wait_time: {
          type: "integer",
        },
        winner_criteria: {
          type: "string",
          enum: ["opens", "clicks", "manual", "total_revenue"],
        },
        winning_campaign_id: {
          type: "string",
        },
        winning_combination_id: {
          type: "string",
        },
      },
    },
    web_id: {
      type: "integer",
    },
  },
};

export const listCampaignsOutputSchema = {
  type: "object" as const,
  properties: {
    _links: resourceLinksSchema,
    campaigns: {
      type: "array",
      items: campaignSchema,
    },
    total_items: {
      type: "integer",
    },
  },
};
