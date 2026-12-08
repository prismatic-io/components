import { outputSchema } from "@prismatic-io/spectral";
import { entityMetadataSchema } from "./metadata";

const entityDetails = entityMetadataSchema.properties;

export const listEntitiesActionOutputSchema = outputSchema({
  type: "actionOutput",
  schema: {
    type: "object",
    properties: {
      entities: {
        type: "array",
        items: {
          type: "object",
          properties: {
            entityId: { type: "string" },
            logicalName: { type: "string" },
            schemaName: { type: "string" },
            displayName: { type: "string" },
            pluralDisplayName: { type: "string" },
            isCustomEntity: { type: "boolean" },
            isChildEntity: { type: "boolean" },
            description: { type: "string" },
            ownershipType: entityDetails.OwnershipType,
            isActivity: entityDetails.IsActivity,
            isBusinessProcessEnabled: entityDetails.IsBusinessProcessEnabled,
            isValidForAdvancedFind: entityDetails.IsValidForAdvancedFind,
            isValidForQueue: entityDetails.IsValidForQueue,
            entityColor: entityDetails.EntityColor,
            iconLargeName: entityDetails.IconLargeName,
            iconMediumName: entityDetails.IconMediumName,
            iconSmallName: entityDetails.IconSmallName,
          },
        },
      },
      totalCount: { type: "integer" },
      customEntitiesCount: { type: "integer" },
      systemEntitiesCount: { type: "integer" },
    },
  },
});
