export const buildExamplePayload = { data: Buffer.from("sampleBuffer") };

export const DELETE_CONTENT_RESPONSE = "DELETED SUCCESSFULLY";

export const deleteExamplePayload = { data: DELETE_CONTENT_RESPONSE };

export const CLEAR_CONTENT_RESPONSE = "CLEARED SUCCESSFULLY";

export const clearExamplePayload = { data: CLEAR_CONTENT_RESPONSE };

export const rawRequestExamplePayload = {
  data: {
    data: {
      id: "01ABCDEF123456XYZ",
      name: "Workbook.xlsx",
    },
    headers: {
      "content-type": "application/json",
    },
    status: 200,
  },
};

export const parseExamplePayload = {
  data: [
    {
      name: "Sheet1",
      data: [
        ["Name", "Age", "City"],
        ["Alice", 30, "Portland"],
        ["Bob", 25, "Seattle"],
      ],
    },
  ],
};
