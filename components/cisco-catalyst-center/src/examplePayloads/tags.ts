import type { TagMember, TagRecord } from "../types";
import { addNetworkDeviceExamplePayload } from "./devices";

const exampleTaskReference = addNetworkDeviceExamplePayload.data.response;

export const listTagsExamplePayload: { data: { response: TagRecord[] } } = {
  data: {
    response: [
      {
        id: "f6a7b8c9-d0e1-4234-8f5a-6b7c8d9e0f1a",
        name: "Campus Access Switches",
        description: "Access layer switches in the San Jose campus",
        systemTag: false,
        instanceTenantId: "5f9e3a2b1c4d5e6f7a8b9c0d",
      },
    ],
  },
};

export const createTagExamplePayload = {
  data: { response: exampleTaskReference, version: "1.0" },
};

export const getTagMembersExamplePayload: { data: { response: TagMember[] } } =
  {
    data: {
      response: [
        {
          id: "1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d",
          instanceUuid: "1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d",
        },
      ],
    },
  };

export const addMembersToTagExamplePayload = {
  data: { response: exampleTaskReference, version: "1.0" },
};

export const selectTagExamplePayload = {
  result: [
    {
      key: "f6a7b8c9-d0e1-4234-8f5a-6b7c8d9e0f1a",
      label: "Campus Access Switches",
    },
  ],
};

export const selectTagMemberTypeExamplePayload = {
  result: [
    { key: "networkdevice", label: "Network Device" },
    { key: "interface", label: "Interface" },
  ],
};
