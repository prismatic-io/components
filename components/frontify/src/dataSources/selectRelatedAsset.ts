import { dataSource } from "@prismatic-io/spectral";
import { gql } from "graphql-request";
import { createClient } from "../client";
import { selectRelatedAssetInputs } from "../inputs/dataSources";
import type { RelatedAssetItem, RelatedAssetsResponse } from "../types";

const query = gql`
  query listRelatedAssets($assetId: ID!) {
    asset(id: $assetId) {
      relatedAssets {
        items {
          id
          title
        }
      }
    }
  }
`;

export const selectRelatedAsset = dataSource({
  display: {
    label: "Select Related Asset",
    description: "A picklist of assets related to a specific asset.",
  },
  inputs: selectRelatedAssetInputs,
  perform: async (_context, { connection, assetId }) => {
    const client = createClient({ connection, debug: false });
    const response: RelatedAssetsResponse = await client.request(query, {
      assetId,
    });
    const items: RelatedAssetItem[] =
      response?.asset?.relatedAssets?.items ?? [];
    return {
      result: items.map((item) => ({
        key: item.id,
        label: item.title,
      })),
    };
  },
  dataSourceType: "picklist",
  examplePayload: {
    result: [{ label: "My Asset", key: "eyJpZGVudGlmaWVyIjoiMSJ9" }],
  },
});
