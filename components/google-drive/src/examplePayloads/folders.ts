export const createFolderExamplePayload = {
  data: {
    id: "1QwErTy2UiOp3AsDf4GhJk5LzXcVbNm6",
    name: "Campaign Assets",
  },
};

export const listFoldersExamplePayload = {
  data: {
    kind: "drive#fileList",
    incompleteSearch: false,
    nextPageToken: "~!!~AI9FV7RiPMAcQBBrmZFOMt0lBHzXBQvpqYMTNQ",
    files: [
      {
        kind: "drive#file",
        id: "1xYz2AbC3DeF4GhI5JkL6MnO7PqR8StU",
        name: "Finance",
        mimeType: "application/vnd.google-apps.folder",
        parents: ["0AAvGyortvuqEUk9PVA"],
        createdTime: "2025-01-08T11:03:19.554Z",
        modifiedTime: "2025-07-14T09:12:44.318Z",
      },
      {
        kind: "drive#file",
        id: "1QwErTy2UiOp3AsDf4GhJk5LzXcVbNm6",
        name: "Campaign Assets",
        mimeType: "application/vnd.google-apps.folder",
        parents: ["0AAvGyortvuqEUk9PVA"],
        createdTime: "2025-02-19T08:47:02.110Z",
        modifiedTime: "2025-06-30T13:22:58.041Z",
      },
    ],
  },
};

export const searchFoldersExamplePayload = {
  data: {
    kind: "drive#fileList",
    incompleteSearch: false,
    nextPageToken: "~!!~AI9FV7RiPMAcQBBrmZFOMt0lBHzXBQvpqYMTNQ",
    files: [
      {
        kind: "drive#file",
        id: "1QwErTy2UiOp3AsDf4GhJk5LzXcVbNm6",
        name: "Campaign Assets",
        mimeType: "application/vnd.google-apps.folder",
        parents: ["0AAvGyortvuqEUk9PVA"],
        createdTime: "2025-02-19T08:47:02.110Z",
        modifiedTime: "2025-06-30T13:22:58.041Z",
      },
    ],
  },
};

export const selectFolderExamplePayload = {
  result: [
    { key: "1QwErTy2UiOp3AsDf4GhJk5LzXcVbNm6", label: "[Marketing Team Drive] Campaign Assets" },
    { key: "1xYz2AbC3DeF4GhI5JkL6MnO7PqR8StU", label: "[My Drive] Finance" },
  ],
};
