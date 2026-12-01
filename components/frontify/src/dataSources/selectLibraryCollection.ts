import { dataSource } from "@prismatic-io/spectral";
import { gql } from "graphql-request";
import { createClient } from "../client";
import { selectLibraryCollectionInputs } from "../inputs/dataSources";
import type { CollectionItem, LibraryCollectionsResponse } from "../types";

const query = gql`
  query listLibraryCollections($libraryId: ID!) {
    library(id: $libraryId) {
      collections {
        items {
          id
          name
        }
      }
    }
  }
`;

export const selectLibraryCollection = dataSource({
  display: {
    label: "Select Library Collection",
    description: "A picklist of collections belonging to a Library.",
  },
  inputs: selectLibraryCollectionInputs,
  perform: async (_context, { connection, libraryId }) => {
    const client = createClient({ connection, debug: false });
    const response: LibraryCollectionsResponse = await client.request(query, {
      libraryId,
    });
    const items: CollectionItem[] = response?.library?.collections?.items ?? [];
    return {
      result: items.map((item) => ({
        key: item.id,
        label: item.name,
      })),
    };
  },
  dataSourceType: "picklist",
  examplePayload: {
    result: [{ label: "My Collection", key: "eyJpZGVudGlmaWVyIjoiMSJ9" }],
  },
});
