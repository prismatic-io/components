import type { FalconListResult } from "../types";
export const searchIntelIndicatorsExamplePayload: FalconListResult = {
  data: {
    resources: [
      {
        id: "hash_sha256_b5bb9d8014a0f9b1d61e21e796d78dccdf1352f23cd32812f4850b878ae4944c",
        indicator:
          "b5bb9d8014a0f9b1d61e21e796d78dccdf1352f23cd32812f4850b878ae4944c",
        type: "hash_sha256",
        deleted: false,
        malicious_confidence: "high",
        published_date: 1787011200,
        last_updated: 1787097600,
        actors: ["FANCYBEAR"],
        malware_families: ["Emotet"],
        kill_chains: ["Delivery", "Installation"],
        reports: ["CSA-260831"],
        targets: ["Financial"],
        threat_types: ["Commodity"],
        vulnerabilities: [],
        labels: [
          {
            name: "Malware/Emotet",
            created_on: 1787011200,
            last_valid_on: 1787097600,
          },
        ],
      },
    ],
    meta: {
      query_time: 0.093,
      pagination: { offset: 0, limit: 100, total: 1 },
    },
  },
};

export const searchIntelActorsExamplePayload: FalconListResult = {
  data: {
    resources: [
      {
        id: 1234,
        name: "FANCY BEAR",
        slug: "fancy-bear",
        short_description: "A state-sponsored intrusion set active since 2008",
        first_activity_date: 1199145600,
        last_activity_date: 1787011200,
        origins: [{ id: 1, value: "Russian Federation" }],
        target_industries: [{ id: 7, value: "Government" }],
        motivations: [{ id: 2, value: "State-Sponsored" }],
      },
    ],
    meta: {
      query_time: 0.058,
      pagination: { offset: 0, limit: 100, total: 1 },
    },
  },
};

export const searchIntelReportsExamplePayload: FalconListResult = {
  data: {
    resources: [
      {
        id: 5678,
        name: "CSA-260831 Emotet resurgence targeting finance",
        slug: "csa-260831-emotet-resurgence",
        type: { id: 1, name: "Alert" },
        short_description:
          "Renewed Emotet distribution observed against financial services",
        created_date: 1787011200,
        last_modified_date: 1787097600,
        actors: [{ id: 1234, name: "FANCY BEAR" }],
      },
    ],
    meta: {
      query_time: 0.061,
      pagination: { offset: 0, limit: 100, total: 1 },
    },
  },
};
