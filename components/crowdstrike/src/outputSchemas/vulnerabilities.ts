import {
  falconCursorMetaSchema,
  falconEnvelope,
  falconMetaSchema,
  falconQuotaSchema,
} from "./common";

const stringArray = {
  type: "array" as const,
  items: { type: "string" as const },
};

const remediationRecordSchema = {
  type: "object" as const,
  properties: {
    id: { type: "string" as const },
    action: { type: "string" as const },
    link: { type: "string" as const },
    provider: { type: "string" as const },
    reference: { type: "string" as const },
    title: { type: "string" as const },
    type: { type: "string" as const },
    vendor_url: { type: "string" as const },
    created_timestamp: { type: "string" as const },
    updated_timestamp: { type: "string" as const },
    patch_publication_date: { type: "string" as const },
    recommendation_type: { type: "string" as const },
  },
  required: [
    "id",
    "action",
    "link",
    "provider",
    "reference",
    "title",
    "type",
    "vendor_url",
  ],
};

const evaluationLogicComparisonsSchema = {
  type: "object" as const,
  properties: {
    state_comparisons: {
      type: "array" as const,
      items: {
        type: "object" as const,
        properties: {
          entity_comparisons: {
            type: "array" as const,
            items: {
              type: "object" as const,
              properties: {
                actual_value_field: { type: "string" as const },
                expected_value: {},
                operation: { type: "string" as const },
                value_datatype: { type: "string" as const },
              },
              required: [
                "actual_value_field",
                "expected_value",
                "operation",
                "value_datatype",
              ],
            },
          },
          entity_operator: { type: "string" as const },
        },
        required: ["entity_comparisons", "entity_operator"],
      },
    },
    state_operator: { type: "string" as const },
  },
  required: ["state_comparisons", "state_operator"],
};

const evaluationLogicSchema = {
  type: "object" as const,
  properties: {
    aid: { type: "string" as const },
    cid: { type: "string" as const },
    created_timestamp: { type: "string" as const },
    data_provider: { type: "string" as const },
    host_info: {
      type: "object" as const,
      properties: {
        entities_matched: {
          type: "array" as const,
          items: {
            type: "object" as const,
            properties: {
              asset_id: { type: "string" as const },
              data_provider: { type: "string" as const },
              provider_asset_id: { type: "string" as const },
            },
          },
        },
      },
      required: ["entities_matched"],
    },
    id: { type: "string" as const },
    logic: {
      type: "array" as const,
      items: {
        type: "object" as const,
        properties: {
          assessment_result: { type: "string" as const },
          comparison_check: { type: "string" as const },
          comparisons: evaluationLogicComparisonsSchema,
          description: { type: "string" as const },
          determined_by_comparison: { type: "boolean" as const },
          existence_check: { type: "string" as const },
          id: { type: "number" as const },
          items: { type: "array" as const },
          negate: { type: "boolean" as const },
          title: { type: "string" as const },
          type: { type: "string" as const },
        },
        required: ["title", "type"],
      },
    },
    logic_operator: { type: "string" as const },
    scanner_id: { type: "string" as const },
    simplified_logic: {
      type: "array" as const,
      items: {
        type: "object" as const,
        properties: {
          checks: { type: "string" as const },
          data: stringArray,
          found: stringArray,
          id: { type: "number" as const },
          match_required: { type: "string" as const },
          negate: { type: "boolean" as const },
          title: { type: "string" as const },
        },
        required: ["data"],
      },
    },
    updated_timestamp: { type: "string" as const },
  },
  required: ["id"],
};

const appProperties = {
  product_name_normalized: { type: "string" as const },
  product_name_version: { type: "string" as const },
  vendor_normalized: { type: "string" as const },
};
const appRequired = [
  "product_name_normalized",
  "product_name_version",
  "vendor_normalized",
];

