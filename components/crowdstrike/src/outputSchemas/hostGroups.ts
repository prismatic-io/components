import { falconEnvelope, falconResourceList, identifierSchema } from "./common";
import {
  devicePoliciesProperties,
  deviceRecordSchema,
  memberDevicePolicySchema,
} from "./hosts";

export const hostGroupRecordSchema = {
  type: "object" as const,
  properties: {
    id: { type: "string" as const },
    name: { type: "string" as const },
    description: { type: "string" as const },
    group_type: {
      type: "string" as const,
      enum: ["static", "dynamic", "staticByID"],
    },
    assignment_rule: { type: "string" as const },
    created_by: { type: "string" as const },
    created_timestamp: { type: "string" as const, format: "date-time" },
    modified_by: { type: "string" as const },
    modified_timestamp: { type: "string" as const, format: "date-time" },
  },
  required: [
    "id",
    "name",
    "description",
    "created_by",
    "created_timestamp",
    "modified_by",
    "modified_timestamp",
  ],
};

export const hostGroupOutputSchema = falconEnvelope(hostGroupRecordSchema);

export const deleteHostGroupOutputSchema = falconEnvelope(identifierSchema);

export const listHostGroupsOutputSchema = falconResourceList(
  hostGroupRecordSchema,
);

export const hostGroupMemberRecordSchema = {
  type: "object" as const,
  properties: {
    ...deviceRecordSchema.properties,
    device_policies: {
      type: "object" as const,
      properties: {
        ...devicePoliciesProperties(memberDevicePolicySchema),
        "consumer-subscription": memberDevicePolicySchema,
      },
    },
    policies: { type: "array" as const, items: memberDevicePolicySchema },
    first_login_user: { type: "string" as const },
    host_deleted_status: { type: "string" as const },
    internet_exposure: { type: "string" as const },
    license_activation_state: { type: "string" as const },
    slow_changing_modified_timestamp: { type: "string" as const },
  },
  required: deviceRecordSchema.required,
};

export const listHostGroupMembersOutputSchema = falconResourceList(
  hostGroupMemberRecordSchema,
);
