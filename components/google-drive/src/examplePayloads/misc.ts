import type { drive_v3 } from "googleapis";

export const emptyTrashExamplePayload = { data: {} as unknown };

export const getAboutExamplePayload: { data: drive_v3.Schema$About } = {
  data: {
    user: {
      displayName: "Jane Doe",
      emailAddress: "jane.doe@example.com",
      kind: "drive#user",
    },
  },
};

export const getCurrentUserExamplePayload = {
  data: {
    kind: "drive#user",
    displayName: "Example User",
    photoLink: "https://lh3.googleusercontent.com/a/Example",
    me: true,
    permissionId: "12345678901234567890",
    emailAddress: "jane.doe@example.com",
  },
};

export const rawRequestExamplePayload = {
  data: {
    kind: "drive#fileList",
    incompleteSearch: false,
    files: [
      {
        kind: "drive#file",
        id: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
        name: "Q3 Revenue Report.xlsx",
        mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      },
    ],
  },
};