const vulnerabilityBaseProperties = {
  id: { type: "string" as const },
  aid: { type: "string" as const },
  cid: { type: "string" as const },
  status: {
    type: "string" as const,
    enum: ["open", "closed", "reopen"],
  },
  created_timestamp: { type: "string" as const },
  updated_timestamp: { type: "string" as const },
  closed_timestamp: { type: "string" as const },
  confidence: { type: "string" as const },
  vulnerability_id: { type: "string" as const },
  vulnerability_metadata_id: { type: "string" as const },
  assessment_reason: { type: "string" as const },
  assessment_status: { type: "string" as const },
  exploit_validation_status: { type: "string" as const },
  exploitability: { type: "string" as const },
  has_exploitability_conditions: { type: "string" as const },
  mitigating_controls_status: { type: "string" as const },
  risk_score: { type: "number" as const },
  rule: {
    type: "object" as const,
    properties: {
      cs_id: { type: "string" as const },
      name: { type: "string" as const },
      recommendation_id: { type: "string" as const },
      type: { type: "string" as const },
    },
  },
  app: {
    type: "object" as const,
    properties: appProperties,
    required: appRequired,
  },
  apps: {
    type: "array" as const,
    items: {
      type: "object" as const,
      properties: {
        ...appProperties,
        evaluation_logic: evaluationLogicSchema,
        patch_publication_date: { type: "string" as const },
        remediation: {
          type: "object" as const,
          properties: {
            ids: stringArray,
          },
        },
        remediation_info: {
          type: "object" as const,
          properties: {
            minimum_id: { type: "string" as const },
            patch_publication_date: { type: "string" as const },
            recommended_id: { type: "string" as const },
          },
        },
        sub_status: { type: "string" as const },
      },
      required: appRequired,
    },
  },
  data_providers: {
    type: "array" as const,
    items: {
      type: "object" as const,
      properties: {
        policy_id: { type: "string" as const },
        ports: { type: "array" as const, items: { type: "integer" as const } },
        provider: { type: "string" as const },
        rating: { type: "string" as const },
        rule_group_id: { type: "string" as const },
        scan_config_id: { type: "string" as const },
        scan_id: { type: "string" as const },
        scan_time: { type: "string" as const },
        scanner_id: { type: "string" as const },
      },
    },
  },
  services: {
    type: "array" as const,
    items: {
      type: "object" as const,
      properties: {
        port: { type: "integer" as const },
        protocol: { type: "string" as const },
        transport: { type: "string" as const },
      },
    },
  },
  cve: {
    type: "object" as const,
    properties: {
      id: { type: "string" as const },
      base_score: { type: "number" as const },
      severity: { type: "string" as const },
      exploitability_score: { type: "number" as const },
      impact_score: { type: "number" as const },
      exprt_rating: { type: "string" as const },
      cwes: stringArray,
      actors: stringArray,
      published_date: { type: "string" as const },
      description: { type: "string" as const },
      cisa_info: {
        type: "object" as const,
        properties: {
          due_date: { type: "string" as const },
          is_cisa_kev: { type: "boolean" as const },
          ssvc: {
            type: "object" as const,
            properties: {
              automatable: { type: "string" as const },
              technical_impact: { type: "string" as const },
            },
          },
        },
        required: ["is_cisa_kev"],
      },
      exploit_status: { type: "integer" as const },
      name: { type: "string" as const },
      original_description: { type: "string" as const },
      references: stringArray,
      remediation_level: { type: "string" as const },
      spotlight_published_date: { type: "string" as const },
      types: stringArray,
      vector: { type: "string" as const },
      vendor_advisory: stringArray,
    },
    required: ["id"],
  },
  host_info: {
    type: "object" as const,
    properties: {
      hostname: { type: "string" as const },
      local_ip: { type: "string" as const },
      machine_domain: { type: "string" as const },
      os_version: { type: "string" as const },
      ou: { type: "string" as const },
      site_name: { type: "string" as const },
      system_manufacturer: { type: "string" as const },
      asset_criticality: { type: "string" as const },
      asset_roles: stringArray,
      confidence_label: { type: "string" as const },
      groups: {
        type: "array" as const,
        items: {
          type: "object" as const,
          properties: {
            id: { type: "string" as const },
            name: { type: "string" as const },
          },
          required: ["name"],
        },
      },
      has_run_container: { type: "boolean" as const },
      host_last_seen_timestamp: { type: "string" as const },
      instance_id: { type: "string" as const },
      instance_state: { type: "string" as const },
      internet_exposure: { type: "string" as const },
      managed_by: { type: "string" as const },
      os_build: { type: "string" as const },
      platform: { type: "string" as const },
      product_type_desc: { type: "string" as const },
      service_provider: { type: "string" as const },
      service_provider_account_id: { type: "string" as const },
      subsidiaries: stringArray,
      tags: stringArray,
      third_party_asset_ids: stringArray,
    },
    required: [
      "hostname",
      "local_ip",
      "machine_domain",
      "os_version",
      "ou",
      "site_name",
      "system_manufacturer",
    ],
  },
  remediation: {
    type: "object" as const,
    properties: {
      ids: stringArray,
      entities: { type: "array" as const, items: remediationRecordSchema },
    },
  },
  suppression_info: {
    type: "object" as const,
    properties: {
      is_suppressed: { type: "boolean" as const },
      reason: { type: "string" as const },
    },
    required: ["is_suppressed"],
  },
};

const vulnerabilityRequired = [
  "aid",
  "cid",
  "id",
  "status",
  "created_timestamp",
  "updated_timestamp",
];

export const vulnerabilityRecordSchema = {
  type: "object" as const,
  properties: {
    ...vulnerabilityBaseProperties,
    network_scan: {
      type: "array" as const,
      items: {
        type: "object" as const,
        properties: {
          network_scan_info: {
            type: "array" as const,
            items: {
              type: "object" as const,
              properties: {
                scan_config_id: { type: "string" as const },
                scan_id: { type: "string" as const },
                scan_time: { type: "string" as const },
              },
            },
          },
        },
      },
    },
  },
  required: vulnerabilityRequired,
};

export const baseVulnerabilityRecordSchema = {
  type: "object" as const,
  properties: vulnerabilityBaseProperties,
  required: vulnerabilityRequired,
};

const getVulnerabilitiesEnvelope = falconEnvelope(vulnerabilityRecordSchema);

export const getVulnerabilitiesOutputSchema = {
  ...getVulnerabilitiesEnvelope,
  properties: {
    ...getVulnerabilitiesEnvelope.properties,
    meta: {
      ...falconMetaSchema,
      properties: {
        ...falconMetaSchema.properties,
        quota: falconQuotaSchema,
      },
    },
  },
};

export const listVulnerabilitiesOutputSchema = {
  type: "object" as const,
  properties: {
    resources: {
      type: "array" as const,
      items: baseVulnerabilityRecordSchema,
    },
    meta: falconCursorMetaSchema,
  },
};

export const getRemediationsOutputSchema = falconEnvelope(
  remediationRecordSchema,
);
