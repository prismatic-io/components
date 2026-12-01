import { action, outputSchema } from "@prismatic-io/spectral";
import { gql } from "graphql-request";
import { createClient } from "../../client";
import { listRelatedAssetsExamplePayload as examplePayload } from "../../examplePayloads";
import { listRelatedAssetsInputs as inputs } from "../../inputs/assets";
import { listRelatedAssetsOutputSchema } from "../../outputSchemas";
import type { ListRelatedAssetsResponse } from "../../types";
import { graphqlFetchAll } from "../../utils/graphqlFetchAll";

export const listRelatedAssets = action({
  display: {
    label: "List Related Assets",
    description: "Retrieve a list of assets that relate to a specific Asset.",
  },
  performSafety: "notAllowed",
  perform: async (
    context,
    { connection, assetId, pagination, fetchAll },
  ): Promise<{ data: ListRelatedAssetsResponse }> => {
    const client = createClient({
      connection,
      debug: context.debug.enabled,
      logger: context.logger,
    });
    const query = gql`
      query listRelatedAssets($assetId: ID!, $page: Int, $limit: Int) {
        asset(id: $assetId) {
          id
          externalId
          relatedAssets(page: $page, limit: $limit) {
            total
            hasNextPage
            page
            limit
            items {
              id
              creator {
                id
                name
                email
              }
              createdAt
              modifier {
                id
                name
                email
              }
              modifiedAt
              title
              description
              attachments {
                id
                creator {
                  id
                  name
                  email
                }
                createdAt
                modifier {
                  id
                  name
                  email
                }
                modifiedAt
                name
                filename
                type
                externalId
                extension
                size
                downloadUrl
              }
              externalId
              tags {
                value
                source
              }
              copyright {
                status
                notice
              }
              expiresAt
              licenses {
                id
                title
                license
                addByDefault
                requireConsensus
              }
              status
              relatedAssets {
                total
              }
              comments {
                total
              }
              customMetadata {
                ... on CustomMetadataValue {
                  value
                }
                ... on CustomMetadataValues {
                  values
                }
                property {
                  id
                  creator {
                    id
                    name
                    email
                  }
                  createdAt
                  modifier {
                    id
                    name
                    email
                  }
                  modifiedAt
                  name
                  type {
                    name
                  }
                  helpText
                  isRequired
                  defaultValue
                }
              }
              location {
                brand {
                  id
                  name
                }
                library {
                  id
                  name
                }
                workspaceProject {
                  id
                  name
                }
                folder {
                  id
                  name
                }
              }
            }
          }
        }
      }
    `;

    if (fetchAll) {
      const hasNextPath = ["asset", "relatedAssets", "hasNextPage"];
      const responses: ListRelatedAssetsResponse[] = await graphqlFetchAll({
        client,
        query,
        params: { assetId },
        hasNextPath,
      });

      if (responses.length === 1) {
        return { data: responses[0] };
      }

      const baseResponse = responses.slice(-1)[0];
      const combinedRelatedAssets = responses.flatMap(
        (response) => response.asset.relatedAssets.items,
      );

      const formattedResponse: { data: ListRelatedAssetsResponse } = {
        data: {
          asset: {
            ...baseResponse.asset,
            relatedAssets: {
              ...baseResponse.asset.relatedAssets,
              items: combinedRelatedAssets,
            },
          },
        },
      };

      return formattedResponse;
    }

    const response: ListRelatedAssetsResponse = await client.request(query, {
      assetId,
      page: pagination.page,
      limit: pagination.limit,
    });

    return {
      data: response,
    };
  },
  examplePerform: async () => examplePayload,
  inputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listRelatedAssetsOutputSchema,
  }),
  examplePayload,
});
