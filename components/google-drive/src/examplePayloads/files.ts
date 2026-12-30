import type { drive_v3 } from "@googleapis/drive";
import { FILE_DELETED_MESSAGE } from "../constants";

export const getFileExamplePayload = {
  data: Buffer.from("Q3 revenue figures, exported as raw bytes"),
  contentType: "application/octet-stream",
};

export const copyFileExamplePayload = {
  data: {
    id: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
    name: "Copy of Q3 Revenue Report.xlsx",
  },
};

export const createFileExamplePayload = {
  data: {
    kind: "drive#file",
    id: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
    name: "Q3 Revenue Report.xlsx",
    mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    parents: ["1xYz2AbC3DeF4GhI5JkL6MnO7PqR8StU"],
    size: "48213",
    createdTime: "2025-07-14T09:12:44.318Z",
    modifiedTime: "2025-07-14T09:12:44.318Z",
  },
};

export const listFilesExamplePayload = {
  data: {
    kind: "drive#fileList",
    incompleteSearch: false,
    nextPageToken: "~!!~AI9FV7RiPMAcQBBrmZFOMt0lBHzXBQvpqYMTNQ",
    files: [
      {
        kind: "drive#file",
        id: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
        name: "Q3 Revenue Report.xlsx",
        mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        parents: ["1xYz2AbC3DeF4GhI5JkL6MnO7PqR8StU"],
        size: "48213",
        createdTime: "2025-07-14T09:12:44.318Z",
        modifiedTime: "2025-08-02T16:41:07.902Z",
      },
      {
        kind: "drive#file",
        id: "1xYz2AbC3DeF4GhI5JkL6MnO7PqR8StU",
        name: "Finance",
        mimeType: "application/vnd.google-apps.folder",
        parents: ["0AAvGyortvuqEUk9PVA"],
        createdTime: "2025-01-08T11:03:19.554Z",
        modifiedTime: "2025-07-14T09:12:44.318Z",
      },
    ],
  },
};

export const moveFileExamplePayload = {
  data: {
    id: "1xYz2AbC3DeF4GhI5JkL6MnO7PqR8StU",
    name: "Finance",
  },
};

export const searchFilesExamplePayload = {
  data: {
    kind: "drive#fileList",
    incompleteSearch: false,
    nextPageToken: "~!!~AI9FV7RiPMAcQBBrmZFOMt0lBHzXBQvpqYMTNQ",
    files: [
      {
        kind: "drive#file",
        id: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
        name: "Q3 Revenue Report.xlsx",
        mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        parents: ["1xYz2AbC3DeF4GhI5JkL6MnO7PqR8StU"],
        size: "48213",
        createdTime: "2025-07-14T09:12:44.318Z",
        modifiedTime: "2025-08-02T16:41:07.902Z",
      },
    ],
  },
};

export const updateFileExamplePayload = {
  data: {
    kind: "drive#file",
    id: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
    name: "Q3 Revenue Report.xlsx",
    mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    parents: ["1xYz2AbC3DeF4GhI5JkL6MnO7PqR8StU"],
    size: "51940",
    createdTime: "2025-07-14T09:12:44.318Z",
    modifiedTime: "2025-08-02T16:41:07.902Z",
  },
};

export const deleteFileExamplePayload = {
  data: {
    success: true,
    id: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
    message: FILE_DELETED_MESSAGE,
  },
};

export const getFileMetadataExamplePayload: { data: drive_v3.Schema$File } = {
  data: {
    id: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
    name: "Quarterly Budget Planning",
    mimeType: "application/vnd.google-apps.spreadsheet",
    thumbnailLink: "https://lh3.googleusercontent.com/drive-storage/EXAMPLE_THUMBNAIL_TOKEN=s220",
  },
};

export const listExportTypesExamplePayload = {
  data: [
    "application/x-vnd.oasis.opendocument.spreadsheet",
    "text/tab-separated-values",
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "text/csv",
    "application/zip",
    "application/vnd.oasis.opendocument.spreadsheet",
  ],
};

export const selectFilesExamplePayload = {
  result: [
    {
      key: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
      label: "Q3 Revenue Report.xlsx",
    },
    {
      key: "1a2b3c4d5e6f7g8h9i0jKlMnOpQrStUvWxYz1234",
      label: "Team Onboarding.pdf",
    },
  ],
};
