import { dataSource } from "@prismatic-io/spectral";
import { gql } from "graphql-request";
import { createClient } from "../client";
import { selectLibraryFolderInputs } from "../inputs/dataSources";
import type { FolderItem, LibraryFoldersResponse } from "../types";

const query = gql`
  query listLibraryFolders($libraryId: ID!) {
    library(id: $libraryId) {
      browse {
        folders {
          items {
            id
            name
          }
        }
      }
    }
  }
`;

export const selectLibraryFolder = dataSource({
  display: {
    label: "Select Library Folder",
    description: "A picklist of top-level folders in a Library.",
  },
  inputs: selectLibraryFolderInputs,
  perform: async (_context, { connection, libraryId }) => {
    const client = createClient({ connection, debug: false });
    const response: LibraryFoldersResponse = await client.request(query, {
      libraryId,
    });
    const items: FolderItem[] = response?.library?.browse?.folders?.items ?? [];
    return {
      result: items.map((item) => ({
        key: item.id,
        label: item.name,
      })),
    };
  },
  dataSourceType: "picklist",
  examplePayload: {
    result: [{ label: "My Folder", key: "eyJpZGVudGlmaWVyIjoiMSJ9" }],
  },
});
