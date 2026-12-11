export const archiveBoardExamplePayload = {
  data: {
    archive_board: {
      id: "4277545378",
    },
  },
};

export const createBoardExamplePayload = {
  data: {
    create_board: {
      id: "4277545378",
    },
  },
};

export const getBoardExamplePayload = {
  data: {
    boards: [
      {
        id: "2924980809",
        name: "H2 Kickoff",
        state: "active",
        board_folder_id: null,
        columns: [
          {
            title: "Name",
            type: "name",
          },
          {
            title: "Person",
            type: "multiple-person",
          },
          {
            title: "Status",
            type: "color",
          },
          {
            title: "Date",
            type: "date",
          },
        ],
        creator: {
          id: "32002207",
        },
      },
    ],
  },
};

export const listBoardsExamplePayload = {
  data: {
    boards: [
      {
        id: "2924980809",
        name: "H2 Kickoff",
        state: "active",
        board_folder_id: null,
        creator: {
          id: "32002207",
        },
      },
      {
        id: "2924980810",
        name: "Engineering Backlog",
        state: "active",
        board_folder_id: "12345",
        creator: {
          id: "32002207",
        },
      },
    ],
  },
};

export const selectBoardExamplePayload = {
  result: [
    { label: "H2 Kickoff", key: "2924980809" },
    { label: "Engineering Backlog", key: "2924980810" },
  ],
};

export const selectColumnExamplePayload = {
  result: [
    { label: "Due Date (date)", key: "date4" },
    { label: "Name (name)", key: "name" },
    { label: "Status (status)", key: "status" },
  ],
};

export const selectWorkspaceExamplePayload = {
  result: [
    { label: "Engineering", key: "5566778" },
    { label: "Marketing", key: "5566779" },
  ],
};

export const selectFolderExamplePayload = {
  result: [
    { label: "Campaigns (Marketing)", key: "9876544" },
    { label: "Sprints (Engineering)", key: "9876543" },
  ],
};
