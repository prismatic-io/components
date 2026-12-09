export const listOpsSchedulesExamplePayload = {
  data: {
    values: [
      {
        id: "55a1ec02-92b6-4c95-9f0a-44213c8c5fb6",
        name: "Primary Rotation",
        description: "Primary on-call rotation for the Platform team",
        timezone: "America/Los_Angeles",
        enabled: true,
        teamId: "cd68207b-c55d-4611-ab25-72fd0c439e9f",
      },
    ],
    links: {},
    _expands: [],
  },
};

export const getOpsScheduleExamplePayload = {
  data: {
    id: "55a1ec02-92b6-4c95-9f0a-44213c8c5fb6",
    name: "Primary Rotation",
    description: "Primary on-call rotation for the Platform team",
    timezone: "America/Los_Angeles",
    enabled: true,
    teamId: "cd68207b-c55d-4611-ab25-72fd0c439e9f",
    rotations: [
      {
        id: "rot-1",
        name: "Weekly",
        startDate: "2026-05-04T00:00:00Z",
        type: "weekly",
        length: 1,
        participants: [
          { type: "user", id: "5b2b0e011b3a756623f4e25e" },
          { type: "user", id: "c5646941-3f05-404d-8594-825fa73af99f" },
        ],
      },
    ],
  },
};

export const getOpsOnCallExamplePayload = {
  data: {
    onCallParticipants: [
      {
        id: "bc667897-cb21-496f-a46e-7c05ff0419dd",
        type: "team",
      },
      {
        id: "5b2b0e011b3a756623f4e25e",
        type: "user",
      },
      {
        id: "7a24e9d7-7a4f-4f86-a1df-21ca9c3112ac",
        type: "escalation",
        onCallParticipants: [
          {
            id: "5b2b0e011b3a756623f4e25e",
            type: "user",
            forwardedFrom: {
              id: "c5646941-3f05-404d-8594-825fa73af99f",
              type: "user",
            },
          },
        ],
      },
    ],
  },
};

export const selectOpsScheduleExamplePayload = {
  result: [
    { key: "55a1ec02-92b6-4c95-9f0a-44213c8c5fb6", label: "Primary Rotation" },
    {
      key: "9f8d3a4e-1234-4abc-9def-0123456789ab",
      label: "Secondary Rotation",
    },
  ],
};
