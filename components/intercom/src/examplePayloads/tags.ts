export const createTagExamplePayload = {
  data: {
    id: "17513",
    name: "independent",
    type: "tag",
  },
};

export const updateTagExamplePayload = createTagExamplePayload;

export const listTagsExamplePayload = {
  data: { type: "list", data: [createTagExamplePayload.data] },
};

export const deleteTagExamplePayload = createTagExamplePayload;

export const selectTagExamplePayload = {
  result: [
    {
      label: "independent",
      key: "17513",
    },
  ],
};
