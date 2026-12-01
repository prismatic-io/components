import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import {
  assetExternalId,
  assetSearch,
  brandId,
  connection,
  fetchAll,
  libraryId,
  limit,
  page,
} from "./common";

export const createCollectionInputs = {
  connection,
  parentId: input({
    label: "Parent ID",
    type: "string",
    required: true,
    comments: "ID of the parent Library entity.",
    example: "eyJpZG...",
    placeholder: "Enter library ID",
    clean: util.types.toString,
    dataSource: "libraryDataSource",
  }),
  name: input({
    label: "Name",
    comments: "The display name of the collection.",
    type: "string",
    required: true,
    example: "My Collection",
    placeholder: "Enter collection name",
    clean: util.types.toString,
  }),
};

export const deleteCollectionInputs = {
  connection,
  brandId: { ...brandId, required: false },
  libraryId: { ...libraryId, required: false },
  collectionId: input({
    label: "Collection ID",
    comments: "ID of the Collection to delete.",
    type: "string",
    required: true,
    example: "eyJpZG...",
    placeholder: "Enter collection ID",
    clean: util.types.toString,
    dataSource: "selectLibraryCollection",
  }),
};

export const getLibraryInputs = {
  connection,
  brandId: { ...brandId, required: false },
  libraryId,
};

export const listLibraryAssetsInputs = {
  connection,
  libraryId,
  brandId: { ...brandId, required: false },
  assetSearch,
  assetExternalId,
  fetchAll,
  pagination: structuredObjectInput({
    label: "Pagination",
    required: false,
    comments: "Page navigation controls.",
    inputs: { page, limit },
  }),
};

export const listLibraryCollaboratorsInputs = {
  connection,
  libraryId,
  brandId: { ...brandId, required: false },
  fetchAll,
  pagination: structuredObjectInput({
    label: "Pagination",
    required: false,
    comments: "Page navigation controls.",
    inputs: { page, limit },
  }),
};

export const listLibraryCollectionsInputs = {
  connection,
  libraryId,
  brandId: { ...brandId, required: false },
  fetchAll: input({
    label: "Fetch All",
    type: "boolean",
    required: false,
    comments:
      "When true, automatically fetches all pages of results using pagination. Page and Page Size are ignored. This toggle does not affect the Asset pagination within each Collection.",
    clean: util.types.toBool,
  }),
  pagination: structuredObjectInput({
    label: "Pagination",
    required: false,
    comments: "Page navigation controls.",
    inputs: {
      page,
      limit,
      assetPage: input({
        label: "Page (Assets)",
        comments:
          "The page of Assets to retrieve within each Collection (starts at 1).",
        type: "string",
        default: "1",
        example: "1",
        placeholder: "Enter page number",
        clean: util.types.toInt,
      }),
      assetLimit: input({
        label: "Page Size (Assets)",
        comments:
          "The number of Assets to return per page within each Collection.",
        type: "string",
        default: "50",
        example: "50",
        placeholder: "Enter page size",
        clean: util.types.toInt,
      }),
    },
  }),
};

export const listLibraryFoldersInputs = {
  connection,
  libraryId,
  brandId: { ...brandId, required: false },
  fetchAll,
  pagination: structuredObjectInput({
    label: "Pagination",
    required: false,
    comments: "Page navigation controls.",
    inputs: { page, limit },
  }),
};

export const updateCollectionInputs = {
  connection,
  brandId: { ...brandId, required: false },
  libraryId: { ...libraryId, required: false },
  collectionId: input({
    label: "Collection ID",
    type: "string",
    required: true,
    comments: "ID of the Collection to update.",
    example: "eyJpZG...",
    placeholder: "Enter collection ID",
    clean: util.types.toString,
    dataSource: "selectLibraryCollection",
  }),
  name: input({
    label: "Name",
    comments: "The display name of the collection.",
    type: "string",
    required: true,
    example: "My Collection",
    placeholder: "Enter collection name",
    clean: util.types.toString,
  }),
};
