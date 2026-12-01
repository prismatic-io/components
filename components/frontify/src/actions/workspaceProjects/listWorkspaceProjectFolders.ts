import { action, outputSchema } from "@prismatic-io/spectral";
import { gql } from "graphql-request";
import { createClient } from "../../client";
import { listWorkspaceProjectFoldersExamplePayload as examplePayload } from "../../examplePayloads";
import { listWorkspaceProjectFoldersInputs as inputs } from "../../inputs/workspaceProjects";
import { listWorkspaceProjectFoldersOutputSchema } from "../../outputSchemas";
import type { ListWorkspaceProjectFoldersResponse } from "../../types";
import { graphqlFetchAll } from "../../utils/graphqlFetchAll";

export const listWorkspaceProjectFolders = action({
  display: {
    label: "List Workspace Project Folders",
    description:
      "Retrieve a list of the top-level folders in a Workspace Project. To browse further, use the Raw GraphQL Request action.",
  },
  performSafety: "notAllowed",
  perform: async (
    context,
    { connection, ...configVars },
  ): Promise<{ data: ListWorkspaceProjectFoldersResponse }> => {
    const { projectId, pagination, fetchAll } = configVars;

    const client = createClient({
      connection,
      debug: context.debug.enabled,
      logger: context.logger,
    });

    const query = gql`
      query listWorkspaceProjectFolders($projectId: ID!, $page: Int, $limit: Int) {
        workspaceProject(id: $projectId) {
          id
          name
          browse {
            folders(page: $page, limit: $limit) {
              limit
              page
              hasNextPage
              total
              items {
                id
                name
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
                breadcrumbs {
                  id
                  name
                }
                folders {
                  total
                }
              }
            }
          }
        }
      }
    `;

    if (fetchAll) {
      const hasNextPath = [
        "workspaceProject",
        "browse",
        "folders",
        "hasNextPage",
      ];
      const responses: ListWorkspaceProjectFoldersResponse[] =
        await graphqlFetchAll({
          client,
          query,
          params: { projectId },
          hasNextPath,
        });

      if (responses.length === 1) {
        return { data: responses[0] };
      }

      const baseResponse = responses.slice(-1)[0];
      const combinedFolders = responses.flatMap(
        (response) => response.workspaceProject.browse.folders.items,
      );

      const formattedResponse: { data: ListWorkspaceProjectFoldersResponse } = {
        data: {
          workspaceProject: {
            ...baseResponse.workspaceProject,
            browse: {
              ...baseResponse.workspaceProject.browse,
              folders: {
                ...baseResponse.workspaceProject.browse.folders,
                items: combinedFolders,
              },
            },
          },
        },
      };

      return formattedResponse;
    }

    const response: ListWorkspaceProjectFoldersResponse = await client.request(
      query,
      { projectId, page: pagination.page, limit: pagination.limit },
    );

    return {
      data: response,
    };
  },
  examplePerform: async () => examplePayload,
  inputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listWorkspaceProjectFoldersOutputSchema,
  }),
  examplePayload,
});
